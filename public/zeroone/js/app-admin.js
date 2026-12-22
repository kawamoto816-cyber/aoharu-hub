// ゼロワンOS 画面（5）運営・見直し・名簿・設定・届いた声・個人・クライアント
(function () {
  'use strict';
  var ZO = window.ZO, H = ZO.h, esc = H.esc, fd = H.fd, store = H.store;
  var ROLE = { student: '学生', staff: '進行役', admin: '管理者', client: 'クライアント' };
  var STATUS = { invited: '招待中', active: '利用中', disabled: '無効' };

  // 列（開始セット＋事前カードのある回）と、色の段階
  function cols() {
    var pj = ZO.S.project || { sessions: [] }, c = [];
    if (pj.starter && pj.starter.length) c.push({ key: 'st', label: '開始', name: '開始セット', ids: pj.starter });
    pj.sessions.forEach(function (s) { if (s.pre.length) c.push({ key: s.key, label: s.label.replace(/[第回]/g, ''), name: s.label + 'の事前カード', ids: s.pre }); });
    return c;
  }
  var lvl = function (n, total) { return n <= 0 ? 0 : n >= total ? 3 : n >= total - 1 ? 2 : 1; };
  var LEG = '<div class="legend"><span><i style="background:var(--q0)"></i>0枚</span><span><i style="background:var(--q1)"></i>一部</span><span><i style="background:var(--q2)"></i>あと1枚</span><span><i style="background:var(--q3)"></i>全部</span></div>';
  function index(ov) {
    var x = { st: ov.users.filter(function (u) { return u.role === 'student' && u.status !== 'disabled'; }), done: {}, lv3: {}, days: {}, team: {} };
    ov.teams.forEach(function (t) { x.team[t.id] = t.name; });
    ov.progress.forEach(function (p) {
      if (p.sub) (x.done[p.u] = x.done[p.u] || {})[p.c] = 1;
      if (p.lv3) (x.lv3[p.u] = x.lv3[p.u] || {})[p.c] = 1;
    });
    ov.activity.forEach(function (a) { (x.days[a.u] = x.days[a.u] || []).push(a.d); });
    x.n = function (uid, ids) { var d = x.done[uid] || {}; return ids.filter(function (id) { return d[id]; }).length; };
    x.groups = ov.teams.map(function (t) { return { id: t.id, name: t.name, ms: x.st.filter(function (u) { return u.teamId === t.id; }) }; }).filter(function (g) { return g.ms.length; });
    var none = x.st.filter(function (u) { return !u.teamId || !x.team[u.teamId]; });
    if (none.length) x.groups.push({ id: '', name: 'チームなし', ms: none });
    return x;
  }
  var getOv = function () { return H.need('ov', function () { return store.adminOverview(); }); };
  function sure(key) { if (ZO.ui.sure === key) { ZO.ui.sure = null; return true; } ZO.ui.sure = key; H.render(); return false; }
  var sureLabel = function (key, label) { return ZO.ui.sure === key ? 'もう一度押すと実行' : label; };
  function reloadOv(msg) { delete ZO.data.ov; if (msg) H.toast(msg); H.render(); }

  // ---------- 運営の盤面 ----------
  ZO.views.admin = function (arg) {
    if (arg === 'queue') return queueView();
    if (arg === 'roster') return rosterView();
    if (arg === 'config') return ZO.S.user.role === 'admin' ? configView() : '<div class="note">設定は、管理者だけが変えられます。</div>';
    if (arg === 'voice') return voiceView();
    var S = ZO.S, ov = getOv(), t = S.today;
    var h = '<div class="plain"><h1>運営の盤面</h1><p class="muted small">' + fd(t) + ' 時点。名前を押すと、その人の記録が開く。</p></div>';
    if (!ov) return h + H.loadingHtml(ov);
    if (!S.project) return h + '<div class="note warn">案件のデータがまだ入っていません。sql/002_seed_project.sql を実行してください。</div>';
    var x = index(ov), cs = cols(), nx = H.nextSession(), wk = H.monday(t);
    var sel = ZO.ui.sk || (nx && nx.pre.length ? nx.key : (cs.length ? cs[cs.length - 1].key : ''));
    var col = cs.filter(function (c) { return c.key === sel; })[0] || cs[0];
    var joined = x.st.filter(function (u) { return u.status === 'active'; }).length;
    var act = x.st.filter(function (u) { return (x.days[u.id] || []).some(function (d) { return d >= wk; }); }).length;
    var pend = ov.progress.filter(function (p) { return p.rev === 'pending'; }).length;
    var nxCol = nx && cs.filter(function (c) { return c.key === nx.key; })[0];
    var full = nxCol ? x.st.filter(function (u) { return x.n(u.id, nxCol.ids) >= nxCol.ids.length; }).length : 0;
    h += '<div class="tiles"><div class="stat"><span class="l">登録した学生</span><span class="v">' + joined + '<small>/ ' + x.st.length + '人</small></span></div>' +
      '<div class="stat"><span class="l">今週、学習した人</span><span class="v">' + act + '<small>/ ' + x.st.length + '人</small></span></div>' +
      '<div class="stat"><span class="l">' + (nxCol ? esc(nx.label) + 'の事前カードを終えた人' : '次の回の事前カード') + '</span><span class="v">' + (nxCol ? full + '<small>/ ' + x.st.length + '人</small>' : '—') + '</span></div>' +
      '<a class="stat" href="#admin-queue"><span class="l">見直し待ち</span><span class="v">' + pend + '<small>件</small></span></a>' +
      '<div class="stat"><span class="l">チームから運営への質問（今週）</span><span class="v">' + boards(ov).filter(function (b) { return b.cur && b.pl.ask; }).length + '<small>件</small></span></div>' +
      (S.user.role === 'admin' ? '<a class="stat" href="#admin-voice"><span class="l">届いた声・点検メモ（まだ読んでいない）</span><span class="v">' + (ov.voices || 0) + '<small>件</small></span></a>' : '') + '</div>';
    if (!x.st.length) return h + '<div class="note">まだ学生がいません。「名簿」から追加してください。</div>';
    // 絞りこみ（図の上に1行）
    h += '<div class="row wrap"><label class="small muted" for="ov-sel">見る回</label><select class="sm" id="ov-sel" data-act="ovsel">' + cs.map(function (c) {
      return '<option value="' + esc(c.key) + '"' + (c.key === col.key ? ' selected' : '') + '>' + esc(c.name) + '</option>';
    }).join('') + '</select><span class="grow"></span><button class="btn sm ghost" data-act="tbl">' + (ZO.ui.tbl ? '図で見る' : '表で見る') + '</button></div>';
    h += '<div class="grid2">';
    // チームごとの進み
    h += '<section class="card"><h2>チームごとの進み：' + esc(col.name) + '</h2><ul class="list">' + x.groups.map(function (g) {
      var c3 = 0, c1 = 0, c0 = 0;
      g.ms.forEach(function (u) { var n = x.n(u.id, col.ids); if (n >= col.ids.length) c3++; else if (n > 0) c1++; else c0++; });
      var seg = function (cls, n, word) { return n ? '<i class="' + cls + '" style="flex:' + n + '" tabindex="0" data-tip="' + esc(g.name) + '\n' + word + '：' + n + '人"></i>' : ''; };
      return '<li><span style="width:74px;flex:none">' + esc(g.name) + '</span><span class="seg">' + seg('s3', c3, '全部終えた') + seg('s1', c1, '一部') + seg('s0', c0, 'まだ') + '</span>' +
        '<span class="small muted num" style="width:64px;text-align:right">' + c3 + ' / ' + g.ms.length + '人</span></li>';
    }).join('') + '</ul><div class="legend"><span><i style="background:var(--q3)"></i>全部終えた</span><span><i style="background:var(--q1)"></i>一部</span><span><i style="background:var(--q0)"></i>まだ</span></div></section>';
    // 声をかける人
    var call = x.st.map(function (u) { return { u: u, n: x.n(u.id, col.ids) }; }).filter(function (r) { return r.n < col.ids.length; })
      .sort(function (a, b) { return a.n - b.n || (x.team[a.u.teamId] || '').localeCompare(x.team[b.u.teamId] || ''); });
    h += '<section class="card"><h2>声をかける人：' + esc(col.name) + '</h2>' + (call.length ? '<ul class="list">' + call.slice(0, 12).map(function (r) {
      var ds = (x.days[r.u.id] || []).slice().sort(), last = ds[ds.length - 1];
      return '<li><a class="grow" href="#person-' + esc(r.u.id) + '">' + esc(r.u.name) + '</a><span class="small muted">' + esc(x.team[r.u.teamId] || '') + '</span>' +
        '<span class="chip' + (r.n === 0 ? ' red' : '') + '">あと' + (col.ids.length - r.n) + '枚</span><span class="small muted" style="width:92px;text-align:right">' + (r.u.status !== 'active' ? '未登録' : last ? '最後 ' + fd(last, true) : '学習なし') + '</span></li>';
    }).join('') + '</ul>' + (call.length > 12 ? '<p class="small muted">ほか ' + (call.length - 12) + '人</p>' : '') : '<p class="small muted">全員が終えています。</p>') + '</section>';
    h += '</div>';
    // チームが自分で決めたこと（今週のねらい、次の一歩、運営への質問、やること）
    h += '<section class="card"><h2>チームが自分で決めたこと</h2><p class="small muted">各チームが「チーム」の画面に書いたもの。' + fd(ov.week || wk, true) + 'の週。運営への質問には、回やチャットで答える。</p><div class="grid2">' + boards(ov).map(function (b) {
      var late = b.open.filter(function (k) { return k.due && k.due < t; }).length;
      return '<div class="board"><div class="row"><h3 class="grow">' + esc(b.name) + '</h3>' + (b.pl ? (b.cur ? '<span class="chip ok">今週書いた</span>' : '<span class="chip warn">' + fd(b.pl.week, true) + 'の週のまま</span>') : '<span class="chip">まだ書いていない</span>') + '</div>' +
        (b.pl ? '<dl class="kv"><dt>ねらい</dt><dd class="pre">' + (esc(b.pl.goal) || '—') + '</dd><dt>次の一歩</dt><dd class="pre">' + (esc(b.pl.next) || '—') + '</dd>' + (b.pl.ask ? '<dt>運営に質問</dt><dd class="pre"><b>' + esc(b.pl.ask) + '</b></dd>' : '') + '</dl><p class="small muted">' + esc(b.pl.by || '') + '・' + H.fdt(b.pl.at) + '</p>' : '') +
        '<p class="small">やること：残り <span class="num">' + b.open.length + '</span>件' + (late ? '（期限すぎ <span class="num">' + late + '</span>件）' : '') + '・終わった <span class="num">' + b.done + '</span>件</p>' +
        (b.open.length ? '<ul class="plain small">' + b.open.slice(0, 5).map(function (k) { return '<li>・' + esc(k.title) + ' <span class="muted">' + esc(k.assigneeName || 'みんな') + (k.due ? '・' + fd(k.due, true) : '') + '</span></li>'; }).join('') + (b.open.length > 5 ? '<li class="muted">ほか ' + (b.open.length - 5) + '件</li>' : '') + '</ul>' : '') + '</div>';
    }).join('') + '</div></section>';
    // 人 × 回
    h += '<section class="card"><h2>1人ずつの進み</h2>';
    if (ZO.ui.tbl) {
      h += '<div class="scroll"><table class="t"><thead><tr><th>名前</th><th>チーム</th>' + cs.map(function (c) { return '<th class="n">' + esc(c.label) + '</th>'; }).join('') + '<th class="n">Lv3</th><th class="n">今週</th></tr></thead><tbody>' +
        x.groups.map(function (g) { return g.ms.map(function (u) {
          return '<tr><td><a href="#person-' + esc(u.id) + '">' + esc(u.name) + '</a></td><td>' + esc(g.name) + '</td>' + cs.map(function (c) { return '<td class="n">' + x.n(u.id, c.ids) + '/' + c.ids.length + '</td>'; }).join('') +
            '<td class="n">' + Object.keys(x.lv3[u.id] || {}).length + '</td><td class="n">' + (x.days[u.id] || []).filter(function (d) { return d >= wk; }).length + '日</td></tr>';
        }).join(''); }).join('') + '</tbody></table></div>';
    } else {
      h += '<div class="scroll"><div class="heat" style="grid-template-columns:minmax(88px,150px) repeat(' + cs.length + ',minmax(22px,56px)) 52px;min-width:' + (150 + cs.length * 26) + 'px"><span></span>' +
        cs.map(function (c) { return '<span class="h">' + esc(c.label) + '</span>'; }).join('') + '<span class="h">今週</span>' +
        x.groups.map(function (g) {
          return '<span class="grp">' + esc(g.name) + '</span>' + g.ms.map(function (u) {
            return '<a class="rl" href="#person-' + esc(u.id) + '">' + esc(u.name) + '</a>' + cs.map(function (c) {
              var n = x.n(u.id, c.ids);
              return '<span class="cell v' + lvl(n, c.ids.length) + '" tabindex="0" data-tip="' + esc(u.name) + '\n' + esc(c.name) + '：' + n + ' / ' + c.ids.length + '枚"></span>';
            }).join('') + '<span class="num small muted" style="text-align:right">' + (x.days[u.id] || []).filter(function (d) { return d >= wk; }).length + '日</span>';
          }).join('');
        }).join('') + '</div></div>' + LEG;
    }
    h += '</section>';
    // チームのメモ
    if (col.key !== 'st') {
      h += '<section class="card"><h2>チームのメモ：' + esc(col.name.replace('の事前カード', '')) + '</h2><ul class="list">' + ov.teams.map(function (tm) {
        var n = ov.notes.filter(function (z) { return z.t === tm.id && z.k === col.key; })[0];
        return '<li style="align-items:flex-start"><span style="width:74px;flex:none">' + esc(tm.name) + '</span><span class="grow">' + (n && n.body ? '<span class="small" style="white-space:pre-wrap;overflow-wrap:anywhere">' + esc(n.body) + '</span><br><span class="small muted">' + esc(n.by || '') + '・' + H.fdt(n.at) + '</span>' : '<span class="small muted">まだ書かれていない</span>') + '</span></li>';
      }).join('') + '</ul></section>';
    }
    return h + '<p class="small"><a href="#client">クライアントに見える画面を確かめる</a></p>';
  };
  // チームごとの、いちばん新しい「ねらい」と、やること
  function boards(ov) {
    var wk = ov.week || H.monday(ZO.S.today);
    return ov.teams.map(function (tm) {
      var pl = (ov.plans || []).filter(function (p) { return p.t === tm.id; })[0] || null, tk = (ov.ttasks || []).filter(function (k) { return k.t === tm.id; });
      return { id: tm.id, name: tm.name, pl: pl, cur: !!pl && pl.week === wk, open: tk.filter(function (k) { return !k.done; }), done: tk.filter(function (k) { return k.done; }).length };
    });
  }
  ZO.acts.ovsel = function (el) { ZO.ui.sk = el.value; H.render(); };
  ZO.acts.tbl = function () { ZO.ui.tbl = !ZO.ui.tbl; H.render(); };

  // ---------- 見直し ----------
  function queueView() {
    var S = ZO.S, all = !!ZO.ui.qall, pj = S.project || { sessions: [], lv3: {} };
    var items = H.need('queue', function () { return store.adminQueue(all); }), ov = getOv();
    var h = '<div class="plain"><h1>見直し</h1><p class="muted small">出された答えを読み、「よい」か「もう一歩」を返す。コメントは本人に届く。全部を見る必要はなく、気になるものだけでよい。</p></div>' +
      '<label class="check"><input type="checkbox" id="q-all" data-act="qall"' + (all ? ' checked' : '') + '><span>見直しずみも表示する</span></label>';
    if (!items || !ov) return h + H.loadingHtml(items === null || ov === null ? null : undefined);
    var x = index(ov);
    h += items.length ? items.map(function (it) {
      var b = H.body(it.cardId), ck = it.checks || [], key = it.uid + '-' + it.cardId;
      return '<section class="card"><div class="row wrap"><b>' + esc(it.name) + '</b>' + (it.role && it.role !== 'student' ? '<span class="chip">' + ROLE[it.role] + '（点検）</span>' : '') + '<span class="small muted">' + esc(x.team[it.teamId] || '') + '</span><span class="cid">' + esc(it.cardId) + '</span><span class="grow small">' + esc(H.info(it.cardId).name) + '</span>' +
        '<span class="small muted num">' + H.fdt(it.submittedAt) + '</span>' + H.chip({ submittedAt: it.submittedAt, review: it.review }) + '</div>' +
        (b ? '<p class="small muted">課題：' + esc(b.task.q) + '</p>' : '') + '<div class="quote">' + esc(it.answer) + '</div>' +
        (b ? '<ul class="small muted">' + b.task.checks.map(function (c, n) { return '<li>' + (ck[n] ? '✓' : '・') + ' ' + esc(c) + '</li>'; }).join('') + '</ul>' : '') +
        (H.assessHtml ? H.assessHtml(it, true).replace(/<section class="card">/g, '<div class="note">').replace(/<\/section>/g, '</div>') : '') +
        '<div class="row wrap"><input type="text" class="grow" id="rv-' + esc(key) + '" placeholder="コメント（なくてもよい）" value="' + esc(it.comment || '') + '" style="min-width:160px">' +
        '<button class="btn sm" data-act="rv" data-uid="' + esc(it.uid) + '" data-card="' + esc(it.cardId) + '" data-s="pass">よい</button>' +
        '<button class="btn sm ghost" data-act="rv" data-uid="' + esc(it.uid) + '" data-card="' + esc(it.cardId) + '" data-s="retry">もう一歩</button></div></section>';
    }).join('') : '<div class="note ok">見直し待ちはありません。</div>';
    // レベル3
    var ls = pj.sessions.filter(function (s) { return s.lv3; }), pv = H.prevSession();
    var lk = ZO.ui.l3k || (pv && pv.lv3 ? pv.key : (ls[0] && ls[0].key)), s = ls.filter(function (z) { return z.key === lk; })[0];
    if (s) {
      var r = (pj.lv3 || {})[s.lv3] || { see: '', checks: [] };
      h += '<section class="card"><div class="row wrap"><h2 class="grow">レベル3の判定</h2><select class="sm" id="l3-sel" data-act="l3sel">' + ls.map(function (z) {
        return '<option value="' + esc(z.key) + '"' + (z.key === lk ? ' selected' : '') + '>' + esc(z.label + ' ' + z.lv3 + ' ' + H.info(z.lv3).name) + '</option>';
      }).join('') + '</select></div><p class="small muted">見るもの：' + esc(r.see) + '。条件：' + r.checks.map(esc).join('／') + '</p><ul class="list">' +
        x.groups.map(function (g) { return g.ms.map(function (u) {
          var on = (x.lv3[u.id] || {})[s.lv3];
          return '<li><span class="grow">' + esc(u.name) + ' <span class="small muted">' + esc(g.name) + '</span></span><button class="btn sm ' + (on ? '' : 'ghost') + '" data-act="l3" data-uid="' + esc(u.id) + '" data-card="' + esc(s.lv3) + '" data-on="' + (on ? 0 : 1) + '">' + (on ? '認定ずみ' : '認定する') + '</button></li>';
        }).join(''); }).join('') + '</ul></section>';
    }
    return h;
  }
  ZO.acts.qall = function (el) { ZO.ui.qall = el.checked; delete ZO.data.queue; H.render(); };
  ZO.acts.l3sel = function (el) { ZO.ui.l3k = el.value; H.render(); };
  ZO.acts.rv = function (el) {
    var uid = el.getAttribute('data-uid'), card = el.getAttribute('data-card'), s = el.getAttribute('data-s');
    var inp = document.getElementById('rv-' + uid + '-' + card);
    store.adminReview(uid, card, s, inp ? inp.value : '').then(function () {
      var q = ZO.data.queue || [];
      if (ZO.ui.qall) q.forEach(function (it) { if (it.uid === uid && it.cardId === card) { it.review = s; it.comment = inp ? inp.value : ''; } });
      else ZO.data.queue = q.filter(function (it) { return !(it.uid === uid && it.cardId === card); });
      H.toast(s === 'pass' ? '「よい」を返しました。' : '「もう一歩」を返しました。'); H.render();
    }, H.fail);
  };
  ZO.acts.l3 = function (el) {
    var uid = el.getAttribute('data-uid'), card = el.getAttribute('data-card'), on = el.getAttribute('data-on') === '1';
    store.adminLv3(uid, card, on).then(function () {
      var ov = ZO.data.ov, p = ov.progress.filter(function (z) { return z.u === uid && z.c === card; })[0];
      if (p) p.lv3 = on; else ov.progress.push({ u: uid, c: card, lv3: on });
      H.render();
    }, H.fail);
  };

  // ---------- 届いた声・点検メモ ----------
  function voiceView() {
    var S = ZO.S, adm = S.user.role === 'admin', all = !!ZO.ui.vall;
    var vs = H.need('voices', function () { return store.voices(); });
    var h = '<a class="back" href="#admin">← 運営の盤面</a><div class="plain"><h1>' + (adm ? '届いた声・点検メモ' : '自分が送った点検メモ') + '</h1><p class="muted small">' + (adm ? '学生の「運営に伝える」と、進行役の「点検メモ」。読んで手を打ったら、「読んだ」を押す。' : '全員の分は、管理者だけが読める。') + '</p></div>' +
      (adm ? '<label class="check"><input type="checkbox" id="v-all" data-act="vall"' + (all ? ' checked' : '') + '><span>読んだものも表示する</span></label>' : '');
    if (!vs) return h + H.loadingHtml(vs);
    var list = vs.filter(function (v) { return all || !adm || v.status === 'open'; });
    return h + (list.length ? list.map(function (v) {
      return '<section class="card"><div class="row wrap"><b>' + esc(v.name || '（いない人）') + '</b><span class="small muted">' + (ROLE[v.role] || '') + (v.team ? '・' + esc(v.team) : '') + '</span>' +
        '<span class="chip' + (v.kind === 'review' ? ' blue' : '') + '">' + (v.kind === 'review' ? '点検メモ' : '声') + '</span><span class="grow small muted">' + (v.route ? '画面：' + esc(v.route) : '') + '</span><span class="small muted num">' + H.fdt(v.at) + '</span></div>' +
        '<div class="quote">' + esc(v.body) + '</div>' + (adm ? '<div><button class="btn sm ' + (v.status === 'done' ? 'ghost' : '') + '" data-act="vdone" data-id="' + esc(v.id) + '" data-on="' + (v.status === 'done' ? 0 : 1) + '">' + (v.status === 'done' ? '「まだ」にもどす' : '読んだ') + '</button></div>' : '') + '</section>';
    }).join('') : '<div class="note ok">' + (adm ? 'まだ読んでいないものは、ありません。' : 'まだ送っていません。') + '</div>');
  }
  ZO.acts.vall = function (el) { ZO.ui.vall = el.checked; H.render(); };
  ZO.acts.vdone = function (el) {
    var id = el.getAttribute('data-id'), on = el.getAttribute('data-on') === '1';
    store.adminVoiceDone(id, on).then(function () { (ZO.data.voices || []).forEach(function (v) { if (v.id === id) v.status = on ? 'done' : 'open'; }); delete ZO.data.ov; H.render(); }, H.fail);
  };

  // ---------- 名簿 ----------
  function rosterView() {
    var S = ZO.S, ov = getOv(), adm = S.user.role === 'admin';
    var h = '<div class="plain"><h1>名簿</h1><p class="muted small">' + (adm ? '人を足すと、招待コードが出る。本人がコードを使って、IDとパスワードを自分で決める。' : '名簿を変えられるのは、管理者だけ。') + '</p></div>';
    if (!ov) return h + H.loadingHtml(ov);
    var x = index(ov);
    if (adm) {
      h += '<section class="card"><h2>人を足す</h2><form class="stack" data-form="addm"><label class="f">1行に1人。「名前, チーム名」の形で書く（チーム名はなくてもよい）' +
        '<textarea id="am-rows" name="rows" placeholder="あおい, A班&#10;はると, A班&#10;ひなた, B班" style="min-height:96px"></textarea></label>' +
        '<div class="row wrap"><label class="small muted" for="am-role">役割</label><select class="sm" id="am-role" name="role"><option value="student">学生</option><option value="staff">進行役</option><option value="client">クライアント</option><option value="admin">管理者</option></select><button class="btn sm">足す</button></div>' +
        '<p class="small muted">名前は、あだ名や名字だけでもよい。本名を入れるかどうかは、運営で決める。</p></form></section>';
    }
    var inv = ov.users.filter(function (u) { return u.status === 'invited' && u.invite; });
    if (adm && inv.length) {
      h += '<section class="card"><h2>配る招待コード（' + inv.length + '人）</h2><p class="small muted">1人ずつに、その人のコードだけを知らせる。使うと消える。</p>' +
        '<textarea id="inv-list" readonly style="min-height:' + Math.min(220, 40 + inv.length * 24) + 'px;font-family:var(--num);font-size:13px">' + esc(inv.map(function (u) { return u.name + '\t' + (x.team[u.teamId] || '') + '\t' + u.invite; }).join('\n')) + '</textarea></section>';
    }
    var topt = function (cur) { return '<option value="">（なし）</option>' + ov.teams.map(function (t) { return '<option value="' + esc(t.id) + '"' + (t.id === cur ? ' selected' : '') + '>' + esc(t.name) + '</option>'; }).join(''); };
    var ropt = function (cur) { return Object.keys(ROLE).map(function (r) { return '<option value="' + r + '"' + (r === cur ? ' selected' : '') + '>' + ROLE[r] + '</option>'; }).join(''); };
    h += '<section class="card"><h2>全員（' + ov.users.length + '人）</h2><div class="scroll"><table class="t"><thead><tr><th>名前</th><th>チーム</th><th>役割</th><th>状態</th><th>ID</th><th>最後に使った日</th>' + (adm ? '<th>操作</th>' : '') + '</tr></thead><tbody>' +
      ov.users.map(function (u) {
        var me = u.id === S.user.id;
        return '<tr><td>' + (u.role === 'student' ? '<a href="#person-' + esc(u.id) + '">' + esc(u.name) + '</a>' : esc(u.name)) + '</td>' +
          '<td>' + (adm ? '<select class="sm" id="ut-' + esc(u.id) + '" data-act="uteam" data-uid="' + esc(u.id) + '">' + topt(u.teamId) + '</select>' : esc(x.team[u.teamId] || '')) + '</td>' +
          '<td>' + (adm && !me ? '<select class="sm" id="ur-' + esc(u.id) + '" data-act="urole" data-uid="' + esc(u.id) + '">' + ropt(u.role) + '</select>' : ROLE[u.role]) + '</td>' +
          '<td><span class="chip' + (u.status === 'active' ? ' ok' : u.status === 'disabled' ? ' red' : ' warn') + '">' + STATUS[u.status] + '</span></td><td class="num">' + esc(u.loginId || '—') + '</td>' +
          '<td class="num">' + (u.lastSeen ? H.fdt(u.lastSeen).split(' ')[0] : '—') + '</td>' +
          (adm ? '<td><span class="row wrap" style="gap:4px">' + (me ? '<span class="small muted">自分</span>' :
            (u.status !== 'disabled' ? '<button class="btn sm ghost" data-act="ureset" data-uid="' + esc(u.id) + '">' + sureLabel('rs' + u.id, u.status === 'invited' ? 'コードを出し直す' : '再設定コード') + '</button>' : '') +
            (u.status === 'active' ? '<button class="btn sm danger" data-act="ustatus" data-uid="' + esc(u.id) + '" data-s="disabled">' + sureLabel('st' + u.id, '無効にする') + '</button>' : '') +
            (u.status === 'disabled' ? '<button class="btn sm ghost" data-act="ustatus" data-uid="' + esc(u.id) + '" data-s="active">有効にもどす</button>' : '') +
            (!u.joinedAt ? '<button class="btn sm danger" data-act="udel" data-uid="' + esc(u.id) + '">' + sureLabel('dl' + u.id, '消す') + '</button>' : '')) + '</span></td>' : '') + '</tr>';
      }).join('') + '</tbody></table></div></section>';
    if (adm) {
      h += '<section class="card"><h2>チーム</h2><ul class="list">' + ov.teams.map(function (t) {
        return '<li><form class="row grow" data-form="tname" data-id="' + esc(t.id) + '"><input type="text" class="sm grow" id="tn-' + esc(t.id) + '" name="name" value="' + esc(t.name) + '" style="width:auto;min-width:0"><button class="btn sm ghost">名前を変える</button></form>' +
          '<span class="small muted num">' + x.st.filter(function (u) { return u.teamId === t.id; }).length + '人</span><button class="btn sm danger" data-act="tdel" data-id="' + esc(t.id) + '">' + sureLabel('td' + t.id, '消す') + '</button></li>';
      }).join('') + '</ul><form class="row" data-form="tadd"><input type="text" class="sm grow" id="t-new" name="name" placeholder="新しいチームの名前" style="width:auto;min-width:0"><button class="btn sm">チームを足す</button></form></section>';
    }
    return h;
  }
  ZO.forms.addm = function (f) {
    var role = f.role.value, rows = f.rows.value.split('\n').map(function (l) { var a = l.split(/[,、\t]/); return { name: (a[0] || '').trim(), team: (a[1] || '').trim(), role: role }; }).filter(function (r) { return r.name; });
    if (!rows.length) { H.toast('名前を1行以上書いてください。'); return; }
    store.adminAddMembers(rows).then(function (r) { reloadOv(r.length + '人を足しました。招待コードを配ってください。'); }, H.fail);
  };
  ZO.acts.uteam = function (el) { store.adminUpdateUser(el.getAttribute('data-uid'), { teamId: el.value }).then(function () { reloadOv('チームを変えました。'); }, function (e) { H.fail(e); reloadOv(); }); };
  ZO.acts.urole = function (el) { store.adminUpdateUser(el.getAttribute('data-uid'), { role: el.value }).then(function () { reloadOv('役割を変えました。'); }, function (e) { H.fail(e); reloadOv(); }); };
  ZO.acts.ustatus = function (el) {
    var uid = el.getAttribute('data-uid'), s = el.getAttribute('data-s');
    if (s === 'disabled' && !sure('st' + uid)) return;
    store.adminUpdateUser(uid, { status: s }).then(function () { reloadOv(s === 'disabled' ? '無効にしました。' : '有効にもどしました。'); }, H.fail);
  };
  ZO.acts.ureset = function (el) {
    var uid = el.getAttribute('data-uid');
    if (!sure('rs' + uid)) return;
    store.adminResetUser(uid).then(function () { reloadOv('新しい招待コードを出しました。本人に知らせてください。'); }, H.fail);
  };
  ZO.acts.udel = function (el) { var uid = el.getAttribute('data-uid'); if (!sure('dl' + uid)) return; store.adminDeleteUser(uid).then(function () { reloadOv('消しました。'); }, H.fail); };
  ZO.forms.tname = function (f) { store.adminSaveTeam(f.name.value, f.getAttribute('data-id')).then(function () { reloadOv('名前を変えました。'); }, H.fail); };
  ZO.forms.tadd = function (f) { store.adminSaveTeam(f.name.value, null).then(function () { reloadOv('チームを足しました。'); }, H.fail); };
  ZO.acts.tdel = function (el) { var id = el.getAttribute('data-id'); if (!sure('td' + id)) return; store.adminDeleteTeam(id).then(function () { reloadOv('チームを消しました。'); }, H.fail); };

  // ---------- 設定 ----------
  function configView() {
    var S = ZO.S, st = S.settings || {}, pj = S.project;
    var h = '<div class="plain"><h1>設定</h1></div><section class="card"><h2>見せる範囲</h2>' +
      '<label class="check"><input type="checkbox" id="cf-cm" data-act="setb" data-k="client_members"' + (st.client_members === true ? ' checked' : '') + '><span>クライアントに、1人ずつの進みも見せる<br><span class="small muted">切ってあるときは、チーム単位の数だけが見える。どちらでも、答えの中身は見えない。</span></span></label>' +
      '<label class="check"><input type="checkbox" id="cf-pa" data-act="setb" data-k="peer_answers"' + (st.peer_answers !== false ? ' checked' : '') + '><span>提出した人に、仲間の答えを見せる</span></label></section>' +
      '<section class="card"><h2>点検モード</h2><label class="check"><input type="checkbox" id="cf-rv" data-act="setb" data-k="staff_review"' + (st.staff_review === true ? ' checked' : '') + '><span>進行役は、学生と同じ画面から始める。画面の右下に「点検メモ」を出す<br><span class="small muted">公開の前に、進行役に学生の画面を点検してもらうときに入れる。届いたメモは、運営の盤面の「届いた声・点検メモ」で読める。終わったら切る。</span></span></label></section>' +
      aiSetting(st) +
      '<section class="card"><h2>お知らせ</h2><form class="stack" data-form="notice"><input type="text" id="cf-notice" name="notice" value="' + esc(typeof st.notice === 'string' ? st.notice : '') + '" placeholder="「今日」のいちばん上に出す1行（空にすると消える）"><div><button class="btn sm">保存</button></div></form></section>';
    if (!pj) return h + '<div class="note warn">案件のデータがまだ入っていません。</div>';
    h += '<section class="card"><h2>案件の名前と、主問い</h2><p class="small muted">「案件」の画面のいちばん上に出る。会社の名前は入れない。</p><form class="stack" data-form="pjhead">' +
      '<label class="f">案件の名前<input type="text" id="ph-name" name="name" maxlength="60" value="' + esc(pj.name || '') + '"></label>' +
      '<label class="f">主問い<textarea id="ph-q" name="question" style="min-height:72px" maxlength="300">' + esc(pj.question || '') + '</textarea></label>' +
      '<label class="f">説明<textarea id="ph-intro" name="intro" style="min-height:96px" maxlength="600">' + esc(pj.intro || '') + '</textarea></label><div><button class="btn sm">保存</button></div></form></section>';
    h += '<section class="card"><h2>日程</h2><form class="stack" data-form="dates"><div class="scroll"><table class="t"><thead><tr><th>回</th><th>日にち</th><th>時間</th><th>会場</th><th>事前カードの期限</th></tr></thead><tbody>' +
      pj.sessions.map(function (s, i) {
        return '<tr><td>' + esc(s.label + ' ' + s.title) + '</td><td><input class="sm" type="date" id="d-date-' + i + '" name="date' + i + '" value="' + esc(s.date || '') + '"></td>' +
          '<td><input class="sm" type="text" id="d-time-' + i + '" name="time' + i + '" value="' + esc(s.time || '') + '" placeholder="' + esc(pj.time) + '"></td>' +
          '<td><input class="sm" type="text" id="d-place-' + i + '" name="place' + i + '" value="' + esc(s.place || '') + '" placeholder="いつもの会場"></td>' +
          '<td>' + (s.pre.length ? '<input class="sm" type="date" id="d-due-' + i + '" name="due' + i + '" value="' + esc(s.preDue || '') + '">' : '—') + '</td></tr>';
      }).join('') + '</tbody></table></div><div class="row wrap"><label class="small muted" for="d-st">開始セットの期限</label><input class="sm" type="date" id="d-st" name="st" value="' + esc(pj.starterDue || '') + '"><button class="btn sm">日程を保存</button></div></form></section>';
    h += '<section class="card"><h2>案件のデータ（上級）</h2><p class="small muted">守ること、宿題、案件での使いどころなどを直すときに使う。形をこわすと画面が出なくなるので、直す前に写しを取っておく。</p>' +
      (ZO.ui.pjopen ? '<form class="stack" data-form="pjjson"><textarea id="cf-pj" name="json" style="min-height:320px;font-family:var(--num);font-size:12px">' + esc(JSON.stringify(pj, null, 1)) + '</textarea><div><button class="btn sm">案件のデータを保存</button></div></form>' : '<div><button class="btn sm ghost" data-act="pjopen">開く</button></div>') + '</section>';
    return h + '<p class="small"><a href="#client">クライアントに見える画面を確かめる</a></p>';
  }
  ZO.acts.pjopen = function () { ZO.ui.pjopen = true; H.render(); };
  function aiSetting(st) {
    var url = (window.ZO_CONFIG || {}).aiReviewUrl, us = url ? H.need('aiusage', function () { return store.adminAiUsage(); }) : null, packs = window.ZO_SKILLS ? window.ZO_SKILLS.packs() : [];
    return '<section class="card"><h2>判定とスキル</h2>' +
      '<label class="check"><input type="checkbox" id="cf-ai" data-act="setb" data-k="ai_review"' + (st.ai_review === true ? ' checked' : '') + (url ? '' : ' disabled') + '><span>提出した答えに、AIの見立てをつける<br><span class="small muted">' +
      (url ? 'AIの見立ては参考。運営の判定（よい・もう一歩）は変えない。利用料は、全期間の合計で上限に達すると、自動で止まる。' : 'AIの接続先が未設定のため、使えない（config.js の aiReviewUrl）。今は、自己点検と運営の見直しで回す。') + '</span></span></label>' +
      (us && us.cap ? '<dl class="kv"><dt>AIの利用料</dt><dd><b class="num">' + esc(us.yen) + '</b>円 ／ 上限 <span class="num">' + esc(us.cap) + '</span>円（見立て <span class="num">' + esc(us.n) + '</span>回' + (us.failed ? '、失敗 <span class="num">' + esc(us.failed) + '</span>回' : '') + '）。1ドル200円で、高めに数えている。</dd></dl>' : '') +
      '<p class="small muted">読みこんでいるスキルパック：' + packs.map(function (x) { return esc(x.title) + '（' + x.count + '枚' + (x.errors.length ? '、形のちがうカード ' + x.errors.length + '枚' : '') + '）'; }).join('、') + '</p></section>';
  }
  ZO.acts.setb = function (el) { var k = el.getAttribute('data-k'), v = el.checked; store.adminSetSetting(k, v).then(function () { ZO.S.settings[k] = v; H.toast('保存しました。'); }, function (e) { el.checked = !v; H.fail(e); }); };
  ZO.forms.notice = function (f) { var v = f.notice.value.trim(); store.adminSetSetting('notice', v).then(function () { ZO.S.settings.notice = v; H.toast('保存しました。'); }, H.fail); };
  function saveProject(pj) { return store.adminSetProject(pj).then(function () { ZO.S.project = pj; H.toast('保存しました。'); H.render(); }, H.fail); }
  ZO.forms.pjhead = function (f) {
    var pj = JSON.parse(JSON.stringify(ZO.S.project));
    pj.name = f.name.value.trim(); pj.question = f.question.value.trim(); pj.intro = f.intro.value.trim();
    if (!pj.name || !pj.question) { H.toast('名前と主問いを書いてください。'); return; }
    saveProject(pj);
  };
  ZO.forms.dates = function (f) {
    var pj = JSON.parse(JSON.stringify(ZO.S.project));
    pj.sessions.forEach(function (s, i) {
      s.date = f['date' + i].value || null;
      var tm = f['time' + i].value.trim(), pl = f['place' + i].value.trim();
      if (tm) s.time = tm; else delete s.time;
      if (pl) s.place = pl; else delete s.place;
      if (f['due' + i]) s.preDue = f['due' + i].value || null;
    });
    pj.starterDue = f.st.value || null;
    saveProject(pj);
  };
  ZO.forms.pjjson = function (f) {
    var pj; try { pj = JSON.parse(f.json.value); } catch (e) { H.toast('JSONの形がこわれています。'); return; }
    if (!pj || !Array.isArray(pj.sessions) || pj.sessions.some(function (s) { return !s.key || !Array.isArray(s.pre) || !Array.isArray(s.hw) || !Array.isArray(s.kata) || !Array.isArray(s.make); })) { H.toast('sessions の形を確かめてください。'); return; }
    saveProject(pj);
  };

  // ---------- 個人 ----------
  ZO.views.person = function (uid) {
    var S = ZO.S, ov = getOv(), pr = H.need('person:' + uid, function () { return store.adminPerson(uid); });
    var h = '<a class="back" href="#admin">← 運営の盤面</a>';
    if (!ov || !pr) return h + H.loadingHtml(ov === null || pr === null ? null : undefined);
    var u = ov.users.filter(function (z) { return z.id === uid; })[0];
    if (!u) return h + '<div class="note">この人は見つかりません。</div>';
    var x = index(ov), prog = pr.progress, wk = H.monday(S.today), cs = cols(), pj = S.project || { sessions: [] };
    var subs = Object.keys(prog).filter(function (id) { return prog[id].submittedAt; });
    h += '<div class="plain"><h1>' + esc(u.name) + '</h1><p class="muted small">' + esc(x.team[u.teamId] || 'チームなし') + '・' + STATUS[u.status] + (u.lastSeen ? '・最後に使った日 ' + H.fdt(u.lastSeen) : '') + '</p></div>' +
      '<div class="tiles"><div class="stat"><span class="l">提出したカード</span><span class="v">' + subs.length + '<small>枚</small></span></div>' +
      '<div class="stat"><span class="l">今週の学習日</span><span class="v">' + pr.activity.filter(function (d) { return d >= wk; }).length + '<small>/ 3日</small></span></div>' +
      '<div class="stat"><span class="l">レベル3の認定</span><span class="v">' + Object.keys(prog).filter(function (id) { return prog[id].lv3; }).length + '<small>/ 8</small></span></div></div>';
    h += '<section class="card"><h2>カード</h2><div class="scroll"><table class="t"><thead><tr><th>回</th><th>カード</th><th>先に解く</th><th>提出</th><th>見直し</th><th></th></tr></thead><tbody>' + cs.map(function (c) {
      return c.ids.map(function (id) {
        var p = prog[id] || {}, open = ZO.ui.open === id;
        return '<tr><td>' + esc(c.label) + '</td><td><span class="cid">' + esc(id) + '</span> ' + esc(H.info(id).name) + '</td>' +
          '<td>' + (p.quizCorrect == null ? '—' : (p.quizCorrect ? '正解' : '不正解') + '・自信' + (p.conf || '—')) + '</td><td class="num">' + (p.submittedAt ? H.fdt(p.submittedAt) : '—') + '</td><td>' + (H.chip(p) || '—') + '</td>' +
          '<td>' + (p.answer ? '<button class="btn sm ghost" data-act="popen" data-id="' + esc(id) + '">' + (open ? '閉じる' : '答え') + '</button>' : '') + '</td></tr>' +
          (open ? '<tr><td colspan="6"><div class="quote">' + esc(p.answer) + '</div>' + (p.comment ? '<p class="small muted">運営から：' + esc(p.comment) + '</p>' : '') + '</td></tr>' : '');
      }).join('');
    }).join('') + '</tbody></table></div></section>';
    var hw = [];
    pj.sessions.forEach(function (s) { s.hw.forEach(function (w) { if (w.who === 'u') hw.push({ s: s, w: w, c: pr.checks[w.id] || {} }); }); });
    h += '<section class="card"><h2>自分の宿題</h2><ul class="list">' + hw.map(function (z) {
      return '<li style="align-items:flex-start"><span style="width:44px;flex:none" class="small muted">' + esc(z.s.label) + '</span><span class="grow">' + esc(z.w.t) + (z.c.note ? '<br><span class="small muted" style="white-space:pre-wrap">' + esc(z.c.note) + '</span>' : '') + '</span>' + (z.c.done ? '<span class="chip ok">ずみ</span>' : '<span class="chip">まだ</span>') + '</li>';
    }).join('') + '</ul></section>';
    var tks = pr.tasks || [];
    h += '<section class="card"><h2>自分で決めたやること</h2>' + (tks.length ? '<ul class="list">' + tks.map(function (k) {
      return '<li style="align-items:flex-start"><span class="grow">' + esc(k.title) + (k.note ? '<br><span class="small muted" style="white-space:pre-wrap">' + esc(k.note) + '</span>' : '') + '</span>' + (k.due ? '<span class="small muted num">' + fd(k.due, true) + '</span>' : '') + (k.done ? '<span class="chip ok">ずみ</span>' : '<span class="chip">まだ</span>') + '</li>';
    }).join('') + '</ul>' : '<p class="small muted">まだありません。</p>') + '</section>';
    return h;
  };
  ZO.acts.popen = function (el) { var id = el.getAttribute('data-id'); ZO.ui.open = ZO.ui.open === id ? null : id; H.render(); };

  // ---------- クライアント ----------
  ZO.views.client = function () {
    var S = ZO.S, pj = S.project, co = H.need('client', function () { return store.clientOverview(); });
    var h = '<div class="plain"><h1>学習の進み具合</h1><p class="muted small">' + (pj ? esc(pj.name) + '・' : '') + fd(S.today) + ' 時点。' + (co && co.showMembers ? '' : 'チーム単位で表示しています。') + '答えの中身は表示しません。</p></div>';
    if (!co) return h + H.loadingHtml(co);
    if (!pj) return h + '<div class="note">まだ案件が入っていません。</div>';
    var cs = cols(), nx = H.nextSession(), t = S.today;
    var nxCol = nx && cs.filter(function (c) { return c.key === nx.key; })[0];
    var rate = function (tm, c) { var d = 0; c.ids.forEach(function (id) { d += tm.done[id] || 0; }); return { d: d, all: tm.n * c.ids.length }; };
    var nd = 0, na = 0;
    if (nxCol) co.teams.forEach(function (tm) { var r = rate(tm, nxCol); nd += r.d; na += r.all; });
    h += '<div class="tiles"><div class="stat"><span class="l">登録した学生</span><span class="v">' + co.totals.joined + '<small>/ ' + co.totals.members + '人</small></span></div>' +
      '<div class="stat"><span class="l">この7日に学習した人</span><span class="v">' + co.totals.active7 + '<small>/ ' + co.totals.members + '人</small></span></div>' +
      '<div class="stat"><span class="l">提出されたカード</span><span class="v">' + co.totals.submitted + '<small>枚</small></span></div>' +
      '<div class="stat"><span class="l">' + (nxCol ? esc(nx.label) + 'の事前カード' : '次の回の事前カード') + '</span><span class="v">' + (na ? Math.round(100 * nd / na) + '<small>%</small>' : '—') + '</span></div></div>';
    h += '<div class="row"><span class="grow"></span><button class="btn sm ghost" data-act="tbl">' + (ZO.ui.tbl ? '図で見る' : '表で見る') + '</button></div><div class="grid2">';
    // 週ごとの学習した人数
    var first = pj.sessions.filter(function (s) { return s.date; })[0], from = first ? H.monday(first.date) : '';
    var wks = co.weeks.filter(function (w) { return w.w >= from; }); if (!wks.length) wks = co.weeks.slice(-4);
    var mx = Math.max(1, co.totals.members, Math.max.apply(null, wks.map(function (w) { return w.active; })));
    h += '<section class="card"><h2>週ごとの、学習した人数</h2>';
    if (ZO.ui.tbl) h += '<table class="t"><thead><tr><th>週のはじめ</th><th class="n">学習した人</th><th class="n">提出されたカード</th></tr></thead><tbody>' + wks.map(function (w) { return '<tr><td>' + fd(w.w, true) + '</td><td class="n">' + w.active + '人</td><td class="n">' + w.subs + '枚</td></tr>'; }).join('') + '</tbody></table>';
    else h += '<div class="cols">' + wks.map(function (w, i) {
      return '<span class="col" tabindex="0" data-tip="' + fd(w.w, true) + 'の週\n学習した人：' + w.active + '人\n提出されたカード：' + w.subs + '枚">' + (i === wks.length - 1 ? '<b style="bottom:' + Math.round(100 * w.active / mx) + '%;top:auto;margin-bottom:2px">' + w.active + '人</b>' : '') + '<i style="height:' + (100 * w.active / mx) + '%"></i></span>';
    }).join('') + '</div><div class="colx">' + wks.map(function (w) { return '<span>' + fd(w.w, true).replace('月', '/').replace('日', '') + '</span>'; }).join('') + '</div><p class="small muted">たての上限は、学生の人数（' + co.totals.members + '人）。</p>';
    h += '</section>';
    // 宿題とレベル3
    var past = pj.sessions.filter(function (s) { return s.date && s.date < t; });
    var tItems = [], uItems = [], l3 = [];
    past.forEach(function (s) { s.hw.forEach(function (w) { (w.who === 't' ? tItems : uItems).push(w.id); }); if (s.lv3) l3.push(s.lv3); });
    h += '<section class="card"><h2>宿題とレベル3（終わった回まで）</h2>' + (past.length ? '<div class="scroll"><table class="t"><thead><tr><th>チーム</th><th class="n">人数</th><th class="n">チームの宿題</th><th class="n">自分の宿題</th><th class="n">レベル3の認定</th><th class="n">チームが決めたやること</th><th class="n">この7日に学習</th></tr></thead><tbody>' + co.teams.map(function (tm) {
      var td = tItems.filter(function (id) { return tm.tchecks.indexOf(id) >= 0; }).length, ud = 0, ld = 0;
      uItems.forEach(function (id) { ud += tm.checks[id] || 0; }); l3.forEach(function (id) { ld += tm.lv3[id] || 0; });
      var pct = function (a, b) { return b ? Math.round(100 * a / b) + '%' : '—'; };
      return '<tr><td>' + esc(tm.name) + '</td><td class="n">' + tm.n + '</td><td class="n">' + td + ' / ' + tItems.length + '件</td><td class="n">' + pct(ud, tm.n * uItems.length) + '</td><td class="n">' + ld + ' / ' + tm.n * l3.length + '</td><td class="n">' + (tm.tasks && (tm.tasks.open + tm.tasks.done) ? tm.tasks.done + ' / ' + (tm.tasks.open + tm.tasks.done) + '件' : '—') + '</td><td class="n">' + tm.active7 + ' / ' + tm.n + '人</td></tr>';
    }).join('') + '</tbody></table></div><p class="small muted">自分の宿題は、済んだ件数の割合。レベル3は、回で作ったものを見て運営が認定した延べ人数。「チームが決めたやること」は、チームが自分たちで書いた作業のうち、終わった数。</p>' : '<p class="small muted">まだ、終わった回がありません。</p>') + '</section></div>';
    // チーム × 回
    h += '<section class="card"><h2>事前カードの進み（チーム × 回）</h2>';
    if (ZO.ui.tbl) h += '<div class="scroll"><table class="t"><thead><tr><th>チーム</th>' + cs.map(function (c) { return '<th class="n">' + esc(c.label) + '</th>'; }).join('') + '</tr></thead><tbody>' + co.teams.map(function (tm) {
      return '<tr><td>' + esc(tm.name) + '</td>' + cs.map(function (c) { var r = rate(tm, c); return '<td class="n">' + r.d + '/' + r.all + '</td>'; }).join('') + '</tr>';
    }).join('') + '</tbody></table></div>';
    else h += '<div class="scroll"><div class="heat" style="grid-template-columns:minmax(64px,120px) repeat(' + cs.length + ',minmax(26px,56px));min-width:' + (100 + cs.length * 30) + 'px"><span></span>' + cs.map(function (c) { return '<span class="h">' + esc(c.label) + '</span>'; }).join('') +
      co.teams.map(function (tm) {
        return '<span class="rl">' + esc(tm.name) + '</span>' + cs.map(function (c) {
          var r = rate(tm, c), f = r.all ? r.d / r.all : 0, v = f <= 0 ? 0 : f >= 1 ? 3 : f >= 0.66 ? 2 : 1;
          return '<span class="cell v' + v + '" tabindex="0" data-tip="' + esc(tm.name) + '\n' + esc(c.name) + '：' + r.d + ' / ' + r.all + '枚（' + Math.round(100 * f) + '%）"></span>';
        }).join('');
      }).join('') + '</div></div><div class="legend"><span><i style="background:var(--q0)"></i>0%</span><span><i style="background:var(--q1)"></i>66%未満</span><span><i style="background:var(--q2)"></i>66%以上</span><span><i style="background:var(--q3)"></i>全員が全部</span></div>';
    h += '</section>';
    if (co.members) {
      var tn = {}; co.teams.forEach(function (tm) { tn[tm.id] = tm.name; });
      var av = Object.keys(H.INFO).filter(function (id) { return H.body(id); }).length;
      h += '<section class="card"><h2>1人ずつの進み' + (S.user.role !== 'client' && !co.showMembers ? '（クライアントには見えていない）' : '') + '</h2><div class="scroll"><table class="t"><thead><tr><th>名前</th><th>チーム</th><th class="n">提出したカード</th><th class="n">この7日の学習日</th><th>最後に学習した日</th></tr></thead><tbody>' +
        co.members.map(function (m) { return '<tr><td>' + esc(m.name) + '</td><td>' + esc(tn[m.teamId] || '') + '</td><td class="n">' + m.done.length + ' / ' + av + '</td><td class="n">' + m.days7 + '日</td><td>' + (m.last ? fd(m.last, true) : '—') + '</td></tr>'; }).join('') + '</tbody></table></div></section>';
    }
    return h;
  };

  ZO.boot();
})();
