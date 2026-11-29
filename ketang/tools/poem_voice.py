"""把台词里的“原文朗读”重录得慢一些、有停顿（讲解、对话不动）。
用法（在 ketang 文件夹里）：
    node tools/proj_lines.js kq-1.js > lines.json
    python3 tools/poem_voice.py lines.json tools/kongque_src.txt voice kq-1.js
做法：一句原文按逗号、句号拆成小句，每个小句单独用较慢的语速录，
      小句之间留停顿（逗号 0.5 秒，句号/叹号 0.9 秒），再拼成一个 mp3，文件名不变（还是那句台词的编号）。
"""
import asyncio, json, os, re, ssl, subprocess, sys, tempfile
import edge_tts, edge_tts.communicate as _C
from mutagen.mp3 import MP3
CA = os.environ.get("SSL_CERT_FILE") or ("/root/.ccr/ca-bundle.crt" if os.path.exists("/root/.ccr/ca-bundle.crt") else None)
if CA:
    for _n in dir(_C):
        if isinstance(getattr(_C, _n), ssl.SSLContext): setattr(_C, _n, ssl.create_default_context(cafile=CA))
PROXY = os.environ.get("HTTPS_PROXY") or os.environ.get("https_proxy")
VOICE = {"hy": ("zh-CN-XiaoxiaoNeural", "-28%", "-4Hz")}
GAP = {"，": 0.5, "：": 0.6, "；": 0.7, "。": 0.95, "！": 0.95, "？": 0.95}
cj = lambda s: "".join(re.findall(r"[一-鿿]", s))

FIX = []
def is_poem(text, src):
    for a, b in FIX: text = text.replace(b, a)   # 先把 voiceFix 换回原字再比对原文
    parts = [p for p in re.split(r"[，。！？；：、]", text) if cj(p)]
    return bool(parts) and all(len(cj(p)) >= 2 and cj(p) in src for p in parts)

async def tts(t, path, who):
    v, r, p = VOICE.get(who, VOICE["hy"])
    for k in range(6):
        try:
            await edge_tts.Communicate(t, v, rate=r, pitch=p, proxy=PROXY).save(path); return
        except Exception as e:
            print("重试", e); await asyncio.sleep(3 + 3 * k)

async def main():
    lines = json.load(open(sys.argv[1], encoding="utf-8"))
    src = cj(open(sys.argv[2], encoding="utf-8").read())
    if len(sys.argv) > 4:   # 第4个参数：课的脚本，读其中的 voiceFix
        FIX.extend(re.findall(r'\["([^"]+)", "([^"]+)"\]', open(sys.argv[4], encoding="utf-8").read().split("voiceFix")[1].split("segments")[0]))
    out = sys.argv[3]
    ip = os.path.join(out, "index.js")
    raw = open(ip, encoding="utf-8").read()
    idx = json.loads(re.search(r"PROJ_VOICE\s*=\s*(\{.*?\})", raw, re.S).group(1))
    m = re.search(r"PROJ_POEM\s*=\s*(\{.*?\})", raw, re.S)
    poem = json.loads(m.group(1)) if m else {}
    n = 0
    for it in lines:
        if it["who"] != "hy" or not is_poem(it["text"], src): continue
        if it["hash"] in poem and os.path.exists(os.path.join(out, it["hash"] + ".mp3")): continue
        clauses = re.findall(r"[^，。！？；：]+[，。！？；：]?", it["text"])
        tmp = tempfile.mkdtemp(); parts = []
        for i, c in enumerate(clauses):
            f = os.path.join(tmp, f"{i}.mp3"); await tts(c, f, it["who"])
            parts.append((f, GAP.get(c[-1], 0.4)))
        # 拼接：每个小句后面接一段静音
        args, filt = ["ffmpeg", "-y", "-loglevel", "error"], ""
        for i, (f, g) in enumerate(parts):
            args += ["-i", f, "-f", "lavfi", "-t", str(g), "-i", "anullsrc=r=24000:cl=mono"]
        filt = "".join(f"[{2*i}:a]aresample=24000,aformat=channel_layouts=mono[a{i}];" for i in range(len(parts)))
        filt += "".join(f"[a{i}][{2*i+1}:a]" for i in range(len(parts))) + f"concat=n={2*len(parts)}:v=0:a=1,loudnorm=I=-14:TP=-1.0:LRA=7[o]"
        dst = os.path.join(out, it["hash"] + ".mp3")
        r = subprocess.run(args + ["-filter_complex", filt, "-map", "[o]", "-ar", "24000", "-b:a", "64k", dst])
        if r.returncode == 0:
            idx[it["hash"]] = round(MP3(dst).info.length, 2); poem[it["hash"]] = 1; n += 1
            print(n, idx[it["hash"]], it["text"][:20])
    with open(ip, "w", encoding="utf-8") as f:
        f.write("window.PROJ_VOICE = " + json.dumps(idx) + ";\nwindow.PROJ_POEM = " + json.dumps(poem) + ";\nwindow.PROJ_VOICE_V = \"" + __import__("time").strftime("%m%d%H%M") + "\";\n")
asyncio.run(main())
