// ゼロワンOS 画面（1）土台・ログイン・今日
(function () {
  'use strict';
  var store = window.ZO_STORE, CAT = window.ZO_CATALOG, CARDS = window.ZO_CARDS || {}, cfg = window.ZO_CONFIG || {};
  var ZO = window.ZO = { S: null, route: '', data: {}, loading: {}, ui: {}, views: {}, acts: {}, forms: {} };
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var MSG = {
    ZO_LOGIN: 'IDかパスワードがちがいます。', ZO_LOCKED: 'まちがいが続いたので、10分のあいだ入れません。', ZO_INVITE: '招待コードが見つかりません。',
    ZO_WEAK: 'パスワードは10文字以上にしてください。', ZO_LOGINID: 'IDは、半角の英数字で3〜32文字にしてください。', ZO_TAKEN: 'その名前は、すでに使われています。',
    ZO_FORBIDDEN: 'この操作はできません。', ZO_INPUT: '入力を確かめてください。', ZO_NOTEAM: 'チームに入っていないので、保存できません。',
    ZO_LASTADMIN: '管理者が1人だけなので、変えられません。', ZO_NET: 'つながりませんでした。少し待って、もう一度ためしてください。', ZO_AUTH: 'もう一度ログインしてください。'
  };

  // ---------- 日付 ----------
  var WD = ['日', '月', '火', '水', '木', '金', '土'];
  var pd = function (d) { return new Date(d + 'T00:00:00Z'); };
  var addDays = function (d, n) { var t = pd(d); t.setUTCDate(t.getUTCDate() + n); return t.toISOString().slice(0, 10); };
  var diff = function (a, b) { return Math.round((pd(a) - pd(b)) / 864e5); };
  var monday = function (d) { return addDays(d, -((pd(d).getUTCDay() + 6) % 7)); };
  var fd = function (d, short) { if (!d) return '未定'; var t = pd(d), s = (t.getUTCMonth() + 1) + '月' + t.getUTCDate() + '日'; return short ? s : s + '（' + WD[t.getUTCDay()] + '）'; };
  var p2 = function (n) { return (n < 10 ? '0' : '') + n; };
  var fdt = function (iso) { if (!iso) return ''; var t = new Date(iso); return (t.getMonth() + 1) + '/' + t.getDate() + ' ' + p2(t.getHours()) + ':' + p2(t.getMinutes()); };

  // ---------- カード ----------
  var INFO = {};
  CAT.domains.forEach(function (d) {
    d.cards.forEach(function (c, i) { INFO[c.id] = { id: c.id, name: c.name, desc: c.desc, dom: d.id, domName: d.name, sub: d.subs[Math.floor(i / 6)] }; });
  });
  var lv = function (id) { var n = +id.slice(-1); return n <= 2 ? 'Lv1' : n <= 4 ? 'Lv2' : n === 5 ? 'Lv3' : '上級'; };
  var info = function (id) { return INFO[id] || { id: id, name: id, desc: '', dom: '', domName: '', sub: '' }; };
  var body = function (id) { return CARDS[id] || (ZO.S && ZO.S.project && ZO.S.project.cards && ZO.S.project.cards[id]) || null; };
  var isDone = function (p) { return !!(p && p.submittedAt); };
  var chip = function (p) {
    if (!p) return '';
    if (p.submittedAt) return p.review === 'retry' ? '<span class="chip warn">もう一歩</span>' : p.review === 'pass' ? '<span class="chip ok">確認ずみ</span>' : '<span class="chip blue">提出ずみ</span>';
    return p.quizPick != null ? '<span class="chip">学習中</span>' : '';
  };
  var sessions = function () { return (ZO.S && ZO.S.project && ZO.S.project.sessions) || []; };
  var nextSession = function () { var t = ZO.S.today; return sessions().filter(function (s) { return s.date && s.date >= t; })[0] || null; };
  var prevSession = function () { var t = ZO.S.today, a = sessions().filter(function (s) { return s.date && s.date < t; }); return a[a.length - 1] || null; };
  var cardRow = function (id, prog) {
    var i = info(id), p = prog[id];
    return '<a class="item" href="#card-' + esc(id) + '"><span class="cid">' + esc(id) + '</span><span class="grow"><span class="t">' + esc(i.name) + '</span></span>' +
      (chip(p) || '<span class="chip">7分</span>') + '</a>';
  };

  // ---------- 画面の出し分け ----------
  var toastT = 0;
  function toast(m) { var t = $('toast'); t.textContent = m; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(function () { t.hidden = true; }, 2800); }
  function fail(e) {
    var c = (e && e.code) || 'ZO_NET';
    if (!e || !e.code) { try { console.error(e); } catch (x) {} }
    if (c === 'ZO_AUTH') { ZO.S = null; ZO.data = {}; render(); }
    toast(MSG[c] || MSG.ZO_NET);
  }
  function need(key, loader) {
    if (ZO.data[key] !== undefined) return ZO.data[key];
    if (!ZO.loading[key]) {
      ZO.loading[key] = true;
      loader().then(function (d) { ZO.data[key] = d; delete ZO.loading[key]; render(); },
        function (e) { delete ZO.loading[key]; ZO.data[key] = null; fail(e); if (ZO.S) render(); });
    }
    return undefined;
  }
  var loadingHtml = function (d) { return d === null ? '<div class="note red">読みこめませんでした。<button class="btn sm ghost" data-act="reload">もう一度</button></div>' : '<p class="muted">読みこみ中…</p>'; };
  function home() { var r = ZO.S.user.role; return r === 'client' ? 'client' : (r === 'admin' || r === 'staff') ? 'admin' : 'today'; }
  function go(r) {
    if (r === ZO.route) { render(); return; }
    ZO.route = r; ZO.data = {}; ZO.ui = {};
    try { if (location.hash.slice(1) !== r) location.hash = r; } catch (e) {}
    render(); window.scrollTo(0, 0); maybeSync();
  }
  function navItems() {
    var r = ZO.S.user.role, st = [['today', '今日'], ['project', '案件'], ['daizen', '大全'], ['me', '自分']];
    if (r === 'client') return [['client', '進み具合'], ['project', '案件'], ['daizen', '大全'], ['me', '自分']];
    if (r === 'admin') return [['admin', '運営'], ['admin-queue', '見直し'], ['admin-roster', '名簿'], ['admin-config', '設定']].concat(st);
    if (r === 'staff') return [['admin', '運営'], ['admin-queue', '見直し'], ['admin-roster', '名簿']].concat(st);
    return st;
  }
  function shell(on) {
    var top = $('top'), tabs = $('tabs');
    if (!on) { top.innerHTML = ''; tabs.innerHTML = ''; return; }
    var r = ZO.route, name = r.split('-')[0];
    var cur = r.indexOf('admin') === 0 ? r : name === 'person' ? 'admin' : name === 'session' ? 'project' : (name === 'card' || name === 'recall') ? (ZO.ui.from || 'daizen') : name;
    var links = navItems().map(function (n) { return '<a href="#' + n[0] + '"' + (n[0] === cur ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }).join('');
    var pj = ZO.S.project;
    top.innerHTML = '<div class="top-in"><a class="brand" href="#' + home() + '">ゼロワンOS' + (pj ? '<small>' + esc(pj.name) + '</small>' : '') + '</a>' +
      '<nav class="topnav" aria-label="画面の切りかえ">' + links + '</nav><a class="who" href="#me">' + esc(ZO.S.user.name) + '</a></div>';
    tabs.innerHTML = links;
  }
  function render() {
    var S = ZO.S, v = $('view'), app = $('app');
    if (!S) { shell(false); app.className = ''; v.innerHTML = ZO.views.login(); return; }
    var r = ZO.route || home(), name = r.split('-')[0], arg = r.slice(name.length + 1), role = S.user.role;
    var staff = role === 'admin' || role === 'staff';
    if (!ZO.views[name] || (name === 'admin' && !staff) || (name === 'person' && !staff) || (name === 'client' && role === 'student') || (name === 'today' && role === 'client')) {
      ZO.route = r = home(); name = r; arg = '';
    }
    shell(true);
    app.className = (name === 'admin' || name === 'person' || name === 'client') ? 'wide' : '';
    var html;
    try { html = ZO.views[name](arg); } catch (e) { try { console.error(e); } catch (x) {} html = '<div class="note red">表示できませんでした。</div>'; }
    v.innerHTML = html;
  }
  var lastSync = 0;
  function setState(st) { ZO.S = st; ZO.data = {}; lastSync = Date.now(); }
  function refresh() { return store.state().then(function (st) { ZO.S = st; lastSync = Date.now(); render(); }, fail); }
  // 運営のコメントや仲間の進みを取りこむ：1分以上たっていたら、画面を切りかえたときに読み直す（入力の途中では読み直さない）
  function maybeSync() {
    if (store.mode === 'demo' || !ZO.S || Date.now() - lastSync < 60000) return;
    var name = (ZO.route || '').split('-')[0];
    if (name === 'card' || name === 'recall' || name === 'session' || name === 'admin') return;
    lastSync = Date.now();
    store.state().then(function (st) { if (ZO.S) { ZO.S = st; render(); } }, function (e) { if (e && e.code === 'ZO_AUTH') fail(e); });
  }

  // ---------- ログイン ----------
  ZO.views.login = function () {
    var h = '<div class="login"><div><div class="mark">ゼロワンOS</div><p class="muted">仕事の型を、7分のカードで身につける。</p></div>';
    if (store.mode === 'demo') {
      return h + '<div class="note">見本データで、3つの立場から見られます。入力しても、保存はされません。</div>' +
        '<div class="stack"><button class="btn full" data-act="demo" data-role="student">学生として見る</button>' +
        '<button class="btn full ghost" data-act="demo" data-role="admin">運営として見る</button>' +
        '<button class="btn full ghost" data-act="demo" data-role="client">クライアントとして見る</button></div></div>';
    }
    if (!cfg.url || !(cfg.anonKey || cfg.relay)) {
      return h + '<div class="note warn">まだ接続先が入っていません。config.js に、Supabase の URL と anon（公開用）キーを入れてください。</div></div>';
    }
    var tab = ZO.ui.loginTab || 'in';
    h += '<div class="swap"><button data-act="loginTab" data-tab="in" aria-pressed="' + (tab === 'in') + '">ログイン</button>' +
      '<button data-act="loginTab" data-tab="join" aria-pressed="' + (tab === 'join') + '">はじめての方</button></div>';
    if (tab === 'in') {
      h += '<form class="stack" data-form="login"><label class="f">ID<input type="text" id="li-id" name="id" autocomplete="username" autocapitalize="none" required></label>' +
        '<label class="f">パスワード<input type="password" id="li-pw" name="pw" autocomplete="current-password" required></label>' +
        '<button class="btn full">ログイン</button></form>';
    } else {
      h += '<form class="stack" data-form="join"><label class="f">招待コード<input type="text" id="jo-code" name="code" placeholder="例：ABCDE-FGHJK" autocapitalize="characters" autocomplete="off" required></label>' +
        '<label class="f">ID（半角の英数字。自分で決める）<input type="text" id="jo-id" name="id" autocomplete="username" autocapitalize="none"></label>' +
        '<label class="f">パスワード（10文字以上）<input type="password" id="jo-pw" name="pw" autocomplete="new-password" minlength="10" required></label>' +
        '<label class="f">パスワード（もう一度）<input type="password" id="jo-pw2" name="pw2" autocomplete="new-password" minlength="10" required></label>' +
        '<button class="btn full">登録する</button>' +
        '<p class="small muted">パスワードを忘れたときは、運営に再設定コードを出してもらい、この画面で登録し直す。そのとき、IDは前のままになる。</p></form>';
    }
    return h + '</div>';
  };
  ZO.acts.loginTab = function (el) { ZO.ui.loginTab = el.getAttribute('data-tab'); render(); };
  ZO.acts.demo = function (el) { store.demoLogin(el.getAttribute('data-role')).then(function (st) { setState(st); go(home()); }, fail); };
  ZO.forms.login = function (f) { store.login(f.id.value, f.pw.value).then(function (st) { setState(st); go(home()); }, fail); };
  ZO.forms.join = function (f) {
    if (f.pw.value !== f.pw2.value) { toast('2つのパスワードがちがいます。'); return; }
    store.join(f.code.value, f.id.value, f.pw.value).then(function (st) { setState(st); go(home()); toast('登録しました。'); }, fail);
  };
  ZO.acts.logout = function () { Promise.resolve(store.logout()).then(function () { ZO.S = null; ZO.data = {}; ZO.route = ''; try { location.hash = ''; } catch (e) {} render(); }); };
  ZO.acts.reload = function () { ZO.data = {}; render(); };

  // ---------- 今日 ----------
  function weekHtml(days, today) {
    var m = monday(today), h = '<div class="week">';
    for (var i = 0; i < 7; i++) {
      var d = addDays(m, i);
      h += '<span' + (d === today ? ' class="now"' : '') + '><i' + (days.indexOf(d) >= 0 ? ' class="on"' : '') + '></i>' + WD[(i + 1) % 7] + '</span>';
    }
    return h + '</div>';
  }
  function hwHtml(s) {
    var S = ZO.S, h = '';
    (s.hw || []).forEach(function (w) {
      var team = w.who === 't', c = (team ? S.teamChecks : S.checks)[w.id] || {};
      var dis = (team && !S.team) || S.user.role === 'client';
      h += '<label class="check"><input type="checkbox" id="hw-' + esc(w.id) + '" data-act="check" data-item="' + esc(w.id) + '" data-scope="' + (team ? 't' : 'u') + '"' + (c.done ? ' checked' : '') + (dis ? ' disabled' : '') + '>' +
        '<span class="grow">' + esc(w.t) + ' <span class="chip">' + (team ? 'チーム' : '自分') + '</span>' +
        (team && c.done && c.by ? ' <span class="small muted">' + esc(c.by) + '</span>' : '') + '</span></label>';
      if (w.note && !team) {
        h += '<form class="stack" data-form="hwnote" data-item="' + esc(w.id) + '"><textarea id="hwn-' + esc(w.id) + '" name="note" placeholder="ここに書く">' + esc(c.note || '') + '</textarea>' +
          '<div><button class="btn sm ghost"' + (dis ? ' disabled' : '') + '>書いたものを保存</button></div></form>';
      }
    });
    return h;
  }
  ZO.views.today = function () {
    var S = ZO.S, pj = S.project, prog = S.progress, t = S.today;
    var h = '<div class="hello"><h1>' + esc(S.user.name) + 'さん</h1><span class="muted small">' + fd(t) + '</span></div>';
    if (S.settings && typeof S.settings.notice === 'string' && S.settings.notice) h += '<div class="note">' + esc(S.settings.notice) + '</div>';
    if (!pj) return h + '<div class="note">まだ案件が入っていません。運営の準備を待ってください。カードは「大全」から学べます。</div>';
    var nx = nextSession(), pv = prevSession();
    if (nx) {
      var left = diff(nx.date, t);
      h += '<a class="next" href="#session-' + esc(nx.key) + '" style="text-decoration:none"><span class="eyebrow">次の回</span><h2>' + esc(nx.label + ' ' + nx.title) + '</h2>' +
        '<span>' + fd(nx.date) + ' ' + esc(nx.time || pj.time || '') + '</span><span class="left">' + (left === 0 ? '今日' : 'あと' + left + '日') + '</span></a>';
    }
    // 思い出す一問
    var due = Object.keys(prog).filter(function (id) { return prog[id].recallDue && prog[id].recallDue <= t && body(id); });
    if (due.length) {
      h += '<section class="card"><h2>思い出す一問</h2><p class="small muted">習得から3日たったカードです。見ないで思い出すと、身につきます。</p><div class="list">' +
        due.map(function (id) { return '<a class="item" href="#recall-' + esc(id) + '"><span class="cid">' + esc(id) + '</span><span class="grow t">' + esc(info(id).name) + '</span><span class="chip red">1分</span></a>'; }).join('') + '</div></section>';
    }
    // 開始セット
    var st = (pj.starter || []), stDone = st.filter(function (id) { return isDone(prog[id]); }).length;
    if (st.length && stDone < st.length) {
      h += '<section class="card"><div class="row"><h2 class="grow">開始セット</h2><span class="small muted num">' + stDone + ' / ' + st.length + '</span></div>' +
        '<p class="small muted">AIを使う前に、全員が終える4枚。' + (pj.starterDue ? fd(pj.starterDue) + 'まで。' : '') + '</p><div class="list">' + st.map(function (id) { return cardRow(id, prog); }).join('') + '</div></section>';
    }
    // 事前のカード
    if (nx && nx.pre && nx.pre.length) {
      var n = nx.pre.filter(function (id) { return isDone(prog[id]); }).length, late = nx.preDue && nx.preDue < t && n < nx.pre.length;
      h += '<section class="card"><div class="row"><h2 class="grow">事前のカード</h2><span class="small muted num">' + n + ' / ' + nx.pre.length + '</span></div>' +
        '<p class="small ' + (late ? '' : 'muted') + '">' + esc(nx.label) + (nx.preDue && nx.preDue > nx.date ? 'で使う型を、カードで学ぶ（回のあとの復習でもよい）。' : 'で使う型を、先に1人で学ぶ。') + (nx.preDue ? fd(nx.preDue) + 'まで。' : '') + (late ? '<span class="chip red">期限をすぎています</span>' : '') + '</p>' +
        '<div class="list">' + nx.pre.map(function (id) { return cardRow(id, prog); }).join('') + '</div></section>';
    }
    // 終わった回の、まだ終えていないカード
    var back = [];
    sessions().forEach(function (s) { if (s.date && s.date < t) s.pre.forEach(function (id) { if (!isDone(prog[id])) back.push(id); }); });
    if (back.length) {
      h += '<section class="card"><div class="row"><h2 class="grow">まだ終えていないカード</h2><span class="small muted num">' + back.length + '枚</span></div>' +
        '<p class="small muted">終わった回の事前カード。今からでも学べる。</p><div class="list">' + back.slice(0, 6).map(function (id) { return cardRow(id, prog); }).join('') + '</div></section>';
    }
    // 宿題
    if (pv && pv.hw && pv.hw.length) {
      h += '<section class="card"><div class="row"><h2 class="grow">' + esc(pv.label) + 'の宿題</h2><a class="small" href="#session-' + esc(pv.key) + '">この回を見る</a></div>' + hwHtml(pv) + '</section>';
    }
    // 週3回の記録
    var wk = monday(t), days = S.activity.filter(function (d) { return d >= wk; });
    h += '<section class="card"><div class="row"><h2 class="grow">今週の学習</h2><span class="small muted"><span class="num">' + days.length + '</span>日 ／ めやす3日</span></div>' + weekHtml(S.activity, t) + '</section>';
    // 班の今週
    if (S.team && S.mates.length) {
      var pre = (nx && nx.pre) || [];
      h += '<section class="card"><h2>' + esc(S.team.name) + 'の今週</h2><ul class="list">' + S.mates.map(function (m) {
        var dn = pre.filter(function (id) { return m.done.indexOf(id) >= 0; }).length, dots = '';
        for (var i = 0; i < 3; i++) dots += '<i' + (i < m.days.length ? ' class="on"' : '') + '></i>';
        return '<li><span class="grow">' + esc(m.name) + (m.id === S.user.id ? ' <span class="small muted">（自分）</span>' : '') + '</span>' +
          '<span class="dots" title="今週の学習日">' + dots + '</span><span class="small muted num" style="min-width:74px;text-align:right">' + (pre.length ? '事前 ' + dn + '/' + pre.length : '学習 ' + m.days.length + '日') + '</span></li>';
      }).join('') + '</ul></section>';
    }
    return h;
  };
  ZO.acts.check = function (el) {
    var item = el.getAttribute('data-item'), scope = el.getAttribute('data-scope'), on = el.checked;
    store.setCheck(item, scope, on, null).then(function (r) { (scope === 't' ? ZO.S.teamChecks : ZO.S.checks)[item] = r.check; }, function (e) { el.checked = !on; fail(e); });
  };
  ZO.forms.hwnote = function (f) {
    var item = f.getAttribute('data-item'), cur = ZO.S.checks[item] || {};
    store.setCheck(item, 'u', cur.done || f.note.value.trim().length > 0, f.note.value).then(function (r) { ZO.S.checks[item] = r.check; toast('保存しました。'); render(); }, fail);
  };

  // ---------- 操作の受け口 ----------
  document.addEventListener('click', function (ev) {
    var ln = ev.target.closest('a[href^="#"]');
    if (ln && !ln.hasAttribute('data-act') && !ev.metaKey && !ev.ctrlKey && !ev.shiftKey) { ev.preventDefault(); go(ln.getAttribute('href').slice(1)); return; }
    var el = ev.target.closest('[data-act]');
    if (!el || el.tagName === 'INPUT' || el.tagName === 'SELECT' || el.tagName === 'TEXTAREA') return;
    var f = ZO.acts[el.getAttribute('data-act')];
    if (f) { if (el.tagName === 'A' || el.tagName === 'BUTTON') ev.preventDefault(); f(el, ev); }
  });
  document.addEventListener('change', function (ev) {
    var el = ev.target.closest('[data-act]');
    if (el && (el.tagName === 'INPUT' || el.tagName === 'SELECT')) { var f = ZO.acts[el.getAttribute('data-act')]; if (f) f(el, ev); }
  });
  document.addEventListener('input', function (ev) {
    var el = ev.target.closest('[data-input]');
    if (el) { var f = ZO.acts[el.getAttribute('data-input')]; if (f) f(el, ev); }
  });
  document.addEventListener('submit', function (ev) {
    var f = ev.target.closest('form[data-form]');
    if (!f) return;
    ev.preventDefault();
    var fn = ZO.forms[f.getAttribute('data-form')]; if (fn) fn(f, ev);
  });
  // 図の上の説明（さわる・フォーカスする）
  function tipShow(el) {
    var t = $('tip'); t.textContent = el.getAttribute('data-tip'); t.hidden = false;
    var r = el.getBoundingClientRect(), w = t.offsetWidth, hh = t.offsetHeight;
    var x = Math.min(Math.max(8, r.left + r.width / 2 - w / 2), window.innerWidth - w - 8), y = r.top - hh - 6;
    if (y < 8) y = r.bottom + 6;
    t.style.left = x + 'px'; t.style.top = y + 'px';
  }
  ['pointerover', 'focusin'].forEach(function (n) { document.addEventListener(n, function (ev) { var el = ev.target.closest && ev.target.closest('[data-tip]'); if (el) tipShow(el); }); });
  ['pointerout', 'focusout', 'scroll'].forEach(function (n) { document.addEventListener(n, function () { $('tip').hidden = true; }, true); });
  window.addEventListener('hashchange', function () { var r = location.hash.slice(1); if (r !== ZO.route) { ZO.route = r; ZO.data = {}; ZO.ui = {}; render(); window.scrollTo(0, 0); maybeSync(); } });
  document.addEventListener('visibilitychange', function () { if (!document.hidden) maybeSync(); });

  ZO.h = { esc: esc, fd: fd, fdt: fdt, addDays: addDays, diff: diff, monday: monday, WD: WD, info: info, INFO: INFO, lv: lv, body: body, isDone: isDone, chip: chip,
    sessions: sessions, nextSession: nextSession, prevSession: prevSession, cardRow: cardRow, hwHtml: hwHtml, weekHtml: weekHtml,
    need: need, loadingHtml: loadingHtml, toast: toast, fail: fail, go: go, render: render, refresh: refresh, home: home, store: store, CAT: CAT };

  ZO.boot = function () {
    ZO.route = location.hash.slice(1);
    if (store.mode === 'demo') {
      var b = $('demobar'); b.hidden = false;
      b.textContent = '見本データです。日付は ' + fd(window.ZO_DEMO_DB.today) + '（第3回のあと）の想定です。人の名前も記録も作りものです。';
      render(); return;
    }
    if (cfg.url && (cfg.anonKey || cfg.relay) && store.hasSession()) {
      store.state().then(function (st) { setState(st); render(); }, function () { ZO.S = null; render(); });
    } else render();
  };
})();
