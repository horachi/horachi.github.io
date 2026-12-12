/* 课程目录（课堂投屏 ketang、回家学习、名家诵读 reading 都从这里取）。reading 是外链，只跳转不下载。
   ready:false 的课先显示“即将上线”。 */
window.XUE_LESSONS = [
  { id: "g4-game", klass: "G4", title: "★ 期末复习闯关", sub: "每天一轮 20–25 分钟 · 题目每次会换 · 错题本 · 重点背诵清单", ready: true, game: true, page: "game.html" },
  { id: "kq-1", klass: "G4", title: "孔雀东南飞 · 第1课", sub: "兰芝被遣", ready: true, review: true, ketang: "ketang/kq-1.html", reading:{title:"《孔雀东南飞》诵读（中华经典资源库）",url:"https://www.bilibili.com/video/BV1qJ411D7hm/"} },
  { id: "kq-2", klass: "G4", title: "孔雀东南飞 · 第2课", sub: "精妆辞别·大道结誓", ready: true, review: true, ketang: "ketang/kq-2.html", reading:{title:"《孔雀东南飞》诵读（中华经典资源库）",url:"https://www.bilibili.com/video/BV1qJ411D7hm/"} },
  { id: "kq-3", klass: "G4", title: "孔雀东南飞 · 第3课", sub: "回家与逼婚", ready: true, review: true, ketang: "ketang/kq-3.html", reading:{title:"《孔雀东南飞》诵读（中华经典资源库）",url:"https://www.bilibili.com/video/BV1qJ411D7hm/"} },
  { id: "kq-4", klass: "G4", title: "孔雀东南飞 · 第4课", sub: "迎亲与路上相会", ready: true, review: true, ketang: "ketang/kq-4.html", reading:{title:"《孔雀东南飞》诵读（中华经典资源库）",url:"https://www.bilibili.com/video/BV1qJ411D7hm/"} },
  { id: "kq-5", klass: "G4", title: "孔雀东南飞 · 第5课", sub: "合葬与回到开头", ready: true, review: true, ketang: "ketang/kq-5.html", reading:{title:"《孔雀东南飞》诵读（中华经典资源库）",url:"https://www.bilibili.com/video/BV1qJ411D7hm/"} },
  { id: "g4-final", klass: "G4", title: "交复习单照片（自愿）", sub: "做了纸上的复习单，可以拍照给老师看", ready: true, final: true, photo: true, page: "final.html" },
  { id: "g6-game", klass: "G6", title: "★ 期末复习闯关", sub: "每天一轮 20–30 分钟 · 题目每次会换 · 错题本 · 重点背诵清单", ready: true, game: true, page: "game.html?l=g6-game", ketang: "ketang/g6-final.html" },
  { id: "g6-final", klass: "G6", title: "交复习单照片（自愿）", sub: "做了纸上的复习单，可以拍照给老师看", ready: true, final: true, photo: true, page: "final.html?l=g6-final" },
  { id: "lb-1", klass: "G6", title: "李白① · 行路难", sub: "长风破浪会有时", ready: true, ketang: "ketang/g6-libai-1.html" },
  { id: "lb-3", klass: "G6", title: "李白③ · 将进酒", sub: "天生我材必有用", ready: true, ketang: "ketang/g6-libai-3.html" },
  { id: "xy-1", klass: "G6", title: "20 · 学弈", sub: "第八单元 专注 · 《孟子》", ready: true, ketang: "ketang/g6-xueyi-1.html" }
];
