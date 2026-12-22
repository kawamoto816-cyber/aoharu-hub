// ゼロワンOS 画面（1）土台・ログイン・今日
(function () {
  'use strict';
  var store = window.ZO_STORE, CAT = window.ZO_CATALOG, CARDS = window.ZO_CARDS || {}, cfg = window.ZO_CONFIG || {};
  // ui は画面を切りかえるたびに空にする。keep は、切りかえても残す（書きかけ、選んだ領域、スクロールの位置）
  var ZO = window.ZO = { S: null, route: '', data: {}, loading: {}, ui: {}, keep: { f: {}, sy: {}, back: {} }, views: {}, acts: {}, forms: {}, parts: {} };
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var MSG = {
    ZO_LOGIN: 'IDかパスワードがちがいます。', ZO_LOCKED: 'まちがいが続いたので、10分のあいだ入れません。',
    ZO_INVITE: '招待コードが見つかりません。10文字を、もう一度確かめてください。一度使ったコードは、もう使えません。',
    ZO_WEAK: 'パスワードは10文字以上にしてください。', ZO_LOGINID: 'IDは、半角の英数字で3〜32文字にしてください。', ZO_TAKEN: 'その名前は、すでに使われています。',
    ZO_FORBIDDEN: 'この操作はできません。', ZO_INPUT: '入力を確かめてください。', ZO_NOTEAM: 'チームに入っていないので、保存できません。',
    ZO_LASTADMIN: '管理者が1人だけなので、変えられません。', ZO_NET: 'つながりませんでした。少し待って、もう一度ためしてください。', ZO_AUTH: 'もう一度ログインしてください。',
    ZO_AIOFF: 'AIの見立ては、今は切ってあります。運営の見直しを待ってください。', ZO_AICAP: 'AIの見立ては、用意した分を使い切りました。運営の見直しを待ってください。',
    ZO_AIUSER: 'AIの見立ては、1日15回、同じカードは6回までです。運営の見直しを待ってください。', ZO_AIBUSY: 'AIが見ているところです。少し待って、画面を開き直してください。',
    ZO_AIDONE: 'AIの見立ては、もう出ています。画面を開き直してください。', ZO_AINET: 'AIの見立てを出せませんでした。少し待って、もう一度押してください。',
    ZO_LIMIT: '数が多すぎます。終わったものを消してから、もう一度ためしてください。'
  };
  // 端末に小さく覚えておく（使えない環境では、開いているあいだだけ覚える）
  var mem = {};
  var ls = {
    get: function (k) { var v = null; try { v = window.localStorage.getItem(k); } catch (e) {} return v == null ? (k in mem ? mem[k] : null) : v; },
    set: function (k, v) { mem[k] = v; try { window.localStorage.setItem(k, v); } catch (e) {} },
    del: function (k) { delete mem[k]; try { window.localStorage.removeItem(k); } catch (e) {} }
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
  // 期限の言い方：「今日まで」「あと3日」「2日すぎ」
  var dueWord = function (d, today) { var n = diff(d, today); return n === 0 ? '今日まで' : n > 0 ? (n === 1 ? '明日まで' : fd(d, true) + 'まで') : (-n) + '日すぎ'; };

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
  // 今やる1枚：直す → 思い出す → 開始セット → 次の回の事前 → 終わった回の残り、の順
  function nextCard() {
    var S = ZO.S, prog = S.progress, t = S.today, pj = S.project, first = function (ids) { return (ids || []).filter(function (id) { return body(id) && !isDone(prog[id]); })[0]; };
    var keys = Object.keys(prog);
    var retry = keys.filter(function (id) { return prog[id].review === 'retry' && prog[id].submittedAt && body(id); })[0];
    if (retry) return { id: retry, kind: 'retry', min: '5分', why: '運営から「もう一歩」が返っている。コメントを読んで、書き直して出す。' };
    var due = keys.filter(function (id) { return prog[id].recallDue && prog[id].recallDue <= t && body(id); })[0];
    if (due) return { id: due, kind: 'recall', min: '1分', why: '前に学んだカードの復習。何も見ないで答える。' };
    if (!pj) return null;
    var id = first(pj.starter);
    if (id) return { id: id, kind: 'card', min: '7分', why: '開始セット（AIを使う前に、全員が終える4枚）' + (pj.starterDue ? '。' + dueWord(pj.starterDue, t) : '') };
    var nx = nextSession();
    id = nx && first(nx.pre);
    if (id) return { id: id, kind: 'card', min: '7分', why: nx.label + 'で使う型' + (nx.preDue ? '。' + dueWord(nx.preDue, t) : '') };
    var back = [];
    sessions().forEach(function (s) { if (s.date && s.date < t) back = back.concat(s.pre); });
    id = first(back);
    if (id) return { id: id, kind: 'card', min: '7分', why: '終わった回の事前カード。今からでも学べる。' };
    return null;
  }

  // ---------- 役割と、画面の切りかえ（運営の画面／学生の画面） ----------
  var isOps = function () { var r = ZO.S && ZO.S.user.role; return r === 'admin' || r === 'staff'; };
  var review = function () { return !!(ZO.S && isOps() && ZO.S.settings && ZO.S.settings.staff_review === true); };
  function mode() {
    if (!ZO.S) return 'learn';
    var r = ZO.S.user.role;
    if (r === 'client') return 'client';
    if (!isOps()) return 'learn';
    if (!ZO.keep.mode) ZO.keep.mode = ls.get('zo_view:' + ZO.S.user.id) || ((r === 'staff' && review()) ? 'learn' : 'ops');
    return ZO.keep.mode;
  }
  function setMode(m) { ZO.keep.mode = m; ls.set('zo_view:' + ZO.S.user.id, m); }
  var OPS = { admin: 1, person: 1, client: 1 }, LEARN = { today: 1, team: 1, project: 1, session: 1, daizen: 1, card: 1, recall: 1 };
  var DEPTH = { session: 1, person: 1, help: 1, card: 2, recall: 2 };
  var depth = function (r) { return DEPTH[(r || '').split('-')[0]] || 0; };
  var TOPNAME = { today: '今日', team: 'チーム', project: '案件', daizen: '大全', me: '自分', admin: '運営', client: '進み具合' };

  // ---------- 画面の出し分け ----------
  var toastT = 0;
  function toast(m) { var t = $('toast'); t.textContent = m; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(function () { t.hidden = true; }, 3200); }
  function fail(e) {
    var c = (e && e.code) || 'ZO_NET';
    if (!e || !e.code) { try { console.error(e); } catch (x) {} }
    if (c === 'ZO_AUTH') { ZO.S = null; ZO.data = {}; ZO.keep.mode = null; render(); }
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
  function home() { var m = mode(); return m === 'client' ? 'client' : m === 'ops' ? 'admin' : 'today'; }
  // 画面を切りかえる。深い画面（カードなど）から浅い画面にもどるときは、前に見ていた位置にもどす
  function enter(r, pushHash) {
    var prev = ZO.route;
    if (prev) ZO.keep.sy[prev] = window.scrollY || 0;
    if (depth(r) > depth(prev) && prev) ZO.keep.back[r] = prev;
    ZO.route = r; ZO.data = {}; ZO.ui = {};
    if (pushHash) { try { if (location.hash.slice(1) !== r) location.hash = r; } catch (e) {} }
    render();
    window.scrollTo(0, depth(r) < depth(prev) ? (ZO.keep.sy[r] || 0) : 0);
    maybeSync();
  }
  function go(r) { if (r === ZO.route) { render(); return; } enter(r, true); }
  // もどる先（カードや回を、どの画面から開いたか）
  function backLink(dflt) {
    var b = ZO.keep.back[ZO.route] || dflt, n = b.split('-')[0], label = TOPNAME[n];
    if (n === 'session') { var s = sessions().filter(function (x) { return x.key === b.slice(8); })[0]; label = s ? s.label : '回'; }
    if (n === 'card') label = info(b.slice(5)).name;
    return '<a class="back" href="#' + esc(b) + '">← ' + esc(label || 'もどる') + '</a>';
  }
  function navItems() {
    var r = ZO.S.user.role, st = [['today', '今日'], ['team', 'チーム'], ['project', '案件'], ['daizen', '大全'], ['me', '自分']];
    if (r === 'client') return [['client', '進み具合'], ['project', '案件'], ['daizen', '大全'], ['me', '自分']];
    if (!isOps()) return st;
    if (mode() === 'ops') {
      var a = [['admin', '運営'], ['admin-queue', '見直し'], ['admin-roster', '名簿']];
      if (r === 'admin') a.push(['admin-config', '設定']);
      return a.concat([['today', '学生の画面']]);
    }
    return st.concat([['admin', '運営へ']]);
  }
  // 下のタブのアイコン（線の絵。外から読みこまず、ここに持つ）
  var ICON = {
    today: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M8 3v4M16 3v4M4 10h16"/>',
    team: '<circle cx="9" cy="9" r="3"/><path d="M3.5 19c.6-3 2.8-4.5 5.5-4.5s4.9 1.5 5.5 4.5"/><circle cx="17" cy="8" r="2.3"/><path d="M16.5 13.5c2.2.2 3.6 1.6 4 4"/>',
    project: '<rect x="3.5" y="7.5" width="17" height="12" rx="2"/><path d="M9 7.5V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5v2M3.5 13h17"/>',
    daizen: '<path d="M12 3l7.8 4.5v9L12 21l-7.8-4.5v-9z"/><path d="M12 12v9M12 12l7.8-4.5M12 12L4.2 7.5"/>',
    me: '<circle cx="12" cy="8.5" r="3.5"/><path d="M5 20c.8-3.6 3.5-5.5 7-5.5s6.2 1.9 7 5.5"/>',
    client: '<path d="M4 20h16M7 20v-6M12 20V6M17 20v-9"/>',
    admin: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
    'admin-queue': '<circle cx="12" cy="12" r="8.5"/><path d="M8 12.5l3 3 5-6"/>',
    'admin-roster': '<path d="M9 7h11M9 12h11M9 17h11"/><circle cx="5" cy="7" r="1"/><circle cx="5" cy="12" r="1"/><circle cx="5" cy="17" r="1"/>',
    'admin-config': '<path d="M4 8h9M17 8h3M4 16h3M11 16h9"/><circle cx="15" cy="8" r="2"/><circle cx="9" cy="16" r="2"/>',
    swap: '<path d="M4 9h14l-3.5-3.5M20 15H6l3.5 3.5"/>'
  };
  // 「学生の画面」「運営へ」は、行き先ではなく切りかえなので、矢印の絵にする
  function icon(n) {
    var k = (n[1] === '学生の画面' || n[1] === '運営へ') ? 'swap' : n[0];
    return ICON[k] ? '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + ICON[k] + '</svg>' : '';
  }
  function shell(on) {
    var top = $('top'), tabs = $('tabs'), fab = $('fab');
    if (!on) { top.innerHTML = ''; tabs.innerHTML = ''; fab.innerHTML = ''; return; }
    var r = ZO.route, name = r.split('-')[0];
    var from = (ZO.keep.back[r] || '').split('-')[0], f2 = from === 'session' ? 'project' : from;
    var cur = r === 'admin-voice' ? 'admin' : r.indexOf('admin') === 0 ? r : name === 'person' ? 'admin' : name === 'session' ? (f2 === 'team' || f2 === 'today' ? f2 : 'project') :
      (name === 'card' || name === 'recall') ? (TOPNAME[f2] ? f2 : 'daizen') : name === 'help' ? 'me' : name;
    var link = function (ic) { return function (n) { return '<a href="#' + n[0] + '"' + (n[0] === cur ? ' aria-current="page"' : '') + '>' + (ic ? icon(n) : '') + '<span>' + n[1] + '</span></a>'; }; };
    var links = navItems().map(link(false)).join('');
    top.innerHTML = '<div class="top-in"><a class="brand" href="#' + home() + '">ゼロワンOS</a>' +
      '<nav class="topnav" aria-label="画面の切りかえ">' + links + '</nav><a class="who" href="#me">' + esc(ZO.S.user.name) + '</a></div>' +
      (review() && mode() === 'learn' ? '<div class="rvbar">点検モード：学生と同じ画面です。気づいたことは、右下の「点検メモ」から送れます。</div>' : '');
    tabs.innerHTML = navItems().map(link(true)).join('');
    fab.innerHTML = review() ? '<button class="fab" data-act="voiceOpen" data-kind="review">点検メモ</button>' : '';
  }
  function render() {
    var S = ZO.S, v = $('view'), app = $('app'), sh = $('sheet');
    if (!S) { shell(false); sh.hidden = true; sh.innerHTML = ''; app.className = ''; v.innerHTML = ZO.views.login(); return; }
    var r = ZO.route || home(), name = r.split('-')[0], arg = r.slice(name.length + 1), role = S.user.role;
    var staff = role === 'admin' || role === 'staff';
    if (!ZO.views[name] || (name === 'admin' && !staff) || (name === 'person' && !staff) || (name === 'client' && role === 'student') || ((name === 'today' || name === 'team') && role === 'client')) {
      ZO.route = r = home(); name = r; arg = '';
    }
    // 運営と進行役：開いた画面に合わせて、上のメニューを「運営」か「学生の画面」に切りかえる
    if (staff) { if (OPS[name] && mode() !== 'ops') setMode('ops'); else if (LEARN[name] && mode() !== 'learn') setMode('learn'); }
    shell(true);
    app.className = (name === 'admin' || name === 'person' || name === 'client') ? 'wide' : '';
    var html;
    try { html = ZO.views[name](arg); } catch (e) { try { console.error(e); } catch (x) {} html = '<div class="note red">表示できませんでした。</div>'; }
    v.innerHTML = html;
    var sheet = ZO.ui.sheet && ZO.parts[ZO.ui.sheet] ? ZO.parts[ZO.ui.sheet]() : '';
    sh.innerHTML = sheet; sh.hidden = !sheet;
  }
  var lastSync = 0;
  function setState(st) { ZO.S = st; ZO.data = {}; lastSync = Date.now(); }
  function refresh() { return store.state().then(function (st) { ZO.S = st; lastSync = Date.now(); render(); }, fail); }
  // 運営のコメントや仲間の書きこみを取りこむ。画面を切りかえたときに読み直す（入力の途中では、画面を書きかえない）
  function typing() { var a = document.activeElement; return !!ZO.ui.sheet || !!(a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) && a.type !== 'checkbox'); }
  function maybeSync() {
    if (store.mode === 'demo' || !ZO.S) return;
    var name = (ZO.route || '').split('-')[0];
    if (name === 'card' || name === 'recall' || name === 'admin' || name === 'person') return;
    if (Date.now() - lastSync < ((name === 'team' || name === 'today') ? 20000 : 60000)) return;
    lastSync = Date.now();
    store.state().then(function (st) { if (!ZO.S) return; ZO.S = st; if (!typing()) render(); }, function (e) { if (e && e.code === 'ZO_AUTH') fail(e); });
  }

  // ---------- 書きかけを覚えておく入力（data-input="fkeep" data-k="…"） ----------
  var fv = function (k) { return ZO.keep.f[k] || ''; };
  ZO.acts.fkeep = function (el) { ZO.keep.f[el.getAttribute('data-k')] = el.value; };
  function fclear(prefix) { Object.keys(ZO.keep.f).forEach(function (k) { if (k.indexOf(prefix) === 0) delete ZO.keep.f[k]; }); }

  // ---------- ログイン ----------
  var fmtCode = function (v) { var x = String(v || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 10); return x.length > 5 ? x.slice(0, 5) + '-' + x.slice(5) : x; };
  var codeHint = function (v) { var n = String(v || '').replace(/[^A-Za-z0-9]/g, '').length; return n === 0 ? '10文字（5文字-5文字）。数字の0と1、英字のIとOは使っていない。' : n < 10 ? 'あと' + (10 - n) + '文字。' : '10文字そろった。'; };
  ZO.views.login = function () {
    var h = '<div class="login"><div><div class="mark">ゼロワンOS</div><p class="muted">仕事の型を、7分のカードで身につける。</p></div>';
    if (store.mode === 'demo') {
      return h + '<div class="note">見本データで、4つの立場から見られます。入力しても、保存はされません。</div>' +
        '<div class="stack"><button class="btn full" data-act="demo" data-role="student">学生として見る</button>' +
        '<button class="btn full ghost" data-act="demo" data-role="staff">進行役として見る（点検モード）</button>' +
        '<button class="btn full ghost" data-act="demo" data-role="admin">運営として見る</button>' +
        '<button class="btn full ghost" data-act="demo" data-role="client">クライアントとして見る</button></div></div>';
    }
    if (!cfg.url || !(cfg.anonKey || cfg.relay)) {
      return h + '<div class="note warn">まだ接続先が入っていません。config.js に、Supabase の URL と anon（公開用）キーを入れてください。</div></div>';
    }
    var tab = ZO.keep.loginTab || 'in', show = !!ZO.keep.pwshow, pt = show ? 'text' : 'password';
    h += '<div class="swap"><button data-act="loginTab" data-tab="in" aria-pressed="' + (tab === 'in') + '">ログイン</button>' +
      '<button data-act="loginTab" data-tab="join" aria-pressed="' + (tab === 'join') + '">はじめての方</button></div>';
    var showBox = '<label class="check sm"><input type="checkbox" id="pw-show" data-act="pwshow"' + (show ? ' checked' : '') + '><span>パスワードを表示する</span></label>';
    if (tab === 'in') {
      h += '<form class="stack" data-form="login"><label class="f">ID<input type="text" id="li-id" name="id" autocomplete="username" autocapitalize="none" spellcheck="false" data-input="fkeep" data-k="li-id" value="' + esc(fv('li-id')) + '" required></label>' +
        '<label class="f">パスワード<input type="' + pt + '" id="li-pw" name="pw" autocomplete="current-password" required></label>' + showBox +
        '<button class="btn full">ログイン</button>' +
        '<p class="small muted">招待コードを受け取った方は、上の「はじめての方」から登録する。</p></form>';
    } else {
      var code = fv('jo-code');
      h += '<form class="stack" data-form="join"><p class="small muted">運営から受け取った招待コードで、自分のIDとパスワードを決める。登録は1回だけ。次からは「ログイン」で入る。</p>' +
        '<label class="f">招待コード<input type="text" id="jo-code" name="code" placeholder="ABCDE-FGHJK" autocapitalize="characters" autocomplete="off" spellcheck="false" maxlength="11" data-input="jcode" value="' + esc(code) + '" required>' +
        '<span class="hint" id="jo-hint">' + codeHint(code) + '</span></label>' +
        '<label class="f">ID（自分で決める。半角の英数字で3文字以上）<input type="text" id="jo-id" name="id" autocomplete="username" autocapitalize="none" spellcheck="false" data-input="fkeep" data-k="jo-id" value="' + esc(fv('jo-id')) + '"></label>' +
        '<label class="f">パスワード（自分で決める。10文字以上）<input type="' + pt + '" id="jo-pw" name="pw" autocomplete="new-password" minlength="10" required></label>' +
        '<label class="f">パスワード（もう一度）<input type="' + pt + '" id="jo-pw2" name="pw2" autocomplete="new-password" minlength="10" required></label>' + showBox +
        '<button class="btn full">登録する</button>' +
        '<p class="small muted">パスワードを忘れたときは、運営に再設定コードを出してもらい、この画面で登録し直す。そのとき、IDは前のままになる。</p></form>';
    }
    return h + '</div>';
  };
  ZO.acts.loginTab = function (el) { ZO.keep.loginTab = el.getAttribute('data-tab'); render(); };
  ZO.acts.jcode = function (el) { var v = fmtCode(el.value); if (v !== el.value) el.value = v; ZO.keep.f['jo-code'] = v; var h = $('jo-hint'); if (h) h.textContent = codeHint(v); };
  ZO.acts.pwshow = function (el) {
    ZO.keep.pwshow = el.checked;
    ['li-pw', 'jo-pw', 'jo-pw2', 'pw-old', 'pw-new', 'pw-new2'].forEach(function (id) { var x = $(id); if (x) x.type = el.checked ? 'text' : 'password'; });
  };
  function signedIn(st, msg) { setState(st); ZO.keep.mode = null; fclear('li-'); fclear('jo-'); ZO.route = ''; go(home()); if (msg) toast(msg); }
  ZO.acts.demo = function (el) { store.demoLogin(el.getAttribute('data-role')).then(function (st) { signedIn(st); }, fail); };
  ZO.forms.login = function (f) { store.login(f.id.value, f.pw.value).then(function (st) { signedIn(st); }, fail); };
  ZO.forms.join = function (f) {
    if (f.code.value.replace(/[^A-Za-z0-9]/g, '').length !== 10) { toast('招待コードは10文字です。今は' + f.code.value.replace(/[^A-Za-z0-9]/g, '').length + '文字です。'); return; }
    if (f.pw.value !== f.pw2.value) { toast('2つのパスワードがちがいます。'); return; }
    store.join(f.code.value, f.id.value, f.pw.value).then(function (st) { signedIn(st, '登録しました。'); }, fail);
  };
  ZO.acts.logout = function () { Promise.resolve(store.logout()).then(function () { ZO.S = null; ZO.data = {}; ZO.route = ''; ZO.keep = { f: {}, sy: {}, back: {} }; try { location.hash = ''; } catch (e) {} render(); }); };
  ZO.acts.reload = function () { ZO.data = {}; render(); };
  ZO.acts.toMode = function (el) { setMode(el.getAttribute('data-m')); go(home()); };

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
    var S = ZO.S, pj = S.project, prog = S.progress, t = S.today, P = ZO.parts;
    var h = '<div class="hello"><h1>' + esc(S.user.name) + 'さん</h1><span class="muted small">' + fd(t) + '</span></div>';
    if (S.settings && typeof S.settings.notice === 'string' && S.settings.notice) h += '<div class="note">' + esc(S.settings.notice) + '</div>';
    var fresh = !Object.keys(prog).length && !(S.tasks || []).length;
    if (fresh && !ls.get('zo_onb:' + S.user.id)) {
      h += '<section class="card onb"><div class="row"><h2 class="grow">はじめての方へ</h2><button class="btn sm ghost" data-act="onbClose">とじる</button></div>' +
        '<ol class="steps"><li>下の青いわくの<b>「今やる1枚」</b>を押す。1枚7分。</li>' +
        '<li>回の前に、<b>事前のカード</b>を終える。</li>' +
        '<li>やることは、<b>自分とチームで決めて</b>書く。</li></ol>' +
        '<div><a class="small" href="#help">くわしい使い方を読む</a></div></section>';
    }
    // 今やる1枚
    var nc = nextCard();
    if (nc) {
      var ni = info(nc.id), doing = prog[nc.id] && prog[nc.id].quizPick != null && !prog[nc.id].submittedAt;
      h += '<a class="now1" href="#' + (nc.kind === 'recall' ? 'recall-' : 'card-') + esc(nc.id) + '"><span class="lead">' + (nc.kind === 'retry' ? '直して出す1枚' : nc.kind === 'recall' ? '復習の1問' : doing ? 'つづきの1枚' : '今やる1枚') + '</span>' +
        '<span class="ttl"><span class="num">' + esc(nc.id) + '</span>' + esc(ni.name) + '</span><span class="why">' + esc(nc.why) + '</span>' +
        '<span class="go">' + (nc.kind === 'recall' ? '答える' : doing ? 'つづける' : 'はじめる') + '（' + nc.min + '） →</span></a>';
    } else if (pj) {
      h += '<div class="note ok"><b>今日のカードは、全部終わっている。</b> 下の「自分のやること」を進めるか、<a href="#daizen">大全</a>から気になる1枚を学ぶ。</div>';
    } else {
      h += '<div class="note">まだ案件が入っていません。カードは「大全」から学べます。</div>';
    }
    var nx = pj && nextSession(), pv = pj && prevSession();
    if (nx) {
      var left = diff(nx.date, t);
      h += '<a class="next" href="#session-' + esc(nx.key) + '"><span class="eyebrow">次の回</span><span class="grow"><b>' + esc(nx.label + ' ' + nx.title) + '</b><br><span class="small">' + fd(nx.date) + ' ' + esc(nx.time || pj.time || '') + '</span></span><span class="left">' + (left === 0 ? '今日' : 'あと' + left + '日') + '</span></a>';
    }
    // 運営から返ってきたもの（この7日）
    var since = addDays(t, -7);
    var revs = Object.keys(prog).filter(function (id) { var p = prog[id]; return p.submittedAt && (p.review === 'retry' || (p.review === 'pass' && p.comment && p.reviewedAt && p.reviewedAt.slice(0, 10) >= since)); })
      .sort(function (a, b) { return (prog[a].reviewedAt || '') < (prog[b].reviewedAt || '') ? 1 : -1; }).slice(0, 3);
    if (revs.length) {
      h += '<section class="card"><h2>運営からの返事</h2><div class="list">' + revs.map(function (id) {
        var p = prog[id];
        return '<a class="item" href="#card-' + esc(id) + '" style="align-items:flex-start"><span class="cid">' + esc(id) + '</span><span class="grow"><span class="t">' + esc(info(id).name) + '</span>' + (p.comment ? '<br><span class="small muted">' + esc(p.comment) + '</span>' : '') + '</span>' + chip(p) + '</a>';
      }).join('') + '</div></section>';
    }
    if (pj) {
      // 思い出す一問
      var due = Object.keys(prog).filter(function (id) { return prog[id].recallDue && prog[id].recallDue <= t && body(id); });
      if (due.length) {
        h += '<section class="card"><h2>復習の1問</h2><p class="small muted">学んで3日たったカード。何も見ないで答える。</p><div class="list">' +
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
          '<p class="small muted">終わった回の事前カード。</p><div class="list">' + back.slice(0, 6).map(function (id) { return cardRow(id, prog); }).join('') + '</div></section>';
      }
    }
    // 自分で決めたやること、チームの今週
    if (P.myTasks) h += P.myTasks();
    if (P.teamToday) h += P.teamToday();
    // 宿題
    if (pv && pv.hw && pv.hw.length) {
      var open = 0;
      sessions().forEach(function (s) { if (s.date && s.date < t && s.key !== pv.key) s.hw.forEach(function (w) { var c = (w.who === 't' ? S.teamChecks : S.checks)[w.id]; if (!(c && c.done)) open++; }); });
      h += '<section class="card"><div class="row"><h2 class="grow">' + esc(pv.label) + 'の宿題</h2><a class="small" href="#session-' + esc(pv.key) + '">この回を見る</a></div>' + hwHtml(pv) +
        (open ? '<p class="small muted">これより前の回に、まだの宿題が ' + open + '件ある。<a href="#project">案件</a>の回から見られる。</p>' : '') + '</section>';
    }
    // 週3日の記録
    var wk = monday(t), days = S.activity.filter(function (d) { return d >= wk; });
    h += '<section class="card"><div class="row"><h2 class="grow">今週の学習</h2><span class="small muted"><span class="num">' + days.length + '</span>日 ／ めやす3日</span></div>' + weekHtml(S.activity, t) +
      '<p class="small muted">めやすは、週に3日、1日1枚。</p></section>';
    return h;
  };
  ZO.acts.onbClose = function () { ls.set('zo_onb:' + ZO.S.user.id, '1'); render(); };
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
    if (!f) return;
    if (el.tagName === 'A' || el.tagName === 'BUTTON') ev.preventDefault();
    if (el._zt && Date.now() - el._zt < 500) return;   // 同じボタンの二度押しを防ぐ
    el._zt = Date.now(); f(el, ev);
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
    if (f._zt && Date.now() - f._zt < 800) return;      // 同じフォームの二度送りを防ぐ
    f._zt = Date.now();
    var fn = ZO.forms[f.getAttribute('data-form')]; if (fn) fn(f, ev);
  });
  document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape' && ZO.ui.sheet) { ZO.ui.sheet = null; render(); } });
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
  window.addEventListener('hashchange', function () {
    var r = location.hash.slice(1);
    if (!ZO.S) { if (r === 'join') { ZO.keep.loginTab = 'join'; render(); } return; }
    if (r !== ZO.route) enter(r, false);
  });
  document.addEventListener('visibilitychange', function () { if (!document.hidden) maybeSync(); });

  ZO.h = { esc: esc, fd: fd, fdt: fdt, addDays: addDays, diff: diff, monday: monday, dueWord: dueWord, WD: WD, info: info, INFO: INFO, lv: lv, body: body, isDone: isDone, chip: chip,
    sessions: sessions, nextSession: nextSession, prevSession: prevSession, cardRow: cardRow, hwHtml: hwHtml, weekHtml: weekHtml, nextCard: nextCard,
    need: need, loadingHtml: loadingHtml, toast: toast, fail: fail, go: go, render: render, refresh: refresh, home: home, backLink: backLink,
    isOps: isOps, review: review, mode: mode, fv: fv, fclear: fclear, ls: ls, store: store, CAT: CAT };

  ZO.boot = function () {
    ZO.route = location.hash.slice(1);
    if (ZO.route === 'join') { ZO.keep.loginTab = 'join'; ZO.route = ''; }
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
