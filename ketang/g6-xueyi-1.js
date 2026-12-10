/* 六年级 · 20 学弈（剧场版 · 沉浸版）课堂投屏配置
 * 2026-12-10 起稿。依据：《弦歌互动课堂 Skill 集》课堂版；项目文档《G6_20学弈_教案》。
 * 剧场设定：全班是弈秋的“第三个学生”——“我”，坐在两位师兄旁边一起学棋。庭院、对话都是想象（屏上标“AI 绘图（示意）”）。
 * 人物：徽音老师（hy，主讲兼旁白）；长歌（cg）、清弦（qx）伴学；弈秋（yq）、孟子（mz）只出声音。
 *    孟子念原文（tools/xueyi_voice.py 按停顿逐小句录）。
 * 原文：北师大六年级教材 p.103（第八单元“专注”），一字不改。释义按教材译文与《现代汉语词典》。
 * 知识起源：出自《孟子·告子上》。孟子对君王（一般认为是齐王）讲这个故事；同一段里还有“一日暴之，十日寒之”（成语“一曝十寒”）。
 *    “举棋不定”出自《左传》，说明春秋时已有“弈”。
 * 场景图：豆包 AI 绘（img/lb/s20_*.webp）；讲解卡背景用名画（与李白课共用 bg_*.webp）。
 * 环节：入场3、弈4、读通7、读懂10、想一想8、评一评5、背诵2、作业1，共 40 分钟。
 */
window.PROJ_LESSON = {
  id: "g6-xueyi-k1",
  title: "学弈",
  sub: "第八单元 专注 · 《孟子》",
  short: "学弈",
  lead: "hy", leadEnters: false, layout: "exam",
  klass: "g6",
  scene: "s20_yiqiu.webp", sceneSoft: false,
  lineRuby: true,
  nextLesson: "下一课　期末复习",
  callCount: [1, 1],
  callLines: ["{n}，你来替“我”说。", "请{n}站起来，替“我”说。", "{n}，你是弈秋的学生，你来说。"],
  assets: {
    chars: "../chars/",
    img: "img/lb/",
    font: "../font/wenkai.woff2",
    paper: "../img/paper.webp",
    sheet: ""
  },
  nudges: [{ who: "qx", say: "嘘，笔动起来，安静写。" }, { who: "cg", say: "专心！别学那位师兄看天上。" }, { who: "hy", say: "笔在动，就对了。" }],
  nudgesLook: [{ who: "cg", say: "眼睛看棋盘！" }, { who: "qx", say: "回到院子里来，先生要说话了。" }],
  cast: {
    hy:  { name: "徽音老师", sprite: "teacher", outfit: "daily", x: -183,
           face: { idle: null, talk: "talk", blink: "blink", think: "think", happy: "smile" },
           voice: { prefer: ["Xiaoxiao", "女"], rate: 0.92, pitch: 0.97 } },
    cg:  { name: "长歌", sprite: "changge", outfit: "ancient", x: 1218, face: { idle: null, talk: "talk", blink: "blink", think: "think", happy: "smile" },
           voice: { prefer: ["Yunxi", "Yunjian", "男"], rate: 1.0, pitch: 1.0 } },
    qx:  { name: "清弦", sprite: "qingxian", outfit: "ancient", x: 1470, face: { idle: "idle", talk: "talk", blink: "blink", think: "think", happy: null },
           voice: { prefer: ["Xiaoyi", "Xiaoxiao", "女"], rate: 0.98, pitch: 1.06 } },
    yq:  { name: "弈秋", sprite: "libai", outfit: "none", x: 2600, face: {},
           voice: { prefer: ["Yunyang", "男"], rate: 0.86, pitch: 0.9 } },
    mz:  { name: "孟子", sprite: "libai", outfit: "none", x: 2600, face: {},
           voice: { prefer: ["Yunjian", "男"], rate: 0.86, pitch: 0.95 } }
  },
  /* 原文（教材 p.103，一字不改），一句一行 */
  paras: {
    all: ["弈秋，通国之善弈者也。", "使弈秋诲二人弈，", "其一人专心致志，惟弈秋之为听；", "一人虽听之，一心以为有鸿鹄将至，",
          "思援弓缴而射之。", "虽与之俱学，弗若之矣。", "为是其智弗若与？曰：非然也。"],
    p1: ["弈秋，通国之善弈者也。"],
    p2: ["使弈秋诲二人弈，", "其一人专心致志，惟弈秋之为听；"],
    p3: ["一人虽听之，一心以为有鸿鹄将至，", "思援弓缴而射之。"],
    p4: ["虽与之俱学，弗若之矣。", "为是其智弗若与？曰：非然也。"]
  },
  /* 重点字词注音（词与词不重叠） */
  ruby: {
    "弈秋": "yì qiū", "善弈": "shàn yì", "诲": "huì", "惟": "wéi", "鸿鹄": "hóng hú", "援弓缴": "yuán gōng zhuó",
    "俱学": "jù xué", "弗若之矣": "fú ruò zhī yǐ", "弗若与": "fú ruò yú"
  },
  /* 朗读替换（只影响声音） */
  voiceFix: [["缴", "卓"], ["弗若与", "弗若鱼"], ["之为听", "之维听"], ["为是其智", "位是其智"], ["鸿鹄", "鸿胡"]],
  segments: [
    /* ================= 入场 ================= */
    { t: "入场　弈秋的院子", s: "入场", min: 3, steps: [
      { vis: { type: "pic", img: "s20_yiqiu.webp", cap: "AI 绘图（示意）", full: true },
        who: "hy", say: "同学们，今天我们回到两千多年前的战国时代。这里是一座竹林里的院子。" },
      { who: "hy", say: "石桌前坐着的老先生，叫弈秋。他是全国下棋下得最好的人。今天，你们是他新收的学生。" },
      { who: "hy", say: "这个院子和对话是我们想象的；等一下念的课文，一个字都是真的。" },
      { who: "qx", say: "我们……要跟全国最厉害的棋手学下棋？", face: "think" },
      { cue: { k: "call", t: "替“我”向先生行礼：先生好，学生来学棋了！" }, note: "点到名的同学，站起来，拱手行礼。",
        ask: "点到名的同学，请站起来，双手抱拳，替“我”向先生行礼：先生好，学生来学棋了！", by: "hy", hold: true,
        tip: "学生说完，点“继续”。" },
      { who: "yq", say: "好。坐下吧。你左边那两位，是早来的师兄。今天，你先看他们怎么学。" }
    ]},

    /* ================= 弈 ================= */
    { t: "一个字　弈", s: "弈", min: 4, steps: [
      { vis: { type: "pic", img: "s20_qizi.webp", cap: "AI 绘图（示意）", full: true },
        who: "cg", say: "黑子、白子，一格一格的……这是什么棋？", face: "think" },
      { vis: { type: "card", scene: "bg_xinglv.webp", title: "猜一猜：围棋下了多少年？", q: ["A　一百多年", "B　五百多年", "C　两千多年以上"] },
        cue: { k: "hand", t: "A、B、C，选一个！" }, note: "两人各选一个。", ask: "猜一猜：这种棋，中国人下了多少年？A、B、C，选一个！", by: "hy", hold: true,
        timer: { s: 20, label: "选一个" }, tip: "两人都选了，点“继续”。" },
      { vis: { type: "card", scene: "bg_xinglv.webp", title: "猜一猜：围棋下了多少年？", q: ["A　一百多年", "B　五百多年", "C　两千多年以上"],
               ans: ["**C**　古时候说的“弈”，就是围棋", "春秋时的《左传》就有“举棋不定”这个说法"], tag: "知识" },
        who: "hy", say: "答案是C。古时候说的弈，指的就是围棋。春秋时候的书里，就有举棋不定这个说法了。", sfx: "qing" },
      { vis: { type: "card", scene: "bg_xinglv.webp", title: "字卡：弈（yì）", q: ["上面是“亦”：表示读音", "下面是“廾”：像两只手", "两只手在棋盘上下棋——**弈**", "", "**弈**：下棋　　**弈秋**：善于下棋的“秋”"] },
        who: "hy", say: "弈字，上面的亦表示读音，下面的廾像两只手。这位老先生名叫秋，因为棋下得好，人们就叫他弈秋。" },
      { cue: { k: "gesture", t: "弈：两根手指夹起棋子，轻轻落下" }, note: "一起做！",
        ask: "大家伸出食指和中指，夹起一颗看不见的棋子，轻轻落在桌上——这就是弈！", by: "cg", hold: true, tip: "做完点“继续”。" }
    ]},

    /* ================= 读通 ================= */
    { t: "读通　古人怎样读书", s: "读通", min: 7, steps: [
      { vis: { type: "pic", img: "s20_mengzi.webp", cap: "AI 绘图（示意）", full: true },
        who: "hy", say: "这个故事，是两千多年前的孟子讲的。孟子名轲，是战国时期的思想家，继承了孔子的思想。" },
      { vis: { type: "text", scene: "bg_yinzhong.webp", paras: ["all"] },
        who: "hy", say: "先听孟子把全文念一遍。注意他在哪里停一停。" },
      { read: { paras: ["all"], mode: "listen", who: "mz" }, note: "听孟子念，注意哪里停。" },
      { vis: { type: "card", scene: "bg_yinzhong.webp", title: "读出停顿（／）", q: ["弈秋，／通国之／善弈者也。", "使／弈秋／诲二人弈，", "其一人／专心致志，／惟弈秋之为听；", "一人／虽听之，／一心以为／有鸿鹄将至，", "思／援弓缴／而射之。", "虽与之／俱学，／弗若之矣。", "为是／其智／弗若与？／曰：／非然也。"] },
        who: "qx", say: "原来文言文要这样，一小顿一小顿地读。", face: "think" },
      { read: { paras: ["all"], mode: "echo", who: "mz" }, note: "孟子念一句，你们跟一句。" },
      { vis: { type: "text", scene: "bg_yinzhong.webp", paras: ["all"] }, cue: { k: "say", t: "像古人一样，摇头晃脑地读！" }, note: "两人一起读全文。",
        ask: "课本里的冬冬说，他喜欢古人那样摇头晃脑地诵读。我们也来！两位一起，摇头晃脑地读全文。读！", by: "hy", hold: true, tip: "读完点“继续”。" }
    ]},

    /* ================= 读懂 ================= */
    { t: "读懂　一句一句看", s: "读懂", min: 10, steps: [
      { vis: { type: "pic", img: "s20_yiqiu.webp", cap: "AI 绘图（示意）", full: true, line: "弈秋，通国之善弈者也。" },
        who: "mz", say: "弈秋，通国之善弈者也。" },
      { who: "hy", say: "弈秋，是全国最善于下棋的人。通国，就是全国；善，是擅长。" },
      { vis: { type: "card", scene: "bg_huanghe.webp", title: "字卡：判断句", q: ["弈秋，通国之善弈者**也**。", "= 弈秋**是**全国最善于下棋的人。", "", "“……者也”：古文里说“谁是什么”", "**之**：的"] },
        who: "hy", say: "句子最后的也，表示判断：弈秋，是这样的人。中间的之，就是的。" },
      { vis: { type: "pic", img: "s20_jiaoqi.webp", cap: "AI 绘图（示意）", full: true, line: "使弈秋诲二人弈，其一人专心致志，惟弈秋之为听；" },
        who: "mz", say: "使弈秋诲二人弈，其一人专心致志，惟弈秋之为听；" },
      { who: "hy", say: "让弈秋教两个人下棋。其中一个人一心一意、聚精会神，只听弈秋的教导。" },
      { vis: { type: "card", scene: "bg_huanghe.webp", title: "字卡", q: ["**使**：让　　**诲**（huì）：教导", "**惟**（wéi）：只", "**惟弈秋之为听**：只听弈秋的", "**专心致志**：一心一意，聚精会神"] },
        who: "hy", say: "使，让。诲，教导。惟，只。惟弈秋之为听，就是只听弈秋的。" },
      { vis: { type: "pic", img: "s20_jiaoqi.webp", cap: "AI 绘图（示意）", full: true },
        who: "cg", say: "看左边那位师兄：身子往前，眼睛一直盯着棋盘。", face: "think" },
      { vis: { type: "pic", img: "s20_honghu.webp", cap: "AI 绘图（示意）", full: true },
        who: "qx", say: "可是右边那位，抬着头……他在看什么？哇，天上飞过一群天鹅！", face: "think" },
      { vis: { type: "pic", img: "s20_sheyan.webp", cap: "AI 绘图（示意）", full: true, line: "一人虽听之，一心以为有鸿鹄将至，思援弓缴而射之。" },
        who: "mz", say: "一人虽听之，一心以为有鸿鹄将至，思援弓缴而射之。" },
      { who: "hy", say: "另一个人虽然也在听，心里却想着有天鹅要飞来，想着拿起弓箭去射它。" },
      { vis: { type: "card", scene: "bg_canghai.webp", title: "字卡", q: ["**鸿鹄**（hóng hú）：天鹅", "**援**：拉，拿起", "**缴**（zhuó）：系在箭上的丝绳", "**射之**：射天鹅（之 = 天鹅）"] },
        who: "hy", say: "鸿鹄，是天鹅。援，拉。缴，读zhuó，是系在箭上的丝绳，射出去还能把箭和猎物拉回来。" },
      { cue: { k: "gesture", t: "援弓缴而射之：拉开弓，瞄准天上，放！" }, note: "站起来，一起做！",
        ask: "站起来！援弓——拉开弓；缴——箭上系好丝绳；瞄准天上的鸿鹄，射之——放！", by: "cg", hold: true, tip: "做完点“继续”。" },
      { vis: { type: "pic", img: "s20_duiyi.webp", cap: "AI 绘图（示意）", full: true, line: "虽与之俱学，弗若之矣。" },
        who: "mz", say: "虽与之俱学，弗若之矣。" },
      { who: "hy", say: "这个人虽然和专心的那个人一起学习，成绩却不如他了。" },
      { vis: { type: "card", scene: "bg_canghai.webp", title: "字卡", q: ["**俱**：一起　　**弗**（fú）：不", "**弗若**：不如　　**矣**（yǐ）：了", "**与之俱学**：和他（专心的人）一起学"] },
        who: "hy", say: "俱，一起。弗，不。弗若，不如。矣，相当于了。" }
    ]},

    /* ================= 想一想 ================= */
    { t: "想一想　为什么不如他", s: "想一想", min: 8, steps: [
      { vis: { type: "pic", img: "s20_duiyi.webp", cap: "AI 绘图（示意）", full: true },
        who: "yq", say: "你看，几个月过去了。两位师兄对弈，一位落子很稳，另一位抓着头，不知道下在哪里。" },
      { vis: { type: "card", scene: "bg_xueshan.webp", title: "两个人：哪里一样？哪里不一样？", q: ["老师：　　　　时间：　　　　地点：", "", "听讲：　　　　心里想：", "", "结果："] },
        cue: { k: "hand", t: "哪里一样？哪里不一样？" }, note: "两人轮流说，一人说一样。",
        ask: "两个学生，哪里一样？哪里不一样？两位轮流说，一人说一样，说到想不出来为止！", by: "hy", hold: true,
        timer: { s: 60, label: "一样和不一样" }, tip: "两人说完，点“继续”看答案。" },
      { vis: { type: "card", scene: "bg_xueshan.webp", title: "两个人：哪里一样？哪里不一样？", q: ["**一样**：同一个老师（弈秋）、一起学（俱学）、都在听", "**不一样**：一个“专心致志”，一个“一心以为有鸿鹄将至”"],
               ans: ["只有**心**不一样 → 结果不一样", "所以：差别出在专不专心"], tag: "逻辑" },
        who: "hy", say: "老师一样，一起学，都在听。只有一样不同：心。心不同，结果就不同。", sfx: "qing" },
      { vis: { type: "pic", img: "s20_mengzi.webp", cap: "AI 绘图（示意）", full: true, line: "为是其智弗若与？曰：非然也。" },
        who: "mz", say: "为是其智弗若与？曰：非然也。" },
      { who: "hy", say: "是因为他的智力不如那个人吗？回答说：不是这样的。" },
      { vis: { type: "card", scene: "bg_xueshan.webp", title: "字卡", q: ["**为**（wèi）：因为　　**其**：他的", "**与**（yú）：同“欤”，相当于“吗”", "**曰**：说　　**非然**：不是这样"] },
        who: "hy", say: "为，因为；其，他的；与，同欤，相当于吗；曰，说；非然，不是这样。", v: "为，读位，是因为；其，他的；与，读鱼，同欤，相当于吗；曰，说；非然，不是这样。" },
      { who: "cg", say: "孟子自己问，又自己答。这是为什么？", face: "think" },
      { vis: { type: "card", scene: "bg_xueshan.webp", title: "想一想", q: ["孟子为什么不直接说“他不专心”，", "偏要先问“是他笨吗”？"] },
        cue: { k: "hand", t: "为什么先问再答？" }, note: "两人各说一个想法。",
        ask: "孟子为什么不直接说他不专心，偏要先问：是他笨吗？两位，各说一个想法。", by: "hy", hold: true,
        timer: { s: 45, label: "为什么先问再答" }, tip: "两人都说了，再点“继续”。不要提示。" },
      { who: "hy", say: "先把“是他笨”这个猜想排除掉，剩下的原因就只有一个：不专心。" },
      { who: "hy", say: "自己问、自己答，叫设问。它能让听的人一下子想清楚。" },
      { vis: { type: "pic", img: "s20_mengzi.webp", cap: "AI 绘图（示意）", full: true },
        who: "hy", say: "这段话出自《孟子·告子上》。孟子是讲给一位君王听的，一般认为是齐王。" },
      { who: "hy", say: "同一段里，孟子还说：晒一天，冻十天，什么也长不好。后来就有了成语，一曝十寒。" }
    ]},

    /* ================= 评一评 ================= */
    { t: "评一评　用成语说两个人", s: "评一评", min: 5, steps: [
      { vis: { type: "card", scene: "bg_yinzhong.webp", title: "用成语评价弈秋的两个弟子", q: ["专心致志　聚精会神　一心一意", "心不在焉　三心二意　一心二用", "", "第一个弟子：（　　　　）", "第二个弟子：（　　　　）"] },
        cue: { k: "call", t: "用一个成语评价一个弟子" }, note: "点到名的同学，站起来说。",
        ask: "点到名的同学，请站起来：选一个成语，评价一个弟子，再说一句为什么。", by: "hy", hold: true, tip: "说完点“继续”，再点另一位。" },
      { cue: { k: "call", t: "评价另一个弟子" }, note: "点到名的同学，站起来说。",
        ask: "下一位同学，请站起来：用另一个成语，评价另一个弟子。", by: "hy", hold: true, tip: "说完点“继续”。" },
      { vis: { type: "pic", img: "s20_jiaoqi.webp", cap: "AI 绘图（示意）", full: true },
        cue: { k: "gesture", t: "小表演：一人演专心的弟子，一人演想射天鹅的弟子" }, note: "弈秋说一句，你们演一下。",
        ask: "来演一下！一位演专心的弟子，一位演想射天鹅的弟子。听弈秋先生说话，用动作和表情演出来！", by: "hy", hold: true, tip: "下一句是弈秋的台词，演完点“继续”。" },
      { who: "yq", say: "这一步棋，要先守住这里，再往外走。……你们两个，都听懂了吗？" },
      { cue: { k: "say", t: "两位“弟子”各回答先生一句" }, note: "专心的怎么答？走神的怎么答？",
        ask: "两位弟子，各回答先生一句：专心的弟子怎么答？想射天鹅的弟子又怎么答？", by: "hy", hold: true, tip: "演完点“继续”。" }
    ]},

    /* ================= 背诵 ================= */
    { t: "背诵　镜头串", s: "背诵", min: 2, steps: [
      { vis: { type: "card", scene: "bg_canghai.webp", title: "镜头串：只留开头，一起背", q: ["弈秋，……", "使弈秋……", "其一人……　惟……", "一人虽听之，……", "思援……", "虽与之……　弗若……", "为是……　曰：……"] },
        cue: { k: "say", t: "看着开头，齐背全文" }, note: "院子、两位师兄、天鹅、对弈、孟子。",
        ask: "看着开头，两位一起背全文！卡住了，想想那一幅画。背！", by: "hy", hold: true,
        tip: "卡住时提示：先生是谁？右边的师兄在想什么？他和谁一起学？孟子问了什么？不念原句。" }
    ]},

    /* ================= 作业 ================= */
    { t: "作业", s: "作业", min: 1, steps: [
      { vis: { type: "card", scene: "bg_canghai.webp", title: "作业", q: ["1　背熟《学弈》，会默写", "2　解释：弈　诲　惟　缴　弗　矣", "3　续写 5 句（课本丁丁的设想）：", "　　如果两个人都专心致志……"] },
        who: "hy", say: "作业三件事：背熟全文；写出六个字的意思；再像课本里的丁丁那样，续写五句：如果两个人都专心致志，会怎样？" },
      { vis: { type: "pic", img: "s20_yiqiu.webp", cap: "AI 绘图（示意）", full: true },
        who: "yq", say: "学棋如此，读书也如此。心在哪里，功夫就在哪里。去吧。" },
      { vis: { type: "end", scene: "s20_yiqiu.webp" }, who: "cg", say: "谢谢弈秋先生！下次见！", face: "happy" }
    ]}
  ]
};
