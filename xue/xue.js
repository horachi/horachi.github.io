/* 学生课后版 公用：和后台说话（Google 表格脚本）、登录状态、小工具。
 * XUE.api 为空时进入“本机试用模式”：用这台电脑的浏览器存储模拟后台（老师看不到），方便先试流程。 */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem("xue_" + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem("xue_" + k, JSON.stringify(v)); } catch (e) {} },
    del: function (k) { try { localStorage.removeItem("xue_" + k); } catch (e) {} }
  };

  /* ---------- 本机试用模式（模拟后台） ---------- */
  function mock(b) {
    var db = store.get("mockdb", null);
    if (!db) {
      db = { stu: {}, prog: {}, recs: [], t: null, n: 0 };
      [["G4-1001", "试用学生", "G4"], ["G6-1001", "试用学生六年级", "G6"]].forEach(function (s) { db.stu[s[0]] = { name: s[1], klass: s[2], pw: null }; });
    }
    var save = function () { store.set("mockdb", db); };
    var code = String(b.code || "").trim().toUpperCase(), st = db.stu[code];
    var auth = function () { if (!st) throw "nocode"; if (!st.pw) throw "nopw"; if (st.pw !== b.pw) throw "badpw"; };
    var tauth = function () { if (!db.t) throw "tnopw"; if (db.t !== b.tpw) throw "tbadpw"; };
    try {
      switch (b.action) {
        case "login":
          if (!st) return { ok: false, err: "nocode" };
          if (!st.pw) { if (!b.newpw) return { ok: true, needSet: true, name: st.name }; if (String(b.newpw).length < 4) return { ok: false, err: "short" }; st.pw = b.newpw; save(); }
          else if (st.pw !== b.pw) return { ok: false, err: "badpw" };
          return { ok: true, name: st.name, klass: st.klass, code: code };
        case "state": auth();
          var p = {}, rv = {};
          Object.keys(db.prog).forEach(function (k) { var a = k.split("|"); if (a[0] === code) p[a[1]] = db.prog[k]; });
          db.recs.forEach(function (r) { if (r.code === code) rv[r.lesson] = r; });
          return { ok: true, name: st.name, klass: st.klass, progress: p, reviews: rv };
        case "save": auth(); var k = code + "|" + b.lesson, o = db.prog[k] || {}; for (var x in b.data) o[x] = b.data[x]; db.prog[k] = o; save(); return { ok: true };
        case "audio": auth(); db.n++; db.recs.push({ row: db.n, time: new Date().toISOString(), code: code, name: st.name, lesson: b.lesson, id: "m" + db.n, dur: b.dur, status: "", comment: "", b64: b.b64, mime: b.mime }); save(); return { ok: true };
        case "tlogin": if (!db.t) { if (!b.newtpw || String(b.newtpw).length < 6) return { ok: true, needSet: true }; db.t = b.newtpw; save(); return { ok: true }; } tauth(); return { ok: true };
        case "tlist": tauth();
          var pr = {}; Object.keys(db.prog).forEach(function (k) { pr[k] = db.prog[k]; });
          return { ok: true, students: Object.keys(db.stu).map(function (c) { return { code: c, name: db.stu[c].name, klass: db.stu[c].klass, hasPw: !!db.stu[c].pw }; }), progress: pr,
                   recs: db.recs.map(function (r) { return { row: r.row, time: r.time, code: r.code, name: r.name, lesson: r.lesson, id: r.id, dur: r.dur, status: r.status, comment: r.comment }; }) };
        case "taudio": tauth(); var rr = db.recs.filter(function (r) { return r.id === b.id; })[0]; return { ok: true, mime: rr.mime, b64: rr.b64 };
        case "trev": tauth(); db.recs.forEach(function (r) { if (r.row === Number(b.row)) { r.status = b.status; r.comment = b.comment; } }); save(); return { ok: true };
        case "treset": tauth(); if (!st) return { ok: false, err: "nocode" }; st.pw = null; save(); return { ok: true };
        case "tadd": tauth(); var c = String(b.klass).toUpperCase() + "-" + (1000 + Math.floor(Math.random() * 9000)); db.stu[c] = { name: b.name, klass: String(b.klass).toUpperCase(), pw: null }; save(); return { ok: true, code: c };
      }
      return { ok: false, err: "noaction" };
    } catch (e) { return { ok: false, err: String(e) }; }
  }

  function api(action, body) {
    var b = Object.assign({ action: action }, body || {});
    if (!window.XUE || !XUE.api) return new Promise(function (res) { setTimeout(function () { res(mock(b)); }, 150); });
    return fetch(XUE.api, { method: "POST", body: JSON.stringify(b) })
      .then(function (r) { return r.json(); })
      .catch(function () { return { ok: false, err: "net" }; });
  }

  var ERR = { nocode: "没有这个代码，请检查一下（字母、横线、数字）。", badpw: "密码不对。忘了密码，请找老师重设。", short: "密码至少 4 位。",
    nopw: "还没设密码，请重新登录。", net: "连不上网络，请稍后再试。", tbadpw: "老师密码不对。", tnopw: "还没设老师密码。" };
  function errText(e) { return ERR[e] || ("出错了：" + e); }

  /* 登录状态：代码＋密码存在本机（勾“记住我”才长期保存） */
  function me() { return store.get("me", null) || (function () { try { return JSON.parse(sessionStorage.getItem("xue_me")); } catch (e) { return null; } })(); }
  function setMe(m, remember) { if (remember) store.set("me", m); else { store.del("me"); try { sessionStorage.setItem("xue_me", JSON.stringify(m)); } catch (e) {} } }
  function logout() { store.del("me"); try { sessionStorage.removeItem("xue_me"); } catch (e) {} location.href = "index.html"; }

  function toast(s) { var t = $(".toast") || document.body.appendChild(Object.assign(document.createElement("div"), { className: "toast" })); t.textContent = s; t.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(function () { t.hidden = true; }, 2400); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  /* 给原文里的重点字词加拼音（词与词不重叠） */
  function ruby(t, map) {
    var keys = Object.keys(map || {}).sort(function (a, b) { return b.length - a.length; }), parts = [String(t)];
    keys.forEach(function (k) {
      var np = [];
      parts.forEach(function (p) { if (typeof p !== "string") { np.push(p); return; } var s = p.split(k); s.forEach(function (x, i) { if (i) np.push({ k: k }); np.push(x); }); });
      parts = np;
    });
    return parts.map(function (p) { return typeof p === "string" ? esc(p) : "<ruby>" + esc(p.k) + "<rt>" + esc(map[p.k]) + "</rt></ruby>"; }).join("");
  }
  function blobToB64(blob) { return new Promise(function (res) { var r = new FileReader(); r.onload = function () { res(String(r.result).split(",")[1]); }; r.readAsDataURL(blob); }); }

  window.X = { $: $, store: store, api: api, errText: errText, me: me, setMe: setMe, logout: logout, toast: toast, esc: esc, ruby: ruby, blobToB64: blobToB64,
    trial: function () { return !window.XUE || !XUE.api; } };
})();
