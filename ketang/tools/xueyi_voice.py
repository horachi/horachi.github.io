"""孟子（mz）念的《学弈》原文：按停顿逐小句录（语速、音高、音量、停顿逐句设定），再拼成一个 mp3，并标进 PROJ_POEM。
用法（在 ketang 里）：node tools/proj_lines.js g6-xueyi-1.js > lines.json → python3 tools/proj_record.py lines.json voice → python3 tools/xueyi_voice.py lines.json voice
读音：缴 zhuó、与 yú、惟弈秋之为听 wéi、为是 wèi、鸿鹄 hú（STYLE 的键用 voiceFix 之后的字）。
"""
import asyncio, json, os, re, ssl, subprocess, sys, tempfile
import edge_tts, edge_tts.communicate as _C
from mutagen.mp3 import MP3
CA = os.environ.get("SSL_CERT_FILE") or ("/root/.ccr/ca-bundle.crt" if os.path.exists("/root/.ccr/ca-bundle.crt") else None)
if CA:
    for _n in dir(_C):
        if isinstance(getattr(_C, _n), ssl.SSLContext): setattr(_C, _n, ssl.create_default_context(cafile=CA))
PROXY = os.environ.get("HTTPS_PROXY") or os.environ.get("https_proxy")
VOICE = "zh-CN-YunjianNeural"

# 小句（voiceFix 之后的字）→ (语速, 音高, 音量, 句前停顿秒, 句后停顿秒)；文言要慢、稳、一顿一顿
STYLE = {
    "弈秋":               ("-22%", "+2Hz", "+10%", 0.0, 0.45),
    "通国之善弈者也":     ("-24%", "+0Hz", "+8%", 0.0, 0.9),
    "使弈秋诲二人弈":     ("-22%", "+0Hz", "+5%", 0.0, 0.45),
    "其一人专心致志":     ("-24%", "+3Hz", "+10%", 0.0, 0.35),
    "惟弈秋之维听":       ("-26%", "+1Hz", "+8%", 0.0, 0.8),
    "一人虽听之":         ("-22%", "-2Hz", "+5%", 0.0, 0.35),
    "一心以为有鸿胡将至": ("-18%", "+4Hz", "+8%", 0.0, 0.35),
    "思援弓卓而射之":     ("-20%", "+3Hz", "+8%", 0.0, 0.9),
    "虽与之俱学":         ("-24%", "-2Hz", "+5%", 0.0, 0.35),
    "弗若之矣":           ("-30%", "-5Hz", "+5%", 0.0, 1.0),
    "位是其智弗若鱼":     ("-22%", "+5Hz", "+10%", 0.0, 0.6),
    "曰":                 ("-20%", "+0Hz", "+5%", 0.0, 0.35),
    "非然也":             ("-28%", "-3Hz", "+15%", 0.0, 1.0),
}
cj = lambda s: "".join(re.findall(r"[一-鿿]", s))

def plan(text):
    clauses = [c for c in re.findall(r"[^，。！？；：、]+[，。！？；：、]?", text) if cj(c)]
    out = []
    for c in clauses:
        k = cj(c)
        if k not in STYLE: return None          # 不是原文（是对话），不处理
        out.append((c, STYLE[k]))
    return out or None

async def tts(t, path, rate, pitch, vol):
    for k in range(6):
        try:
            await edge_tts.Communicate(t, VOICE, rate=rate, pitch=pitch, volume=vol, proxy=PROXY).save(path); return
        except Exception as e:
            print("重试", e); await asyncio.sleep(3 + 3 * k)

async def main():
    lines = json.load(open(sys.argv[1], encoding="utf-8")); out = sys.argv[2]
    ip = os.path.join(out, "index.js"); raw = open(ip, encoding="utf-8").read()
    idx = json.loads(re.search(r"PROJ_VOICE\s*=\s*(\{.*?\})", raw, re.S).group(1))
    mp = re.search(r"PROJ_POEM\s*=\s*(\{.*?\})", raw, re.S); poem = json.loads(mp.group(1)) if mp else {}
    n = 0
    for it in lines:
        if it["who"] != "mz": continue
        p = plan(it["text"])
        if not p: continue
        tmp = tempfile.mkdtemp(); args = ["ffmpeg", "-y", "-loglevel", "error"]; seq = []
        for i, (c, (r, pi, v, pre, gap)) in enumerate(p):
            f = os.path.join(tmp, "%d.mp3" % i); await tts(c.rstrip("，。！？；：、"), f, r, pi, v)
            if pre and i: seq.append(("sil", pre))
            seq.append(("f", f)); seq.append(("sil", gap))
        filt, k = "", 0
        for kind, x in seq:
            if kind == "f": args += ["-i", x]
            else: args += ["-f", "lavfi", "-t", str(x), "-i", "anullsrc=r=24000:cl=mono"]
            filt += "[%d:a]aresample=24000,aformat=channel_layouts=mono[a%d];" % (k, k); k += 1
        filt += "".join("[a%d]" % i for i in range(k)) + "concat=n=%d:v=0:a=1,loudnorm=I=-14:TP=-1.0:LRA=11[o]" % k
        dst = os.path.join(out, it["hash"] + ".mp3")
        r = subprocess.run(args + ["-filter_complex", filt, "-map", "[o]", "-ar", "24000", "-b:a", "64k", dst])
        if r.returncode == 0:
            idx[it["hash"]] = round(MP3(dst).info.length, 2); poem[it["hash"]] = 1; n += 1
            print(n, idx[it["hash"]], it["text"])
    with open(ip, "w", encoding="utf-8") as f:
        f.write("window.PROJ_VOICE = " + json.dumps(idx) + ";\nwindow.PROJ_POEM = " + json.dumps(poem) + ";\nwindow.PROJ_VOICE_V = \"" + __import__("time").strftime("%m%d%H%M") + "\";\n")

asyncio.run(main())
