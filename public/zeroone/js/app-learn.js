// ゼロワンOS 画面（2）案件・回・大全・7分カード・思い出す一問・自分
(function () {
  'use strict';
  var ZO = window.ZO, H = ZO.h, esc = H.esc, fd = H.fd, store = H.store;
  var ROLE = { student: '学生', staff: '進行役', admin: '管理者', client: 'クライアント' };

  // ---------- 案件 ----------
  ZO.views.project = function () {
    var S = ZO.S, pj = S.project, t = S.today, prog = S.progress;
    if (!pj) return '<div class="note">まだ案件が入っていません。</div>';
    var nx = H.nextSession();
    var h = '<div class="plain"><span class="eyebrow">' + esc(pj.client) + ' の案件</span><h1 class="qbig">' + esc(pj.question) + '</h1><p class="muted">' + esc(pj.intro) + '</p></div>';
    h += '<section class="plain"><h2>8回の流れ</h2><div class="list tl">' + pj.sessions.map(function (s) {
      var past = s.date && s.date < t, now = nx && nx.key === s.key;
      var n = s.pre.filter(function (id) { return H.isDone(prog[id]); }).length;
      var l3 = s.lv3 && prog[s.lv3] && prog[s.lv3].lv3;
      return '<a class="item' + (now ? ' now' : '') + '" href="#session-' + esc(s.key) + '"><span class="when"><b>' + esc(s.label) + '</b>' + (s.date ? fd(s.date, true) : '未定') + '</span>' +
        '<span class="grow"><span class="t">' + esc(s.title) + '</span><br><span class="small muted">' + esc(s.q) + '</span></span>' +
        '<span class="row wrap" style="justify-content:flex-end;gap:4px;max-width:96px">' + (now ? '<span class="chip blue">次</span>' : past ? '<span class="chip">終了</span>' : '') +
        (s.pre.length ? '<span class="chip' + (n === s.pre.length ? ' ok' : '') + '">事前 ' + n + '/' + s.pre.length + '</span>' : '') + (l3 ? '<span class="chip ok">Lv3</span>' : '') + '</span></a>';
    }).join('') + '</div></section>';
    h += '<section class="card"><h2>時間と場所</h2><dl class="kv"><dt>時間</dt><dd>' + esc(pj.time) + '</dd><dt>会場</dt><dd>' + esc(pj.place) + '</dd><dt>参加</dt><dd>' + esc(pj.attend) + '</dd></dl></section>';
    h += '<section class="card"><h2>守ること</h2><ul class="plain small">' + (pj.rules || []).map(function (r) { return '<li>・' + esc(r) + '</li>'; }).join('') + '</ul></section>';
    h += '<section class="card"><h2>最終の提案の部品</h2><div class="scroll"><table class="t"><thead><tr><th>配分</th><th>部品</th><th>作る回</th><th>仕上げる回</th></tr></thead><tbody>' +
      (pj.parts || []).map(function (p) { return '<tr><td>' + esc(p.area) + '</td><td>' + esc(p.t) + '</td><td>' + esc(p.make) + '</td><td>' + esc(p.finish) + '</td></tr>'; }).join('') + '</tbody></table></div></section>';
    h += '<section class="card"><h2>批判的に考える5つの習慣</h2><ul class="list">' + (pj.habits || []).map(function (b) {
      return '<li><span class="grow"><b>' + esc(b.t) + '</b><br><span class="small muted">' + esc(b.d) + '。問いかけ：「' + esc(b.ask) + '」</span></span></li>';
    }).join('') + '</ul></section>';
    return h;
  };

  // ---------- 回 ----------
  ZO.views.session = function (key) {
    var S = ZO.S, pj = S.project, prog = S.progress;
    var s = H.sessions().filter(function (x) { return x.key === key; })[0];
    if (!s) return '<a class="back" href="#project">← 案件</a><div class="note">この回は見つかりません。</div>';
    var h = '<a class="back" href="#project">← 案件</a><div class="plain"><span class="eyebrow">' + esc(s.label) + '・' + (s.date ? fd(s.date) : esc(s.dateNote || '日にちは未定')) + '</span><h1>' + esc(s.title) + '</h1><p class="qbig" style="font-size:16px">' + esc(s.q) + '</p></div>';
    h += '<section class="card"><dl class="kv"><dt>時間</dt><dd>' + esc(s.time || pj.time) + '</dd><dt>会場</dt><dd>' + esc(s.place || pj.place) + '</dd>' +
      (s.kata.length ? '<dt>使う型</dt><dd>' + s.kata.map(esc).join('、') + '</dd>' : '') + '<dt>作るもの</dt><dd>' + s.make.map(esc).join('、') + '</dd></dl></section>';
    if (s.pre.length) {
      h += '<section class="card"><h2>事前のカード</h2><p class="small muted">' + (s.preDue ? fd(s.preDue) + 'までに終える。' : '') + '1枚7分。</p><div class="list">' + s.pre.map(function (id) { return H.cardRow(id, prog); }).join('') + '</div></section>';
    }
    if (s.lv3 && pj.lv3 && pj.lv3[s.lv3]) {
      var r = pj.lv3[s.lv3], got = prog[s.lv3] && prog[s.lv3].lv3;
      h += '<section class="card"><div class="row"><h2 class="grow">レベル3の判定</h2>' + (got ? '<span class="chip ok">認定ずみ</span>' : '<span class="chip">回のあとに運営が判定</span>') + '</div>' +
        '<p><span class="cid">' + esc(s.lv3) + '</span> <b>' + esc(H.info(s.lv3).name) + '</b></p><p class="small muted">見るもの：' + esc(r.see) + '</p>' +
        '<ul class="plain small">' + r.checks.map(function (c) { return '<li>・' + esc(c) + '</li>'; }).join('') + '</ul></section>';
    }
    if (s.hw.length) h += '<section class="card"><h2>次回までの宿題</h2>' + H.hwHtml(s) + '</section>';
    if (S.user.role !== 'client') {
      var n = S.teamNotes[key] || {};
      h += '<section class="card"><div class="row"><h2 class="grow">チームのメモ</h2>' + (S.team ? '<span class="chip">' + esc(S.team.name) + '</span>' : '') + '</div>';
      if (S.team) {
        h += '<form class="stack" data-form="teamnote" data-key="' + esc(key) + '"><textarea id="tn-' + esc(key) + '" name="body" placeholder="今の問い、分かったこと、次の一手と担当を書く。チームの全員が読み書きできる。">' + esc(n.body || '') + '</textarea>' +
          '<div class="row"><button class="btn sm">保存</button><span class="small muted grow">' + (n.at ? esc(n.by || '') + '・' + H.fdt(n.at) : 'まだ書かれていない') + '</span></div></form>';
      } else h += '<p class="small muted">チームに入ると、ここにメモを書ける。</p>';
      h += '</section>';
    }
    return h;
  };
  ZO.forms.teamnote = function (f) {
    var k = f.getAttribute('data-key');
    store.saveTeamNote(k, f.body.value).then(function (r) { ZO.S.teamNotes[k] = r.note; H.toast('保存しました。'); H.render(); }, H.fail);
  };

  // ---------- 大全 ----------
  ZO.views.daizen = function () {
    var S = ZO.S, prog = S.progress, pj = S.project || {}, f = ZO.ui.df || 'all';
    var open = 0, done = 0;
    Object.keys(H.INFO).forEach(function (id) { if (H.body(id)) { open++; if (H.isDone(prog[id])) done++; } });
    var h = '<div class="plain"><h1>スキル大全</h1><p class="muted small">6つの領域、144枚。今、学べるのは <b class="num">' + open + '</b> 枚。提出ずみは <b class="num">' + done + '</b> 枚。</p></div>';
    h += '<div class="filters">' + [['all', 'すべて'], ['open', '学べるカード'], ['done', '提出ずみ']].map(function (x) {
      return '<button data-act="df" data-f="' + x[0] + '" aria-pressed="' + (f === x[0]) + '">' + x[1] + '</button>';
    }).join('') + '</div>';
    H.CAT.domains.forEach(function (d) {
      var subs = '';
      d.subs.forEach(function (sn, si) {
        var tiles = '';
        d.cards.slice(si * 6, si * 6 + 6).forEach(function (c) {
          var b = H.body(c.id), p = prog[c.id], l3 = pj.lv3 && pj.lv3[c.id], dn = H.isDone(p) || (p && p.lv3);
          if (f === 'open' && !b && !l3) return;
          if (f === 'done' && !dn) return;
          var meta = '<span class="meta"><span>' + esc(c.id) + '</span><span>' + H.lv(c.id) + (p && p.lv3 ? ' 認定' : '') + '</span></span><span class="nm">' + esc(c.name) + '</span>';
          if (b) tiles += '<a class="tile' + (dn ? ' done' : p && p.quizPick != null ? ' doing' : '') + '" href="#card-' + esc(c.id) + '">' + meta + '</a>';
          else tiles += '<button class="tile lock' + (p && p.lv3 ? ' done' : '') + '" data-act="tileInfo" data-id="' + esc(c.id) + '">' + meta + '</button>';
        });
        if (tiles) subs += '<h3 class="muted">' + esc(sn) + '</h3><div class="sub">' + tiles + '</div>';
      });
      if (subs) h += '<section class="dom"><h2><span class="num">' + d.id + '</span> ' + esc(d.name) + '</h2>' + subs + '</section>';
    });
    if (f === 'all') {
      h += '<section class="card"><h2>困った場面からさがす</h2><ul class="list">' + H.CAT.scenes.map(function (sc) {
        return '<li><span class="grow">' + esc(sc.t) + '</span><span class="row wrap" style="gap:4px;justify-content:flex-end">' + sc.cards.map(function (id) {
          return H.body(id) ? '<a class="chip blue" href="#card-' + esc(id) + '">' + esc(id) + '</a>' : '<span class="chip">' + esc(id) + '</span>';
        }).join('') + '</span></li>';
      }).join('') + '</ul><p class="small muted">青いカードは、今すぐ学べる。</p></section>';
    }
    return h;
  };
  ZO.acts.df = function (el) { ZO.ui.df = el.getAttribute('data-f'); H.render(); };
  ZO.acts.tileInfo = function (el) {
    var id = el.getAttribute('data-id'), i = H.info(id), pj = ZO.S.project || {};
    H.toast(pj.lv3 && pj.lv3[id] ? i.name + '：レベル3。回で作ったものを見て、運営が判定する。' : i.name + '：' + i.desc + '（準備中）');
  };

  // ---------- 7分カード ----------
  var STEPS = ['場面', '先に解く', '型', '書く', '別解'];
  var CONF = ['あてずっぽう', 'たぶん', 'まあ自信あり', '確実'];
  function cu(id) {
    var u = ZO.ui.card;
    if (!u || u.id !== id) {
      var p = ZO.S.progress[id], order = [0, 1, 2, 3];
      for (var i = 3; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = order[i]; order[i] = order[j]; order[j] = x; }
      var step = p && p.submittedAt ? 4 : p && p.quizPick != null ? 2 : 0;
      u = ZO.ui.card = { id: id, step: step, max: step, order: order, pick: p && p.quizPick != null ? p.quizPick : null, conf: p ? p.conf : null,
        draft: (p && p.answer) || '', checks: (p && p.checks && p.checks.length === 3) ? p.checks.slice() : [false, false, false] };
    }
    return u;
  }
  ZO.views.card = function (id) {
    var S = ZO.S, b = H.body(id), i = H.info(id), ro = S.user.role === 'client';
    var head = '<a class="back" href="#daizen">← 大全</a><div class="plain"><span class="eyebrow">' + esc(id) + '・' + esc(i.domName) + '／' + esc(i.sub) + '・' + H.lv(id) + '</span><h1>' + esc(i.name) + '</h1><p class="muted small">' + esc(i.desc) + '</p></div>';
    if (!b) return head + '<div class="note">このカードは準備中です。</div>';
    var u = cu(id), p = S.progress[id] || {}, answered = p.quizPick != null;
    var h = head + '<div class="rail">' + STEPS.map(function (s, k) {
      return '<button data-act="cstep" data-k="' + k + '" class="' + (k <= u.step ? 'on ' : '') + (k === u.step ? 'cur' : '') + '"' + (k <= u.max || ro ? '' : ' disabled') + '>' + s + '</button>';
    }).join('') + '</div>';
    if (u.step === 0) {
      h += '<section class="card"><span class="eyebrow">場面</span><p class="scene">' + esc(b.scene) + '</p></section>' +
        '<button class="btn full" data-act="cstep" data-k="' + (answered ? 2 : 1) + '" data-force="1">' + (answered ? '型を見る' : '先に解いてみる') + '</button>';
    } else if (u.step === 1) {
      var q = b.quiz, show = answered && !ro;
      h += '<section class="card"><span class="eyebrow">先に解く</span><p><b>' + esc(q.q) + '</b></p><div class="opts">' + u.order.map(function (oi) {
        var cls = show ? (oi === q.ans ? ' right' : oi === p.quizPick ? ' wrong' : '') : '';
        return '<button class="opt' + cls + '" data-act="cpick" data-i="' + oi + '" aria-pressed="' + (u.pick === oi) + '"' + (show ? ' disabled' : '') + '>' + esc(q.opts[oi]) + '</button>';
      }).join('') + '</div>';
      if (!show) {
        h += '<div class="plain"><span class="small muted">自信の目盛り：どのくらい自信があるか</span><div class="conf">' + CONF.map(function (c, k) {
          return '<button data-act="cconf" data-i="' + (k + 1) + '" aria-pressed="' + (u.conf === k + 1) + '" style="--lv:' + ((k + 1) * 25) + '%">' + c + '</button>';
        }).join('') + '</div></div>';
      }
      h += '</section><button class="btn full" data-act="cquiz"' + (show || (u.pick != null && u.conf) ? '' : ' disabled') + '>' + (show ? '型を見る' : '答え合わせ') + '</button>';
    } else if (u.step === 2) {
      var q2 = b.quiz, k = b.kata, use = S.project && S.project.use && S.project.use[id];
      if (answered) h += '<div class="note ' + (p.quizCorrect ? 'ok' : 'red') + '"><b>' + (p.quizCorrect ? '正解。' : 'おしい。') + '</b> 答えは「' + esc(q2.opts[q2.ans]) + '」。</div>';
      h += '<section class="card"><p>' + esc(q2.why) + '</p><div class="kata"><span class="eyebrow">型</span><h2>' + esc(k.name) + '</h2><ol>' + k.points.map(function (x) { return '<li><span>' + esc(x) + '</span></li>'; }).join('') + '</ol></div>' +
        '<div class="plain"><span class="eyebrow">見本（作りもののパン屋）</span><p class="small">' + esc(k.ex) + '</p></div></section>';
      if (use) h += '<section class="card"><span class="eyebrow">この案件での使いどころ</span><p>' + esc(use) + '</p></section>';
      h += blocks(b, 'kata');
      h += '<section class="card"><div class="plain"><span class="eyebrow">AIと一緒にやるなら</span><p class="small">' + esc(b.ai) + '</p></div>' +
        '<div class="plain"><span class="eyebrow">ひとりで仕事を受けるなら</span><p class="small">' + esc(b.solo) + '</p></div></section>' +
        '<button class="btn full" data-act="cstep" data-k="3" data-force="1">自分の言葉で書く</button>';
    } else if (u.step === 3) {
      var tk = b.task;
      h += '<section class="card"><span class="eyebrow">自分の言葉で書く</span><p><b>' + esc(tk.q) + '</b></p>';
      if (ro) h += '<p class="small muted">クライアントの画面では、書きこみはできません。</p>';
      else h += '<textarea id="c-draft" data-input="cdraft" placeholder="ここに書く（20字以上）">' + esc(u.draft) + '</textarea><div class="count"><span id="c-count" class="num">' + u.draft.trim().length + '</span> 字</div>';
      h += '<div class="plain"><span class="small muted">出す前に、自分で確かめる（3つとも満たしたら出せる）</span>' + tk.checks.map(function (c, n) {
        return '<label class="check"><input type="checkbox" id="c-ck' + n + '" data-act="cck" data-i="' + n + '"' + (u.checks[n] ? ' checked' : '') + (ro ? ' disabled' : '') + '><span>' + esc(c) + '</span></label>';
      }).join('') + '</div></section>';
      h += ro ? '<button class="btn full" data-act="cstep" data-k="4" data-force="1">模範の答えを見る</button>' :
        '<button class="btn full" id="c-submit" data-act="csubmit"' + (u.draft.trim().length >= 20 && u.checks.every(Boolean) ? '' : ' disabled') + '>提出する</button>';
    } else {
      var t4 = b.task;
      if (p.submittedAt) {
        h += '<div class="note ok"><b>提出しました。</b>' + (p.recallDue ? ' ' + fd(p.recallDue) + 'に、思い出す一問が届きます。' : '') + '</div>';
        if (p.review === 'pass' || p.review === 'retry') h += '<section class="card"><div class="row"><h2 class="grow">運営から</h2>' + H.chip(p) + '</div>' + (p.comment ? '<p>' + esc(p.comment) + '</p>' : '') + '</section>';
        h += assessHtml(p, false);
        if (aiReady(id) && !(p.assessments && p.assessments.ai) && !ro) h += '<button class="btn full ghost" data-act="caiask"' + (ZO.ui.aiBusy ? ' disabled' : '') + '>' + (ZO.ui.aiBusy ? 'AIが見ています…' : 'AIの見立てをもらう') + '</button>';
        h += '<section class="card"><span class="eyebrow">自分の答え</span><div class="quote">' + esc(p.answer) + '</div><div><button class="btn sm ghost" data-act="cstep" data-k="3" data-force="1">書き直す</button></div></section>';
      }
      h += '<section class="card"><span class="eyebrow">模範の答え</span><div class="quote">' + esc(t4.model) + '</div><span class="eyebrow">別解</span><div class="quote">' + esc(t4.alt) + '</div></section>';
      h += blocks(b, 'model');
      if (p.submittedAt && !ro) {
        var ps = H.need('peers:' + id, function () { return store.peers(id); });
        h += '<section class="card"><h2>仲間の答え</h2>';
        if (!ps) h += H.loadingHtml(ps);
        else if (!ps.length) h += '<p class="small muted">まだ、ほかの人の答えはありません。</p>';
        else h += '<ul class="list">' + ps.map(function (x) {
          return '<li style="align-items:flex-start"><span class="grow"><b class="small">' + esc(x.name) + '</b><br><span class="small" style="white-space:pre-wrap;overflow-wrap:anywhere">' + esc(x.answer) + '</span></span>' +
            '<button class="btn sm ' + (x.mine ? '' : 'ghost') + '" data-act="ckudos" data-to="' + esc(x.uid) + '"' + (x.mine ? ' disabled' : '') + '>助かった <span class="num">' + x.kudos + '</span></button></li>';
        }).join('') + '</ul>';
        h += '</section>';
      }
      h += '<a class="btn full ghost" href="#' + H.home() + '">もどる</a>';
    }
    return h;
  };
  ZO.acts.cstep = function (el) {
    var u = ZO.ui.card, k = +el.getAttribute('data-k'); if (!u) return;
    if (k > u.max && !el.getAttribute('data-force') && ZO.S.user.role !== 'client') return;
    u.step = k; u.max = Math.max(u.max, k); H.render(); window.scrollTo(0, 0);
  };
  ZO.acts.cpick = function (el) { ZO.ui.card.pick = +el.getAttribute('data-i'); H.render(); };
  ZO.acts.cconf = function (el) { ZO.ui.card.conf = +el.getAttribute('data-i'); H.render(); };
  ZO.acts.cquiz = function () {
    var u = ZO.ui.card, S = ZO.S, b = H.body(u.id), p = S.progress[u.id];
    var nextStep = function () { u.step = 2; u.max = Math.max(u.max, 2); H.render(); window.scrollTo(0, 0); };
    if ((p && p.quizPick != null) || S.user.role === 'client') { if (S.user.role === 'client' && u.pick != null) S.progress[u.id] = { quizPick: u.pick, quizCorrect: u.pick === b.quiz.ans }; return nextStep(); }
    store.saveCard(u.id, { quiz: { pick: u.pick, correct: u.pick === b.quiz.ans, conf: u.conf } }).then(function (r) { S.progress[u.id] = r.progress; mark(r.today); nextStep(); }, H.fail);
  };
  function mark(d) { if (d && ZO.S.activity.indexOf(d) < 0) ZO.S.activity.push(d); }
  function submitState() { var u = ZO.ui.card, bt = document.getElementById('c-submit'); if (bt) bt.disabled = !(u.draft.trim().length >= 20 && u.checks.every(Boolean)); }
  ZO.acts.cdraft = function (el) { var u = ZO.ui.card; u.draft = el.value; var c = document.getElementById('c-count'); if (c) c.textContent = u.draft.trim().length; submitState(); };
  ZO.acts.cck = function (el) { ZO.ui.card.checks[+el.getAttribute('data-i')] = el.checked; submitState(); };
  ZO.acts.csubmit = function () {
    var u = ZO.ui.card, S = ZO.S;
    store.saveCard(u.id, { submit: { answer: u.draft, checks: u.checks } }).then(function (r) {
      S.progress[u.id] = r.progress; mark(r.today); delete ZO.data['peers:' + u.id]; u.step = 4; u.max = 4; H.render(); window.scrollTo(0, 0);
      if (aiReady(u.id)) ZO.acts.caiask();
    }, H.fail);
  };
  // ---------- 判定役（AIなど）。どれを使うかは skills.js の判定役と、カードの assess で決まる ----------
  function aiReady(id) {
    var A = window.ZO_SKILLS, b = H.body(id); if (!A || !b) return false;
    return A.assessorsFor(b).some(function (x) { return x.name === 'ai' && x.def.ready({ cardId: id, card: b, settings: ZO.S.settings || {}, config: window.ZO_CONFIG || {} }); });
  }
  function assessHtml(p, admin) {
    var A = window.ZO_SKILLS, as = (p && p.assessments) || {}, keys = Object.keys(as);
    if (!keys.length) return '';
    return keys.map(function (k) {
      var a = as[k] || {}, def = A && A.assessor(k), label = (def && def.label) || k;
      return '<section class="card"><div class="row"><h2 class="grow">' + esc(label) + '</h2>' + (a.verdict === 'pass' ? '<span class="chip ok">よい</span>' : '<span class="chip warn">もう一歩</span>') + '</div>' +
        (a.points && a.points.length ? '<ul class="plain small">' + a.points.map(function (x) { return '<li>' + (x.ok ? '○ ' : '△ ') + esc(x.point) + (x.note ? '：' + esc(x.note) : '') + '</li>'; }).join('') + '</ul>' : '') +
        (a.feedback ? '<p class="small">' + esc(a.feedback) + '</p>' : '') +
        '<p class="small muted">' + (admin ? '参考の見立てです。判定は運営が決めます。' : 'AIの見立ては参考です。最後は運営が見て決めます。') + '</p></section>';
    }).join('');
  }
  H.assessHtml = assessHtml;
  function blocks(b, step) {
    return (b.blocks || []).filter(function (x) { return (x.step || 'kata') === step; }).map(function (x) {
      return '<section class="card"><span class="eyebrow">' + esc(x.label) + '</span><p class="small" style="white-space:pre-wrap">' + esc(x.text) + '</p></section>';
    }).join('');
  }
  ZO.acts.caiask = function () {
    var u = ZO.ui.card, S = ZO.S; if (!u || ZO.ui.aiBusy) return;
    var def = window.ZO_SKILLS.assessor('ai');
    ZO.ui.aiBusy = true; H.render();
    def.run({ cardId: u.id, card: H.body(u.id), progress: S.progress[u.id], settings: S.settings || {}, config: window.ZO_CONFIG || {}, store: store })
      .then(function (r) { ZO.ui.aiBusy = false; if (r && r.progress) S.progress[u.id] = r.progress; H.render(); },
        function (e) { ZO.ui.aiBusy = false; H.render(); H.toast('AIの見立ては、今は使えません。運営の見直しを待ってください。'); if (window.console) console.warn(e); });
  };
  ZO.acts.ckudos = function (el) {
    var u = ZO.ui.card, to = el.getAttribute('data-to');
    store.kudos(u.id, to).then(function (r) {
      (ZO.data['peers:' + u.id] || []).forEach(function (x) { if (x.uid === to) { x.kudos = r.kudos; x.mine = true; } }); H.render();
    }, H.fail);
  };

  // ---------- 思い出す一問 ----------
  ZO.views.recall = function (id) {
    var b = H.body(id), p = ZO.S.progress[id], i = H.info(id);
    if (!b || !p) return '<a class="back" href="#today">← 今日</a><div class="note">このカードは、まだ習得していません。</div>';
    var h = '<a class="back" href="#today">← 今日</a><div class="plain"><span class="eyebrow">思い出す一問・' + esc(id) + '</span><h1>' + esc(i.name) + '</h1></div>' +
      '<section class="card"><p class="scene">' + esc(b.recall.q) + '</p><p class="small muted">何も見ないで、頭の中で答えてから開く。</p></section>';
    if (!ZO.ui.rc) return h + '<button class="btn full" data-act="rcopen">答えを見る</button>';
    h += '<section class="card"><span class="eyebrow">答え</span><p>' + esc(b.recall.a) + '</p><div class="kata"><h3>' + esc(b.kata.name) + '</h3><ol>' + b.kata.points.map(function (x) { return '<li><span class="small">' + esc(x) + '</span></li>'; }).join('') + '</ol></div></section>';
    if (p.recallDue) h += '<div class="stack"><button class="btn full" data-act="rcdone" data-r="1">思い出せた</button><button class="btn full ghost" data-act="rcdone" data-r="2">あいまいだった</button><button class="btn full ghost" data-act="rcdone" data-r="3">忘れていた</button></div>';
    return h + '<a class="btn full ghost" href="#card-' + esc(id) + '">カードを開く</a>';
  };
  ZO.acts.rcopen = function () { ZO.ui.rc = true; H.render(); };
  ZO.acts.rcdone = function (el) {
    var id = ZO.route.slice(7), r = +el.getAttribute('data-r');
    store.saveCard(id, { recall: { result: r } }).then(function (x) {
      ZO.S.progress[id] = x.progress; mark(x.today); H.toast(r === 1 ? '記録しました。' : '4日後に、もう一度出します。'); H.go('today');
    }, H.fail);
  };

  // ---------- 自分 ----------
  ZO.views.me = function () {
    var S = ZO.S, prog = S.progress, u = S.user, t = S.today;
    var ids = Object.keys(H.INFO).filter(function (id) { return H.body(id); });
    var done = ids.filter(function (id) { return H.isDone(prog[id]); });
    var l3 = Object.keys(prog).filter(function (id) { return prog[id].lv3; }).length;
    var wk = H.monday(t), days = S.activity.filter(function (d) { return d >= wk; }).length;
    var h = '<div class="plain"><h1>' + esc(u.name) + '</h1><p class="muted small">' + ROLE[u.role] + (S.team ? '・' + esc(S.team.name) : '') + (u.loginId ? '・ID ' + esc(u.loginId) : '') + '</p></div>';
    if (u.role !== 'client') {
      h += '<div class="tiles"><div class="stat"><span class="l">提出したカード</span><span class="v">' + done.length + '<small>/ ' + ids.length + '</small></span></div>' +
        '<div class="stat"><span class="l">今週の学習日</span><span class="v">' + days + '<small>/ 3日</small></span></div>' +
        '<div class="stat"><span class="l">レベル3の認定</span><span class="v">' + l3 + '<small>/ 8</small></span></div></div>';
      h += '<section class="card"><h2>領域ごとの進み</h2><ul class="list">' + H.CAT.domains.map(function (d) {
        var av = d.cards.filter(function (c) { return H.body(c.id); }), dn = av.filter(function (c) { return H.isDone(prog[c.id]); }).length;
        return '<li><span style="width:92px;flex:none">' + esc(d.name) + '</span>' + (av.length ? '<span class="meter" data-tip="' + esc(d.name) + '：' + dn + ' / ' + av.length + '枚" tabindex="0"><i style="width:' + Math.round(100 * dn / av.length) + '%"></i></span><span class="small muted num" style="width:44px;text-align:right">' + dn + ' / ' + av.length + '</span>' : '<span class="small muted grow">準備中</span>') + '</li>';
      }).join('') + '</ul></section>';
      var hi = [0, 0], lo = [0, 0];
      Object.keys(prog).forEach(function (id) { var p = prog[id]; if (p.quizCorrect == null || !p.conf) return; var a = p.conf >= 3 ? hi : lo; a[0]++; if (p.quizCorrect) a[1]++; });
      h += '<section class="card"><h2>自信の目盛り</h2>';
      if (hi[0] + lo[0] === 0) h += '<p class="small muted">カードの「先に解く」に答えると、自信と正解のずれが分かる。</p>';
      else {
        h += '<dl class="kv"><dt>自信ありで答えた</dt><dd><span class="num">' + hi[0] + '</span>問のうち、正解 <span class="num">' + hi[1] + '</span>問</dd><dt>自信なしで答えた</dt><dd><span class="num">' + lo[0] + '</span>問のうち、正解 <span class="num">' + lo[1] + '</span>問</dd></dl>';
        if (hi[0] >= 3 && hi[1] / hi[0] < 0.6) h += '<p class="small">自信があるのに外れた問いが多い。答え合わせの前に、理由を1つ言ってから開く。</p>';
        else if (lo[0] >= 3 && lo[1] / lo[0] > 0.7) h += '<p class="small">自信がなくても当たっている。もう少し、自分の考えを言い切ってよい。</p>';
      }
      h += '</section>';
      var subs = Object.keys(prog).filter(function (id) { return prog[id].submittedAt; }).sort(function (a, b) { return prog[a].submittedAt < prog[b].submittedAt ? 1 : -1; });
      h += '<section class="card"><h2>提出したカード</h2>' + (subs.length ? '<div class="list">' + subs.map(function (id) {
        var p = prog[id];
        return '<a class="item" href="#card-' + esc(id) + '" style="align-items:flex-start"><span class="cid">' + esc(id) + '</span><span class="grow"><span class="t">' + esc(H.info(id).name) + '</span>' +
          (p.comment ? '<br><span class="small muted">運営から：' + esc(p.comment) + '</span>' : '') + '</span><span class="small muted num">' + H.fdt(p.submittedAt).split(' ')[0] + '</span>' + H.chip(p) + '</a>';
      }).join('') + '</div>' : '<p class="small muted">まだありません。</p>') + '</section>';
    }
    if (store.mode !== 'demo') {
      h += '<section class="card"><h2>パスワードを変える</h2><form class="stack" data-form="pw"><label class="f">今のパスワード<input type="password" id="pw-old" name="o" autocomplete="current-password" required></label>' +
        '<label class="f">新しいパスワード（10文字以上）<input type="password" id="pw-new" name="n" autocomplete="new-password" minlength="10" required></label>' +
        '<label class="f">新しいパスワード（もう一度）<input type="password" id="pw-new2" name="n2" autocomplete="new-password" minlength="10" required></label><div><button class="btn sm">変える</button></div></form></section>';
    }
    return h + '<button class="btn full ghost" data-act="logout">' + (store.mode === 'demo' ? '立場をえらび直す' : 'ログアウト') + '</button>';
  };
  ZO.forms.pw = function (f) {
    if (f.n.value !== f.n2.value) { H.toast('2つのパスワードがちがいます。'); return; }
    store.changePassword(f.o.value, f.n.value).then(function () { f.reset(); H.toast('パスワードを変えました。'); }, H.fail);
  };
})();
