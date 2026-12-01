"""把李白（lb）念的《将进酒》原文，按情绪逐小句重录：每个小句单独定语速、音高、音量，小句后留停顿，再拼成一个 mp3。
文件名不变（还是那句台词的编号），对话不动。仿照 libai_voice.py（《行路难》）；重录的句子标进 PROJ_POEM（“原文朗读”开关用）。
用法（在 ketang 文件夹里）：
    node tools/proj_lines.js g6-libai-3.js > lines.json
    python3 tools/proj_record.py lines.json voice          # 先录全部
    python3 tools/libai_voice_jjj.py lines.json voice      # 再把李白的原文重录得有抑扬顿挫
情绪设计：
    悲：两个“君不见”——开阔而沉，“不复回”“暮成雪”放慢下压
    欢：“须尽欢”“天生我材”亮起来，自信；“三百杯”上扬
    狂：喊朋友名字，三字一顿，一声比一声高、比一声快
    愤：“钟鼓馔玉”冷、慢；“圣贤皆寂寞”压低，“惟有饮者”带气
    豪：“陈王”“斗酒十千”扬起；“五花马、千金裘”短促有力；“与尔同销万古愁”全诗最高、最开阔
读音：将进酒 qiāng、还复来 huán、馔 zhuàn、朝 zhāo、乐 lè、为我 wèi、长醉 cháng、斗酒 dǒu（STYLE 的键用 voiceFix 之后的字）。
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

# 小句（voiceFix 之后的字）→ (语速, 音高, 音量, 句前停顿秒, 句后停顿秒)
STYLE = {
    # 悲
    "君不见黄河之水天上来": ("-16%", "+4Hz", "+15%", 0.0, 0.45),
    "奔流到海不复回":       ("-26%", "-4Hz", "+5%", 0.0, 1.0),
    "君不见高堂明镜悲白发": ("-24%", "-5Hz", "+0%", 0.3, 0.45),
    "招如青丝暮成雪":       ("-32%", "-9Hz", "-8%", 0.0, 1.3),
    # 欢
    "人生得意须尽欢":       ("-14%", "+4Hz", "+12%", 0.4, 0.4),
    "莫使金樽空对月":       ("-18%", "+2Hz", "+8%", 0.0, 0.9),
    "天生我材必有用":       ("-16%", "+7Hz", "+20%", 0.3, 0.45),
    "千金散尽环复来":       ("-14%", "+6Hz", "+18%", 0.0, 0.9),
    "烹羊宰牛且为勒":       ("-10%", "+5Hz", "+15%", 0.0, 0.35),
    "会须一饮三百杯":       ("-12%", "+9Hz", "+22%", 0.0, 1.0),
    # 狂
    "岑夫子":               ("-6%", "+5Hz", "+18%", 0.2, 0.25),
    "丹丘生":               ("-4%", "+7Hz", "+20%", 0.0, 0.25),
    "枪进酒":               ("-2%", "+9Hz", "+24%", 0.0, 0.2),
    "杯莫停":               ("-6%", "+11Hz", "+26%", 0.0, 0.8),
    "与君歌一曲":           ("-14%", "+4Hz", "+12%", 0.0, 0.3),
    "请君位我倾耳听":       ("-20%", "+2Hz", "+8%", 0.0, 1.0),
    # 愤
    "钟鼓赚玉不足贵":       ("-22%", "-3Hz", "+8%", 0.3, 0.45),
    "但愿常醉不愿醒":       ("-28%", "-6Hz", "+0%", 0.0, 1.0),
    "古来圣贤皆寂寞":       ("-26%", "-8Hz", "+5%", 0.3, 0.5),
    "惟有饮者留其名":       ("-18%", "+2Hz", "+15%", 0.0, 1.1),
    # 豪
    "陈王昔时宴平勒":       ("-16%", "+3Hz", "+12%", 0.3, 0.4),
    "抖酒十千恣欢谑":       ("-12%", "+6Hz", "+18%", 0.0, 0.8),
    "主人何为言少钱":       ("-12%", "+4Hz", "+15%", 0.0, 0.35),
    "径须沽取对君酌":       ("-14%", "+6Hz", "+18%", 0.0, 0.9),
    "五花马":               ("-8%", "+8Hz", "+25%", 0.3, 0.25),
    "千金裘":               ("-8%", "+9Hz", "+26%", 0.0, 0.6),
    "呼儿将出换美酒":       ("-16%", "+8Hz", "+26%", 0.0, 0.5),
    "与尔同销万古愁":       ("-30%", "+10Hz", "+30%", 0.0, 1.3),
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
        if it["who"] != "lb": continue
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
