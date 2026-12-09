"""课后版范读音频：一句一个 mp3（按小句慢读、留停顿），重点字词各一个 mp3。
用法（在 xue 文件夹里）： python3 tools/xue_audio.py kq-1 ../ketang/kq-1.js
第二个参数：从课堂版脚本里取 voiceFix（多音字读法），保证和课堂读音一致。
输出：audio/<课>/NN.mp3、audio/<课>/map.js（window.XUE_AUDIO = {原文句子: 文件名, "词:徘徊": 文件名}）"""
import asyncio, json, os, re, ssl, subprocess, sys, tempfile, hashlib
import edge_tts, edge_tts.communicate as _C
CA = "/root/.ccr/ca-bundle.crt"
if os.path.exists(CA):
    for _n in dir(_C):
        if isinstance(getattr(_C, _n), ssl.SSLContext): setattr(_C, _n, ssl.create_default_context(cafile=CA))
PROXY = os.environ.get("HTTPS_PROXY") or os.environ.get("https_proxy")
VOICE = os.environ.get("XUE_VOICE", "zh-CN-XiaoxiaoNeural"); RATE, PITCH = "-28%", "-4Hz"
GAP = {"，": 0.5, "：": 0.6, "；": 0.7, "。": 0.95, "！": 0.95, "？": 0.95}

def load(lesson, cls):
    js = open(f"data/{lesson}.js", encoding="utf-8").read()
    data = json.loads(subprocess.run(["node", "-e", "global.window={};eval(require('fs').readFileSync(process.argv[1],'utf8'));console.log(JSON.stringify(window.XUE_DATA))", f"data/{lesson}.js"], capture_output=True, text=True).stdout)
    fix = []
    if cls:
        src = open(cls, encoding="utf-8").read()
        m = src.split("voiceFix")[1].split("segments")[0]
        fix = re.findall(r'\["([^"]+)", "([^"]+)"\]', m)
    return data, fix

def vfix(t, fix):
    for a, b in fix: t = t.replace(a, b)
    return t

async def tts(t, path, rate=RATE):
    for k in range(6):
        try:
            await edge_tts.Communicate(t, VOICE, rate=rate, pitch=PITCH, proxy=PROXY).save(path); return
        except Exception as e:
            print("重试", e); await asyncio.sleep(3 + 3 * k)

async def line(text, dst, fix):
    clauses = re.findall(r"[^，。！？；：]+[，。！？；：]?", vfix(text, fix))
    tmp = tempfile.mkdtemp(); args = ["ffmpeg", "-y", "-loglevel", "error"]; filt = ""; n = 0
    for i, c in enumerate(clauses):
        f = os.path.join(tmp, f"{i}.mp3"); await tts(c.rstrip("，。！？；："), f)
        args += ["-i", f, "-f", "lavfi", "-t", str(GAP.get(c[-1], 0.4)), "-i", "anullsrc=r=24000:cl=mono"]; n += 2
    filt = "".join(f"[{i}:a]aresample=24000,aformat=channel_layouts=mono[a{i}];" for i in range(n))
    filt += "".join(f"[a{i}]" for i in range(n)) + f"concat=n={n}:v=0:a=1,loudnorm=I=-14:TP=-1.0:LRA=7[o]"
    subprocess.run(args + ["-filter_complex", filt, "-map", "[o]", "-ar", "24000", "-b:a", "64k", dst], check=True)

async def main():
    lesson = sys.argv[1]; cls = sys.argv[2] if len(sys.argv) > 2 else None
    data, fix = load(lesson, cls)
    out = f"audio/{lesson}"; os.makedirs(out, exist_ok=True)
    mp = {}
    mpath = os.path.join(out, "map.js")
    if os.path.exists(mpath):
        try: mp = json.loads(open(mpath, encoding="utf-8").read().split("=", 1)[1].rstrip().rstrip(";"))
        except Exception: mp = {}
    texts = []
    for t in data["read"] + data["follow"]:
        if t not in texts: texts.append(t)
    for t in texts:
        name = hashlib.md5(vfix(t, fix).encode()).hexdigest()[:10] + ".mp3"
        if mp.get(t) == name and os.path.exists(os.path.join(out, name)): continue
        await line(t, os.path.join(out, name), fix); mp[t] = name; print("句", t)
    for w in data["words"]:
        key = "词:" + w["w"]; v = vfix(w.get("say", w["w"]), fix)
        name = "w_" + hashlib.md5(v.encode()).hexdigest()[:10] + ".mp3"
        if mp.get(key) == name and os.path.exists(os.path.join(out, name)): continue
        tmp = tempfile.mktemp(suffix=".mp3"); await tts(v + "。" + v + "。", tmp, "-35%")
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", tmp, "-af", "loudnorm=I=-14:TP=-1.0:LRA=7", "-ar", "24000", "-b:a", "64k", os.path.join(out, name)], check=True)
        mp[key] = name; print("词", w["w"])
    open(mpath, "w", encoding="utf-8").write("window.XUE_AUDIO = " + json.dumps(mp, ensure_ascii=False) + ";\n")
asyncio.run(main())
