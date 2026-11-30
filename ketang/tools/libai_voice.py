"""把李白（lb）念的《行路难》原文，按情绪逐小句重录：每个小句单独定语速、音高、音量，小句后留停顿，再拼成一个 mp3。
文件名不变（还是那句台词的编号），对话不动；重录的句子标进 PROJ_POEM（“原文朗读”开关用）。
用法（在 ketang 文件夹里）：
    node tools/proj_lines.js g6-libai-1.js > lines.json
    python3 tools/proj_record.py lines.json voice      # 先录全部
    python3 tools/libai_voice.py lines.json voice      # 再把李白的原文重录得有抑扬顿挫
情绪：金樽玉盘明亮富足；停杯投箸突然沉下；拔剑茫然轻、空；冰塞雪满沉重；垂钓梦日松弛→轻扬；
      行路难三字一顿、一声比一声高，“今安在”像对天问；长风破浪停两拍后开阔、坚定，全诗最高。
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
STYLE = {
    "金樽清酒抖十千": ("-14%", "+3Hz", "+5%", 0.0, 0.55),
    "玉盘珍羞直万钱": ("-16%", "+1Hz", "+5%", 0.0, 1.0),
    "停杯投箸不能食": ("-24%", "-7Hz", "+0%", 0.6, 0.6),
    "拔剑四顾心茫然": ("-30%", "-9Hz", "-12%", 0.0, 1.1),
    "欲渡黄河冰色川": ("-30%", "-8Hz", "+0%", 0.0, 0.7),
    "将登太杭雪满山": ("-34%", "-11Hz", "-5%", 0.0, 1.1),
    "闲来垂钓碧溪上": ("-24%", "-3Hz", "-8%", 0.0, 0.6),
    "忽复乘舟梦日边": ("-22%", "+4Hz", "+0%", 0.0, 1.1),
    "行路难#1":       ("-8%", "+2Hz", "+10%", 0.0, 0.35),
    "行路难#2":       ("-4%", "+7Hz", "+18%", 0.0, 0.35),
    "多歧路":         ("+0%", "+9Hz", "+20%", 0.0, 0.3),
    "今安在":         ("-12%", "+11Hz", "+25%", 0.0, 1.4),
    "长风破浪会有时": ("-24%", "+4Hz", "+25%", 1.2, 0.55),
    "直挂云帆济沧海": ("-30%", "+7Hz", "+30%", 0.0, 1.0),
}
cj = lambda s: "".join(re.findall(r"[一-鿿]", s))

def plan(text):
    clauses = [c for c in re.findall(r"[^，。！？；：—]+[，。！？；：—]*", text) if cj(c)]
    out, seen = [], {}
    for c in clauses:
        k = cj(c)
        if k == "行路难": seen[k] = seen.get(k, 0) + 1; k = "行路难#%d" % seen[k]
        if k not in STYLE: return None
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
    m = re.search(r"PROJ_POEM\s*=\s*(\{.*?\})", raw, re.S); poem = json.loads(m.group(1)) if m else {}
    n = 0
    for it in lines:
        if it["who"] != "lb": continue
        p = plan(it["text"])
        if not p: continue
        tmp = tempfile.mkdtemp(); args = ["ffmpeg", "-y", "-loglevel", "error"]; seq = []
        for i, (c, (r, pi, v, pre, gap)) in enumerate(p):
            f = os.path.join(tmp, "%d.mp3" % i); await tts(c.rstrip("，。！？；：—"), f, r, pi, v)
            if pre: seq.append(("sil", pre))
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
