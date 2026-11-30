/* 六年级 · 李白① 《行路难》（剧场版）课堂投屏配置
 * 2026-11-29 起稿（另一对话，见项目文档《G6_李白①行路难_课堂版剧本》）；2026-11-30 搬进 horachi 网站并充实：
 *   ① 加“原文朗读 开/关”（李白念的原文标进 PROJ_POEM）；② 换画、加画：唐代宴饮改用《唐人宫乐图》，入场加李白生平时间条，“梦日边”加马远《水图·长江万顷》；③ 结束页预告下一课。
 * 剧场设定：全班是“李白身边的少年”——“我”。长安城外送行宴、李白与少年的对话都是想象（屏幕标“示意”）。
 * 人物：徽音老师（hy，主讲兼旁白）；长歌（cg）、清弦（qx）伴学；李白（lb）——立绘由豆包按《唐名臣像·李白》生成（chars/libai_outfit_ink.webp）。
 * 11-30 中午沉浸版（老师参考《岳阳楼记》改）：剧情画面（vis.full）是整屏场景图（豆包 AI 绘，img/lb/s_*.webp，屏上标“AI 绘图（示意）”），
 *    老师和伴学退到画外只出声音；vis.lb 时李白站在画里。讲解卡、原文卷轴、背诵用名画真迹整屏做背景（img/lb/bg_*.webp）：
 *    马远《水图·黄河逆流》《水图·云生沧海》、杜堇《古贤诗意图·饮中八仙》、传张僧繇《雪山红树图》、范宽《溪山行旅图》。
 * 史实口径：天宝元年（742）入长安，天宝三载（744）离开；《行路难》“一般认为”作于离开长安前后。
 * 原文：北师大六年级教材 p.121，一字不改。释义按教材注释与《现代汉语词典》。
 * 环节：入场3、宴席7、冰雪6、钓与梦6、长风6、动笔5、背诵5、作业2，共 40 分钟。
 */
window.PROJ_LESSON = {
  id: "g6-libai-k1",
  title: "行路难",
  sub: "李白① · 长风破浪会有时",
  short: "李白①",
  lead: "hy", leadEnters: false, layout: "exam",
  klass: "g6",
  scene: "bg_canghai.webp", sceneSoft: false,
  lineRuby: true,
  nextLesson: "下一课　宣州谢朓楼饯别校书叔云",
  callCount: [1, 1],
  callLines: ["{n}，你来替“我”说。", "请{n}站起来，替“我”说。", "{n}，你是先生身边的少年，你来说。"],
  assets: {
    chars: "../chars/",
    img: "img/lb/",
    font: "../font/wenkai.woff2",
    paper: "../img/paper.webp",
    sheet: ""
  },
  nudges: [{ who: "qx", say: "嘘，笔动起来，安静写。" }, { who: "cg", say: "别走神，先生还在看着呢。" }, { who: "hy", say: "笔在动，就对了。" }],
  nudgesLook: [{ who: "cg", say: "眼睛看画面！" }, { who: "qx", say: "回到宴席上来，先生要说话了。" }],
  cast: {
    hy:  { name: "徽音老师", sprite: "teacher", outfit: "daily", x: -183,
           face: { idle: null, talk: "talk", blink: "blink", think: "think", happy: "smile" },
           voice: { prefer: ["Xiaoxiao", "女"], rate: 0.92, pitch: 0.97 } },
    cg:  { name: "长歌", sprite: "changge", outfit: "ancient", x: 1218, face: { idle: null, talk: "talk", blink: "blink", think: "think", happy: "smile" },
           voice: { prefer: ["Yunxi", "Yunjian", "男"], rate: 1.0, pitch: 1.0 } },
    qx:  { name: "清弦", sprite: "qingxian", outfit: "ancient", x: 1470, face: { idle: "idle", talk: "talk", blink: "blink", think: "think", happy: null },
           voice: { prefer: ["Xiaoyi", "Xiaoxiao", "女"], rate: 0.98, pitch: 1.06 } },
    lb:  { name: "李白", sprite: "libai", outfit: "ink", x: 1330, face: {},
           voice: { prefer: ["Yunyang", "Yunjian", "男"], rate: 0.85, pitch: 0.9 } }
  },
  /* 原文（教材 p.121，一字不改） */
  paras: {
    s1: ["金樽清酒斗十千，玉盘珍羞直万钱。", "停杯投箸不能食，拔剑四顾心茫然。"],
    s2: ["欲渡黄河冰塞川，将登太行雪满山。"],
    s3: ["闲来垂钓碧溪上，忽复乘舟梦日边。"],
    s4: ["行路难，行路难，多歧路，今安在？", "长风破浪会有时，直挂云帆济沧海。"],
    all: ["金樽清酒斗十千，玉盘珍羞直万钱。", "停杯投箸不能食，拔剑四顾心茫然。", "欲渡黄河冰塞川，将登太行雪满山。",
          "闲来垂钓碧溪上，忽复乘舟梦日边。", "行路难，行路难，多歧路，今安在？", "长风破浪会有时，直挂云帆济沧海。"]
  },
  /* 重点字词注音（字幕、原文卡都标） */
  ruby: {
    "金樽": "jīn zūn", "珍羞": "zhēn xiū", "投箸": "tóu zhù", "茫然": "máng rán", "冰塞川": "bīng sè chuān",
    "太行": "tài háng", "垂钓": "chuí diào", "乘舟": "chéng zhōu", "歧路": "qí lù", "济沧海": "jì cāng hǎi", "饯行": "jiàn xíng"
  },
  /* 朗读替换（只影响声音）：多音字 */
  voiceFix: [["背", "倍"], ["几行字", "几航字"], ["为我饯行", "位我饯行"], ["为他送行", "位他送行"], ["冰塞川", "冰色川"], ["太行", "太杭"], ["三载", "三宰"], ["斗十千", "抖十千"]],
  segments: [
    /* ================= 入场 ================= */
    { t: "入场　长安城外", s: "入场", min: 3, steps: [
      { vis: { type: "pic", img: "s_changan.webp", cap: "AI 绘图（示意）", full: true },
        who: "hy", say: "同学们，今天你们不在教室里。你们是一位少年，跟在一位大诗人身边。" },
      { who: "hy", say: "这一年，是唐朝天宝三载，公元七百四十四年。地点，长安城外。" },
      { who: "cg", say: "等等，我们跟着的是谁呀？", face: "think" },
      { who: "qx", say: "你看亭子里那位白衣人，腰上挂着剑，好像有心事……", face: "think" },
      { who: "hy", say: "他就是李白。一般认为，他刚刚离开朝廷，朋友们在城外为他送行。" },
      { vis: { type: "card", scene: "bg_yinzhong.webp", title: "李白走过的路（简表）", q: ["701 年　出生（一说生于西域碎叶）", "青年时　离开四川，四处漫游，想做一番大事业", "742 年　被召到长安，在皇帝身边做翰林供奉", "744 年　离开长安——一般认为《行路难》写在这前后", "762 年　去世"], tag: "知人论世" },
        who: "hy", say: "先看一眼他走过的路：四十二岁，他被召进长安；可不到三年，又离开了。今天的诗，就写在这个时候。" },
      { who: "hy", say: "这场宴会，是我们想象的；但等一下李白念的诗，一个字都是真的。" },
      { vis: { type: "pic", img: "s_changan.webp", cap: "AI 绘图（示意）", full: true, lb: true },
        who: "lb", say: "少年，你来了。坐吧，今日朋友们为我饯行。" },
      { cue: { k: "call", t: "替“我”问先生：先生，您要去哪里？" }, note: "点到名的同学，站起来，大声说。",
        ask: "点到名的同学，请站起来，替“我”问先生：先生，您要去哪里？大声一点，让我听见！", by: "hy", hold: true,
        tip: "学生说完，点“继续”。" },
      { who: "lb", say: "去哪里？……我也说不清。来，先喝酒。" }
    ]},

    /* ================= 宴席 ================= */
    { t: "宴席　为什么吃不下", s: "宴席", min: 7, steps: [
      { vis: { type: "pic", img: "s_yanxi.webp", cap: "AI 绘图（示意）", full: true },
        who: "qx", say: "哇，这一桌，看起来好贵！金杯、玉盘，还点着蜡烛。", face: "happy" },
      { vis: { type: "card", scene: "bg_yinzhong.webp", title: "猜一猜：这一桌酒菜，大概值多少钱？", q: ["A　十个铜钱", "B　一百个铜钱", "C　一万个铜钱"] },
        who: "hy", say: "猜一猜：这一桌酒菜，大概值多少钱？A，十个铜钱；B，一百个铜钱；C，一万个铜钱。" },
      { cue: { k: "hand", t: "A、B、C，选一个！" }, note: "两人各选一个，先不说理由。", ask: "两位，各选一个，A、B，还是C？", by: "hy", hold: true,
        timer: { s: 20, label: "选一个" }, tip: "两人都选了，点“继续”。" },
      { vis: { type: "pic", img: "s_yanxi.webp", cap: "AI 绘图（示意）", full: true, lb: true, line: "金樽清酒斗十千，玉盘珍羞直万钱。" },
        who: "lb", say: "金樽清酒斗十千，玉盘珍羞直万钱。" },
      { who: "hy", say: "金杯里的清酒，一斗值十千钱；玉盘里的好菜，值一万钱。" },
      { who: "cg", say: "十千……那不就是一万吗？", face: "think" },
      { vis: { type: "card", scene: "bg_yinzhong.webp", title: "字卡", q: ["**樽**（zūn）：古代的酒杯，以金为饰", "**珍羞**：珍贵的菜肴。羞，同“馐”，美味的食物", "**直**：通“值”，价值"] },
        who: "hy", say: "对，十千就是一万，答案是C。直，通值；羞，同馐，是美味的食物。", sfx: "qing" },
      { vis: { type: "text", scene: "bg_yinzhong.webp", paras: ["s1"] }, cue: { k: "say", t: "齐读：金樽清酒斗十千，玉盘珍羞直万钱" }, note: "声音要亮，要满！",
        ask: "两位一起读前两句。声音要亮、要满，像满桌金光一样！读！", by: "hy", hold: true, tip: "读完点“继续”。" },
      { vis: { type: "pic", img: "s_yanxi.webp", cap: "AI 绘图（示意）", full: true },
        who: "qx", say: "咦？先生怎么不吃了？", face: "think" },
      { cue: { k: "hand", t: "猜：先生放下了什么？又拿起了什么？" }, note: "抢答！", ask: "猜一猜：先生放下了什么？又拿起了什么？抢答！", by: "hy", hold: true,
        tip: "两人说完，点“继续”揭晓。" },
      { vis: { type: "pic", img: "s_bajian.webp", cap: "AI 绘图（示意）", full: true, line: "停杯投箸不能食，拔剑四顾心茫然。" },
        who: "lb", say: "停杯投箸不能食，拔剑四顾心茫然。" },
      { who: "hy", say: "放下酒杯，扔下筷子，吃不下去；拔出宝剑向四面看，心里一片茫然。" },
      { vis: { type: "card", scene: "bg_yinzhong.webp", title: "字卡", q: ["**箸**（zhù）：筷子", "**茫然**：失意的样子"] },
        who: "hy", say: "箸，是筷子。茫然，在这里是失意的样子。" },
      { cue: { k: "gesture", t: "停杯：手掌往下一放　投箸：把筷子一扔" }, note: "站起来，一起做！",
        ask: "站起来，跟我做！停杯——手掌往下一放；投箸——把筷子一扔！", by: "cg", hold: true, tip: "做完点“继续”。" },
      { cue: { k: "gesture", t: "拔剑　四顾　茫然" }, note: "接着做！",
        ask: "拔剑——右手从腰间抽出；四顾——看左、看右、看前、看后；茫然——双手一摊。", by: "cg", hold: true, tip: "做完点“继续”。" },
      { who: "cg", say: "这么好的宴席，为什么吃不下呀？", face: "think" },
      { cue: { k: "call", t: "替“我”问：先生，您心里有什么事？" }, note: "点到名的同学，站起来说。",
        ask: "点到名的同学，请站起来，替“我”问先生：先生，您心里有什么事？", by: "hy", hold: true, tip: "说完点“继续”。" },
      { who: "lb", say: "少年，我心里有一条路，可如今……这条路走不通了。" },
      { who: "hy", say: "李白在长安待了不到三年，没能施展抱负。一般认为，他离开时，心里很不甘。" }
    ]},

    /* ================= 冰与雪 ================= */
    { t: "冰雪　挡住了路", s: "冰与雪", min: 6, steps: [
      { vis: { type: "pic", img: "s_huanghe.webp", cap: "AI 绘图（示意）", full: true, line: "欲渡黄河冰塞川，" },
        who: "lb", say: "欲渡黄河冰塞川——" },
      { vis: { type: "pic", img: "s_taihang.webp", cap: "AI 绘图（示意）", full: true, line: "将登太行雪满山。" },
        who: "lb", say: "将登太行雪满山。" },
      { who: "hy", say: "想要渡过黄河，冰块堵住了河道；准备登上太行山，大雪落满了山。" },
      { vis: { type: "card", scene: "bg_huanghe.webp", title: "字卡", q: ["**欲**：想要　　**将**：准备", "**塞**（sè）：堵住", "**太行**（háng）：太行山"] },
        who: "hy", say: "欲，是想要；将，是准备。塞，读sè，堵住。太行山的行，读háng。" },
      { cue: { k: "gesture", t: "欲渡：双手划桨　冰塞川：往前一推——推不动！" }, note: "一起做！",
        ask: "欲渡——双手划桨；冰塞川——双手往前一推，推不动！", by: "cg", hold: true, tip: "做完点“继续”。" },
      { who: "qx", say: "可是，先生真的要去黄河、去太行山吗？", face: "think" },
      { vis: { type: "card", scene: "bg_huanghe.webp", title: "想一想", q: ["“冰”和“雪”挡住的，真的只是河和山吗？", "", "它们可能代表什么？"] },
        cue: { k: "hand", t: "冰和雪，可能代表什么？" }, note: "两人各说一个想法。",
        ask: "冰和雪挡住的，真的只是河和山吗？它们可能代表什么？两位，各说一个想法。", by: "hy", hold: true,
        timer: { s: 45, label: "冰和雪代表什么" }, tip: "两人都说了，再点“继续”。不要提示。" },
      { vis: { type: "pic", img: "s_taihang.webp", cap: "AI 绘图（示意）", full: true },
        who: "lb", say: "少年，河我渡得过，山我也爬得上。走不过去的，是我自己的前路。" },
      { who: "hy", say: "诗人用冰雪挡路来比喻：自己想做一番事业，却处处受阻。" },
      { vis: { type: "text", scene: "bg_huanghe.webp", paras: ["s2"] }, cue: { k: "say", t: "压低声音，读得沉、读得慢" }, note: "读出推不动的感觉。",
        ask: "压低声音读这两句。读得沉，读得慢，读出推不动的感觉。读！", by: "hy", hold: true, tip: "读完点“继续”。" }
    ]},

    /* ================= 钓与梦 ================= */
    { t: "溪边　钓鱼和一个梦", s: "钓与梦", min: 6, steps: [
      { vis: { type: "pic", img: "s_xiyu.webp", cap: "AI 绘图（示意）", full: true },
        who: "cg", say: "咦，怎么突然换到水边钓鱼了？", face: "think" },
      { vis: { type: "pic", img: "s_xiyu.webp", cap: "AI 绘图（示意）", full: true, line: "闲来垂钓碧溪上，" },
        who: "lb", say: "闲来垂钓碧溪上，" },
      { vis: { type: "pic", img: "s_rimeng.webp", cap: "AI 绘图（示意）", full: true, line: "忽复乘舟梦日边。" },
        who: "lb", say: "忽复乘舟梦日边。" },
      { who: "hy", say: "闲下来，就在碧绿的溪边钓鱼；忽然又梦见自己坐着船，经过太阳旁边。" },
      { who: "hy", say: "这两句里，藏着两位古人：在溪边钓鱼的姜太公，梦见坐船经过日月旁边的伊尹。" },
      { vis: { type: "card", scene: "bg_canghai.webp", title: "猜一猜：姜太公和伊尹，后来怎样了？", q: ["A　一辈子没人知道", "B　遇到贤明的君王，做成大事"] },
        cue: { k: "hand", t: "A 还是 B？" }, note: "两人各选一个！", ask: "猜一猜，姜太公和伊尹后来怎样了？A，还是B？", by: "hy", hold: true,
        tip: "两人都选了，点“继续”。" },
      { vis: { type: "card", scene: "bg_canghai.webp", title: "猜一猜：姜太公和伊尹，后来怎样了？", q: ["A　一辈子没人知道", "B　遇到贤明的君王，做成大事"],
               ans: ["**B**　姜太公在溪边钓鱼，遇到周文王，助周灭商", "伊尹梦见乘船经过日月旁边，后被商汤请去，助商灭夏"], tag: "教材注释" },
        who: "lb", say: "姜太公在溪边钓鱼，遇见了周文王；伊尹梦见乘船经过日月，后来被商汤请去。", sfx: "qing" },
      { vis: { type: "pic", img: "s_rimeng.webp", cap: "AI 绘图（示意）", full: true },
        who: "lb", say: "他们，都等到了那一天。少年，也许，我也能等到。" },
      { who: "hy", say: "所以这两句不是在说闲情，是在说盼望：诗人对做一番事业，还有期待。" },
      { cue: { k: "call", t: "替“我”对先生说：先生，您也一定会等到的！" }, note: "点到名的同学，站起来说。",
        ask: "点到名的同学，请站起来，替“我”对先生说：先生，您也一定会等到的！", by: "hy", hold: true, tip: "说完点“继续”。" },
      { who: "qx", say: "先生说话的声音……好像跟刚才不一样了？", face: "think" },
      { who: "hy", say: "记住这个感觉。等一下，我们要把它画出来。" }
    ]},

    /* ================= 岔路与长风 ================= */
    { t: "岔路　长风破浪", s: "长风", min: 6, steps: [
      { vis: { type: "pic", img: "s_qilu.webp", cap: "AI 绘图（示意）", full: true, line: "行路难，行路难，多歧路，今安在？" },
        who: "lb", say: "行路难，行路难，多歧路，今安在？" },
      { who: "hy", say: "路难走啊，路难走！岔路这么多，我如今在哪里？你看先生站在岔路口，每条路都钻进了雾里。" },
      { vis: { type: "card", scene: "bg_canghai.webp", title: "字卡", q: ["**歧路**（qí）：岔道", "**安**：哪里　　今安在：如今在哪里"] },
        who: "cg", say: "刚刚不是有盼望了吗？怎么又难过起来了？", face: "think" },
      { vis: { type: "card", scene: "bg_canghai.webp", title: "想一想：这一句怎么读？", q: ["行路难，行路难，多歧路，今安在？", "", "读快，还是读慢？　声音高，还是低？"] },
        cue: { k: "hand", t: "快还是慢？高还是低？" }, note: "两人各说一个答案。",
        ask: "这一句，该读快，还是读慢？声音高，还是低？两位各说一个答案。", by: "hy", hold: true, tip: "两人都说了，点“继续”。" },
      { vis: { type: "text", scene: "bg_canghai.webp", paras: ["s4"] }, cue: { k: "say", t: "三个字一顿，一顿比一顿急！" }, note: "最后“今安在”，像对着天问。",
        ask: "三个字一顿，一顿比一顿急！最后，今安在，要像对着天问出来。读！", by: "hy", hold: true, tip: "读完点“继续”。" },
      { vis: { type: "pic", img: "s_qilu.webp", cap: "AI 绘图（示意）", full: true },
        who: "qx", say: "先生……您还好吗？", face: "think" },
      { vis: { type: "pic", img: "s_changfeng.webp", cap: "AI 绘图（示意）", full: true, lb: true, line: "长风破浪会有时，直挂云帆济沧海。" },
        who: "lb", say: "长风破浪会有时，直挂云帆济沧海！" },
      { who: "hy", say: "总会有那么一天，我会乘着长风冲破巨浪，挂起高高的船帆，渡过大海！" },
      { vis: { type: "card", scene: "bg_canghai.webp", title: "字卡", q: ["**会有时**：总会有那么一天", "**云帆**：高高的船帆", "**济**（jì）：渡　　**沧海**：大海"] },
        who: "hy", say: "会有时，总会有那么一天。云帆，高高的船帆。济，是渡。沧海，是大海。" },
      { cue: { k: "gesture", t: "长风破浪：双臂向前推开　直挂云帆：双手高高举起" }, note: "一起做！",
        ask: "长风破浪——双臂向前，用力推开；直挂云帆——双手，高高举起！", by: "cg", hold: true, tip: "做完点“继续”。" },
      { vis: { type: "card", scene: "bg_canghai.webp", title: "这两句，后来去了哪里？", q: ["一千多年来，“长风破浪会有时”常被人写在毕业赠言、书签上，", "送给正在难处的人。", "", "你会把这句话，送给谁？"] },
        who: "hy", say: "这两句诗，一千多年来，一直被人抄下来，送给正在难处的人。你会把它送给谁？想一想，等一下写作业时用得上。" },
      { cue: { k: "call", t: "替“我”把最后两句送给先生" }, note: "站直，声音像海风一样大！",
        ask: "点到名的同学，请站起来，替“我”把最后两句送给先生。站直，声音要像海风一样大！", by: "hy", hold: true, tip: "读完点“继续”。" }
    ]},

    /* ================= 动笔 ================= */
    { t: "动笔　李白的心情曲线", s: "动笔", min: 5, steps: [
      { vis: { type: "card", scene: "bg_xinglv.webp", title: "画出李白的心情曲线（黑笔）", q: ["① 金樽清酒……直万钱", "② 停杯投箸……心茫然", "③ 欲渡黄河……雪满山", "④ 闲来垂钓……梦日边", "⑤ 行路难……今安在", "⑥ 长风破浪……济沧海", "", "每组打一个点（高／中／低），连成线；点旁写一个心情词"] },
        who: "hy", say: "现在保持安静，笔在动。用黑笔，给六组诗句各打一个点，连成一条线。" },
      { who: "hy", say: "每个点旁边，写一个词：这时候，李白是什么心情？写完举手，让我看到。",
        timer: { s: 180, label: "黑笔：画心情曲线", half: "画完点的同学，开始给每个点写心情词。" } },
      { vis: { type: "card", scene: "bg_xinglv.webp", title: "交换看（蓝笔补）", q: ["两人交换学习单", "用蓝笔，给对方补一处"] },
        who: "hy", say: "时间到。两人交换学习单，用蓝笔，给对方补一处。", timer: { s: 60, label: "交换，蓝笔补一处" } },
      { vis: { type: "card", scene: "bg_xinglv.webp", title: "参考：心情曲线", q: ["① 金樽清酒：**高**　热闹、富足", "② 停杯投箸：**跌到低**　茫然、失意", "③ 欲渡黄河：**更低**　受阻、无路可走",
               "④ 闲来垂钓：**回升**　盼望、期待", "⑤ 行路难：**又跌下**　焦急、迷茫", "⑥ 长风破浪：**最高**　坚定、豪迈"],
               ans: ["高 → 低 → 更低 → 回升 → 又跌 → **最高**", "心情词言之有理就可以"], tag: "参考" },
        who: "hy", say: "看，这条线起起落落，可最后一笔，冲到了最高。再难，李白也不肯认输。", sfx: "qing" }
    ]},

    /* ================= 背诵 ================= */
    { t: "背诵　镜头串", s: "背诵", min: 5, steps: [
      { vis: { type: "text", scene: "bg_xueshan.webp", paras: ["all"] },
        who: "hy", say: "我们先看着全诗，跟着先生，一句一句读。" },
      { read: { paras: ["all"], mode: "echo", who: "lb" }, note: "一句一句跟读，读出先生的心情。" },
      { vis: { type: "card", scene: "bg_xueshan.webp", title: "镜头串：只留开头，一起背", q: ["金樽……　　玉盘……", "停杯……　　拔剑……", "欲渡……　　将登……", "闲来……　　忽复……", "行路难……", "长风……　　直挂……"] },
        who: "hy", say: "现在，每句只留开头两个字。卡住了别着急，想想：那一刻，先生在做什么？" },
      { cue: { k: "say", t: "齐背全诗：金樽清酒……济沧海" }, note: "一起背！", ask: "两位一起，从金樽清酒，背到济沧海。背！", by: "hy", hold: true,
        tip: "卡住时提示画面：桌上摆着什么？河里有什么？溪边有谁？海上有什么？剩不到2分钟，只齐背“行路难”到最后。" },
      { cue: { k: "say", t: "一人背一半，再交换" }, note: "第一位背宴席和冰雪，第二位背钓与梦和长风。",
        ask: "第二遍，一人背一半：一位背前六句，另一位背后五句。背完，再交换。", by: "hy", hold: true, tip: "背完点“继续”。" }
    ]},

    /* ================= 作业 ================= */
    { t: "作业　送别", s: "作业", min: 2, steps: [
      { vis: { type: "card", scene: "bg_canghai.webp", title: "作业", q: ["1　跟着音频，跟读三遍", "2　背熟全诗，下节课抽背", "3　学习单背面写五句话：", "我的一件“行路难”的事，", "后来我怎么坚持"] },
        who: "hy", say: "作业三件事。第一，回家跟着音频跟读三遍；第二，把全诗背熟。" },
      { who: "hy", say: "第三，在学习单背面写五句话：我遇到过的一件行路难的事，后来我是怎么坚持的。" },
      { who: "hy", say: "下节课一开始，每人背一遍全诗，再把你写的五句话，读给大家听。" },
      { vis: { type: "pic", img: "s_yuanqu.webp", cap: "AI 绘图（示意）", full: true },
        who: "lb", say: "少年，送到这里就好。后会有期！" },
      { vis: { type: "end", scene: "s_yuanqu.webp" }, who: "cg", say: "先生，一路走好！下次见！", face: "happy" }
    ]}
  ]
};
