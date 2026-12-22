// ゼロワンOS 画面（2）案件・回・7分カード・思い出す一問・自分
(function () {
  'use strict';
  var ZO = window.ZO, H = ZO.h, esc = H.esc, fd = H.fd, store = H.store;
  var ROLE = { student: '学生', staff: '進行役', admin: '管理者', client: 'クライアント' };

  // ---------- 案件 ----------
  ZO.views.project = function () {
    var S = ZO.S, pj = S.project, t = S.today, prog = S.progress;
    if (!pj) return '<div class="note">まだ案件が入っていません。</div>';
    var nx = H.nextSession(), nws = pj.sessions.filter(function (s) { return s.kind !== 'event'; }).length;
    var h = '<div class="plain"><span class="eyebrow">今の案件：' + esc(pj.name || '') + '</span><h1 class="qbig">' + esc(pj.question) + '</h1><p class="muted">' + esc(pj.intro) + '</p></div>';
    h += '<section class="plain"><h2>回の流れ（全' + nws + '回）</h2><div class="list tl">' + pj.sessions.map(function (s) {
      var past = s.date && s.date < t, now = nx && nx.key === s.key;
      var n = s.pre.filter(function (id) { return H.isDone(prog[id]); }).length;
      var l3 = s.lv3 && prog[s.lv3] && prog[s.lv3].lv3;
      return '<a class="item' + (now ? ' now' : '') + '" href="#session-' + esc(s.key) + '"><span class="when"><b>' + esc(s.label) + '</b>' + (s.date ? fd(s.date, true) : '未定') + '</span>' +
        '<span class="grow"><span class="t">' + esc(s.title) + '</span><br><span class="small muted">' + esc(s.q) + '</span></span>' +
        '<span class="row wrap" style="justify-content:flex-end;gap:4px;max-width:96px">' + (now ? '<span class="chip blue">次</span>' : past ? '<span class="chip">終了</span>' : '') +
        (s.pre.length ? '<span class="chip' + (n === s.pre.length ? ' ok' : '') + '">事前 ' + n + '/' + s.pre.length + '</span>' : '') + (l3 ? '<span class="chip ok">Lv3</span>' : '') + '</span></a>';
    }).join('') + '</div><p class="small muted">「事前」は、その回までに学ぶカードの数。「Lv3」は、その回で作ったものを見て、運営が認定したしるし。</p></section>';
    h += '<section class="card"><h2>時間と場所</h2><dl class="kv"><dt>時間</dt><dd>' + esc(pj.time) + '</dd><dt>会場</dt><dd>' + esc(pj.place) + '</dd><dt>参加</dt><dd>' + esc(pj.attend) + '</dd></dl></section>';
    if ((pj.rules || []).length) h += '<section class="card"><h2>守ること</h2><ul class="plain small">' + pj.rules.map(function (r) { return '<li>・' + esc(r) + '</li>'; }).join('') + '</ul></section>';
    if ((pj.parts || []).length) h += '<section class="card"><h2>最終の提案の部品</h2><p class="small muted">提案は、回ごとに1つずつ部品を作って組み上げる。</p><div class="scroll"><table class="t"><thead><tr><th>配分</th><th>部品</th><th>作る回</th><th>仕上げる回</th></tr></thead><tbody>' +
      pj.parts.map(function (p) { return '<tr><td>' + esc(p.area) + '</td><td>' + esc(p.t) + '</td><td>' + esc(p.make) + '</td><td>' + esc(p.finish) + '</td></tr>'; }).join('') + '</tbody></table></div></section>';
    if ((pj.habits || []).length) h += '<section class="card"><h2>批判的に考える' + pj.habits.length + 'つの習慣</h2><ul class="list">' + pj.habits.map(function (b) {
      return '<li><span class="grow"><b>' + esc(b.t) + '</b><br><span class="small muted">' + esc(b.d) + '。問いかけ：「' + esc(b.ask) + '」</span></span></li>';
    }).join('') + '</ul></section>';
    return h;
  };

  // ---------- 回 ----------
  ZO.views.session = function (key) {
    var S = ZO.S, pj = S.project, prog = S.progress;
    var s = H.sessions().filter(function (x) { return x.key === key; })[0];
    if (!s) return H.backLink('project') + '<div class="note">この回は見つかりません。</div>';
    var h = H.backLink('project') + '<div class="plain"><span class="eyebrow">' + esc(s.label) + '・' + (s.date ? fd(s.date) : esc(s.dateNote || '日にちは未定')) + '</span><h1>' + esc(s.title) + '</h1><p class="qbig" style="font-size:16px">' + esc(s.q) + '</p></div>';
    h += '<section class="card"><dl class="kv"><dt>時間</dt><dd>' + esc(s.time || pj.time) + '</dd><dt>会場</dt><dd>' + esc(s.place || pj.place) + '</dd>' +
      (s.kata.length ? '<dt>使う型</dt><dd>' + s.kata.map(esc).join('、') + '</dd>' : '') + '<dt>作るもの</dt><dd>' + s.make.map(esc).join('、') + '</dd></dl></section>';
    if (s.pre.length) {
      h += '<section class="card"><h2>事前のカード</h2><p class="small muted">' + (s.preDue ? fd(s.preDue) + 'までに終える。' : '') + '1枚7分。</p><div class="list">' + s.pre.map(function (id) { return H.cardRow(id, prog); }).join('') + '</div></section>';
    }
    if (s.lv3 && pj.lv3 && pj.lv3[s.lv3]) {
      var r = pj.lv3[s.lv3], got = prog[s.lv3] && prog[s.lv3].lv3;
      h += '<section class="card"><div class="row"><h2 class="grow">レベル3の判定</h2>' + (got ? '<span class="chip ok">認定ずみ</span>' : '<span class="chip">回のあとに運営が判定</span>') + '</div>' +
        '<p><span class="cid">' + esc(s.lv3) + '</span> <b>' + esc(H.info(s.lv3).name) + '</b></p><p class="small muted">レベル3は、カードではなく、この回で実際に作ったもので認定される。見るもの：' + esc(r.see) + '</p>' +
        '<ul class="plain small">' + r.checks.map(function (c) { return '<li>・' + esc(c) + '</li>'; }).join('') + '</ul></section>';
    }
    if (s.hw.length) h += '<section class="card"><h2>次回までの宿題</h2>' + H.hwHtml(s) + '</section>';
    if (S.user.role !== 'client') {
      var n = S.teamNotes[key] || {}, k = 'tn-' + key, cur = (k in ZO.keep.f) ? ZO.keep.f[k] : (n.body || '');
      h += '<section class="card"><div class="row"><h2 class="grow">この回の、チームの記録</h2>' + (S.team ? '<span class="chip">' + esc(S.team.name) + '</span>' : '') + '</div>';
      if (S.team) {
        h += '<form class="stack" data-form="teamnote" data-key="' + esc(key) + '"><textarea id="tn-' + esc(key) + '" name="body" data-input="fkeep" data-k="' + esc(k) + '" placeholder="この回で分かったこと、決めたこと、残った問い。チームの全員が読み書きできる。">' + esc(cur) + '</textarea>' +
          '<div class="row"><button class="btn sm">保存</button><span class="small muted grow">' + (n.at ? esc(n.by || '') + '・' + H.fdt(n.at) : 'まだ書かれていない') + '</span></div></form>' +
          '<p class="small muted">今週のねらいと、やることは、<a href="#team">チーム</a>の画面で決める。</p>';
      } else h += '<p class="small muted">チームに入ると、ここに記録を書ける。</p>';
      h += '</section>';
    }
    return h;
  };
  ZO.forms.teamnote = function (f) {
    var k = f.getAttribute('data-key');
    store.saveTeamNote(k, f.body.value).then(function (r) { ZO.S.teamNotes[k] = r.note; delete ZO.keep.f['tn-' + k]; H.toast('保存しました。'); H.render(); }, H.fail);
  };

  // ---------- 7分カード ----------
  var STEPS = ['場面', '先に解く', '型', '書く', 'くらべる'];
  var CONF = ['あてずっぽう', 'たぶん', 'まあ自信あり', '確実'];
  var dkey = function (id) { return 'zo_draft:' + ZO.S.user.id + ':' + id; };
  function cu(id) {
    var u = ZO.ui.card;
    if (!u || u.id !== id) {
      var p = ZO.S.progress[id], order = [0, 1, 2, 3];
      for (var i = 3; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = order[i]; order[i] = order[j]; order[j] = x; }
      var step = p && p.submittedAt ? 4 : p && p.quizPick != null ? 2 : 0;
      var saved = ZO.S.user.role === 'client' ? null : H.ls.get(dkey(id));   // 書きかけ（端末に残してある）
      u = ZO.ui.card = { id: id, step: step, max: step, order: order, pick: p && p.quizPick != null ? p.quizPick : null, conf: p ? p.conf : null,
        draft: saved != null ? saved : ((p && p.answer) || ''), restored: saved != null && saved !== ((p && p.answer) || ''),
        checks: (p && p.checks && p.checks.length === 3 && saved == null) ? p.checks.slice() : [false, false, false] };
      if (u.restored && !(p && p.submittedAt)) { u.step = 3; u.max = 3; }
    }
    return u;
  }
  var canSubmit = function (u) { return u.draft.trim().length >= 20 && u.checks.every(Boolean); };
  function submitHint(u) {
    var n = u.draft.trim().length, c = u.checks.filter(function (x) { return !x; }).length, a = [];
    if (n < 20) a.push('あと' + (20 - n) + '字');
    if (c) a.push('3点のチェックが、あと' + c + 'つ');
    return a.length ? a.join('。') + '。そろうと出せる。' : '出せる。出したあとで、模範の答えと仲間の答えが見られる。';
  }
  ZO.views.card = function (id) {
    var S = ZO.S, b = H.body(id), i = H.info(id), ro = S.user.role === 'client';
    var head = H.backLink('daizen') + '<div class="plain"><span class="eyebrow">' + esc(id) + '・' + esc(i.domName) + '／' + esc(i.sub) + '・' + H.lv(id) + '</span><h1>' + esc(i.name) + '</h1><p class="muted small">' + esc(i.desc) + '</p></div>';
    if (!b) return head + '<div class="note">このカードは準備中です。</div>';
    var u = cu(id), p = S.progress[id] || {}, answered = p.quizPick != null;
    var h = head + '<div class="rail" role="list">' + STEPS.map(function (s, k) {
      return '<button data-act="cstep" data-k="' + k + '" class="' + (k <= u.step ? 'on ' : '') + (k === u.step ? 'cur' : '') + '"' + (k <= u.max || ro ? '' : ' disabled') + (k === u.step ? ' aria-current="step"' : '') + '>' + (k + 1) + ' ' + s + '</button>';
    }).join('') + '</div>';
    if (u.step === 0) {
      h += '<section class="card"><span class="eyebrow">場面</span><p class="scene">' + esc(b.scene) + '</p><p class="small muted">自分なら、どうするか。</p></section>' +
        '<button class="btn full" data-act="cstep" data-k="' + (answered ? 2 : 1) + '" data-force="1">' + (answered ? '型を見る' : '先に解いてみる') + '</button>';
    } else if (u.step === 1) {
      var q = b.quiz, show = answered && !ro, ready = show || (u.pick != null && u.conf);
      h += '<section class="card"><span class="eyebrow">先に解く</span><p><b>' + esc(q.q) + '</b></p>' + (show ? '' : '<p class="small muted">まちがえてよい。点数にはならない。</p>') + '<div class="opts">' + u.order.map(function (oi) {
        var cls = show ? (oi === q.ans ? ' right' : oi === p.quizPick ? ' wrong' : '') : '';
        return '<button class="opt' + cls + '" data-act="cpick" data-i="' + oi + '" aria-pressed="' + (u.pick === oi) + '"' + (show ? ' disabled' : '') + '>' + esc(q.opts[oi]) + (show && oi === q.ans ? ' <span class="chip ok">答え</span>' : show && oi === p.quizPick ? ' <span class="chip red">えらんだ答え</span>' : '') + '</button>';
      }).join('') + '</div>';
      if (!show) {
        h += '<div class="plain"><span class="small muted">自信の目盛り：今の答えに、どのくらい自信があるか</span><div class="conf">' + CONF.map(function (c, k) {
          return '<button data-act="cconf" data-i="' + (k + 1) + '" aria-pressed="' + (u.conf === k + 1) + '" style="--lv:' + ((k + 1) * 25) + '%">' + c + '</button>';
        }).join('') + '</div></div>';
      }
      h += '</section><button class="btn full" data-act="cquiz"' + (ready ? '' : ' disabled') + '>' + (show ? '型を見る' : '答え合わせ') + '</button>' +
        (ready ? '' : '<p class="small muted center">答えと、自信の目盛りをえらぶと押せる。</p>');
    } else if (u.step === 2) {
      var q2 = b.quiz, k = b.kata, use = S.project && S.project.use && S.project.use[id];
      if (answered) h += '<div class="result ' + (p.quizCorrect ? 'ok' : 'red') + '" role="status"><b class="verdict">' + (p.quizCorrect ? '正解' : 'おしい') + '</b>' +
        '<div><span class="eyebrow">答え</span><p><b>' + esc(q2.opts[q2.ans]) + '</b></p></div>' +
        '<div><span class="eyebrow">解説</span><p>' + esc(q2.why) + '</p></div></div>';
      h += '<section class="card">' + (answered ? '' : '<p>' + esc(q2.why) + '</p>') + '<div class="kata"><span class="eyebrow">型</span><h2>' + esc(k.name) + '</h2><ol>' + k.points.map(function (x) { return '<li><span>' + esc(x) + '</span></li>'; }).join('') + '</ol></div>' +
        '<div class="plain"><span class="eyebrow">見本（架空のパン屋）</span><p class="small">' + esc(k.ex) + '</p></div></section>';
      if (use) h += '<section class="card"><span class="eyebrow">この案件での使いどころ</span><p>' + esc(use) + '</p></section>';
      h += blocks(b, 'kata');
      h += '<section class="card"><div class="plain"><span class="eyebrow">AIと一緒にやるなら</span><p class="small">' + esc(b.ai) + '</p></div>' +
        '<div class="plain"><span class="eyebrow">ひとりで仕事を受けるなら</span><p class="small">' + esc(b.solo) + '</p></div></section>' +
        '<button class="btn full" data-act="cstep" data-k="3" data-force="1">自分の言葉で書く</button>';
    } else if (u.step === 3) {
      var tk = b.task;
      h += '<section class="card"><span class="eyebrow">自分の言葉で書く</span><p><b>' + esc(tk.q) + '</b></p>' +
        '<div class="todo"><span class="eyebrow">この3点を満たすように書く</span>' + tk.checks.map(function (c, n) {
          return '<label class="check"><input type="checkbox" id="c-ck' + n + '" data-act="cck" data-i="' + n + '"' + (u.checks[n] ? ' checked' : '') + (ro ? ' disabled' : '') + '><span>' + esc(c) + '</span></label>';
        }).join('') + (ro ? '' : '<span class="small muted">満たした点に、チェックを入れる。3つそろうと出せる。</span>') + '</div>' +
        '<details class="peek"><summary>型をもう一度見る：' + esc(b.kata.name) + '</summary><ol>' + b.kata.points.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol></details>';
      if (ro) h += '<p class="small muted">クライアントの画面では、書きこみはできません。</p>';
      else h += (u.restored ? '<p class="small muted">前に書きかけたものを、もどしてある。</p>' : '') +
        '<textarea id="c-draft" data-input="cdraft" placeholder="ここに書く（20字以上）。上の3点が入っていれば、短くてよい。">' + esc(u.draft) + '</textarea><div class="count"><span id="c-count" class="num">' + u.draft.trim().length + '</span> 字（書きかけは、この端末に残る）</div>';
      if (!ro && aiReady(id)) h += '<p class="small muted">出した答えは、AI（Claude）が読んで見立てを返す。名前は送らない。人の名前と、外に出せない情報は書かない。</p>';
      h += '</section>';
      h += ro ? '<button class="btn full" data-act="cstep" data-k="4" data-force="1">模範の答えを見る</button>' :
        '<button class="btn full" id="c-submit" data-act="csubmit"' + (canSubmit(u) ? '' : ' disabled') + '>' + (p.submittedAt ? '出し直す' : '提出する') + '</button>' +
        '<p class="small muted center" id="c-shint">' + submitHint(u) + '</p>' +
        (p.submittedAt ? '<p class="small muted center">出し直すと、運営の見直しは「待ち」にもどる。</p>' : '');
    } else {
      var t4 = b.task;
      if (p.submittedAt) {
        h += '<div class="note ok"><b>提出しました。</b>' + (p.recallDue ? ' ' + fd(p.recallDue) + 'に、「今日」の画面に、このカードの復習の問題が1問出ます。' : '') + '</div>';
        if (p.review === 'pass' || p.review === 'retry') h += '<section class="card"><div class="row"><h2 class="grow">運営から</h2>' + H.chip(p) + '</div>' + (p.comment ? '<p>' + esc(p.comment) + '</p>' : '') +
          (p.review === 'retry' ? '<div><button class="btn sm" data-act="cstep" data-k="3" data-force="1">書き直す</button></div>' : '') + '</section>';
        h += assessHtml(p, false);
        if (aiReady(id) && !(p.assessments && p.assessments.ai) && !ro) h += '<button class="btn full ghost" data-act="caiask"' + (ZO.ui.aiBusy ? ' disabled' : '') + '>' + (ZO.ui.aiBusy ? 'AIが見ています…' : 'AIの見立てをもらう') + '</button>';
        h += '<section class="card"><span class="eyebrow">自分の答え</span><div class="quote">' + esc(p.answer) + '</div><div><button class="btn sm ghost" data-act="cstep" data-k="3" data-force="1">書き直す</button></div></section>';
      }
      h += '<section class="card"><span class="eyebrow">模範の答え</span><div class="quote">' + esc(t4.model) + '</div><span class="eyebrow">別解</span><div class="quote">' + esc(t4.alt) + '</div>' +
        '<p class="small muted">自分の答えとくらべて、足りなかった点を1つ見つける。</p></section>';
      h += blocks(b, 'model');
      if (p.submittedAt && !ro) {
        var ps = H.need('peers:' + id, function () { return store.peers(id); });
        h += '<section class="card"><h2>仲間の答え</h2>';
        if (!ps) h += H.loadingHtml(ps);
        else if (!ps.length) h += '<p class="small muted">まだ、ほかの人の答えはありません。出した人から順に、ここに並びます。</p>';
        else h += '<p class="small muted">ちがう考え方が見つかったら、「助かった」を押す。</p><ul class="list">' + ps.map(function (x) {
          return '<li style="align-items:flex-start"><span class="grow"><b class="small">' + esc(x.name) + '</b><br><span class="small" style="white-space:pre-wrap;overflow-wrap:anywhere">' + esc(x.answer) + '</span></span>' +
            '<button class="btn sm ' + (x.mine ? '' : 'ghost') + '" data-act="ckudos" data-to="' + esc(x.uid) + '"' + (x.mine ? ' disabled' : '') + '>' + (x.mine ? '押した ' : '助かった ') + '<span class="num">' + x.kudos + '</span></button></li>';
        }).join('') + '</ul>';
        h += '</section>';
        if (ZO.parts.useKata) h += ZO.parts.useKata(id, b);
      }
      var nc = !ro && H.nextCard();
      if (nc && nc.id !== id) h += '<a class="btn full" href="#' + (nc.kind === 'recall' ? 'recall-' : 'card-') + esc(nc.id) + '">次の1枚：' + esc(H.info(nc.id).name) + '（' + nc.min + '）</a>';
      h += '<a class="btn full ghost" href="#' + H.home() + '">' + (H.home() === 'today' ? '今日にもどる' : 'もどる') + '</a>';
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
  function submitState() {
    var u = ZO.ui.card, bt = document.getElementById('c-submit'), hn = document.getElementById('c-shint');
    if (bt) bt.disabled = !canSubmit(u);
    if (hn) hn.textContent = submitHint(u);
  }
  ZO.acts.cdraft = function (el) {
    var u = ZO.ui.card; u.draft = el.value; H.ls.set(dkey(u.id), u.draft);
    var c = document.getElementById('c-count'); if (c) c.textContent = u.draft.trim().length; submitState();
  };
  ZO.acts.cck = function (el) { ZO.ui.card.checks[+el.getAttribute('data-i')] = el.checked; submitState(); };
  ZO.acts.csubmit = function () {
    var u = ZO.ui.card, S = ZO.S;
    store.saveCard(u.id, { submit: { answer: u.draft, checks: u.checks } }).then(function (r) {
      S.progress[u.id] = r.progress; mark(r.today); H.ls.del(dkey(u.id)); u.restored = false;
      delete ZO.data['peers:' + u.id]; u.step = 4; u.max = 4; H.render(); window.scrollTo(0, 0);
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
        function (e) { ZO.ui.aiBusy = false; H.render(); H.fail(e && e.code === 'ZO_NET' ? { code: 'ZO_AINET' } : e); });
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
    if (!b || !p) return H.backLink('today') + '<div class="note">このカードは、まだ学んでいません。</div>';
    var h = H.backLink('today') + '<div class="plain"><span class="eyebrow">復習の1問・' + esc(id) + '</span><h1>' + esc(i.name) + '</h1></div>' +
      '<section class="card"><p class="scene">' + esc(b.recall.q) + '</p><p class="small muted">何も見ないで、頭の中で答えてから開く。</p></section>';
    if (!ZO.ui.rc) return h + '<button class="btn full" data-act="rcopen">答えを見る</button>';
    h += '<section class="card"><span class="eyebrow">答え</span><p>' + esc(b.recall.a) + '</p><div class="kata"><h3>' + esc(b.kata.name) + '</h3><ol>' + b.kata.points.map(function (x) { return '<li><span class="small">' + esc(x) + '</span></li>'; }).join('') + '</ol></div></section>';
    if (p.recallDue) h += '<p class="small muted center">どのくらい思い出せたかを、正直にえらぶ。あいまいなら、4日後にもう一度出る。</p><div class="stack"><button class="btn full" data-act="rcdone" data-r="1">思い出せた</button><button class="btn full ghost" data-act="rcdone" data-r="2">あいまいだった</button><button class="btn full ghost" data-act="rcdone" data-r="3">忘れていた</button></div>';
    return h + '<a class="btn full ghost" href="#card-' + esc(id) + '">カードを開く</a>';
  };
  ZO.acts.rcopen = function () { ZO.ui.rc = true; H.render(); };
  ZO.acts.rcdone = function (el) {
    var id = ZO.route.slice(7), r = +el.getAttribute('data-r');
    store.saveCard(id, { recall: { result: r } }).then(function (x) {
      ZO.S.progress[id] = x.progress; mark(x.today); H.toast(x.progress.recallDue ? fd(x.progress.recallDue, true) + 'に、もう一度出します。' : '記録しました。'); H.go('today');
    }, H.fail);
  };

  // ---------- 自分 ----------
  ZO.views.me = function () {
    var S = ZO.S, prog = S.progress, u = S.user, t = S.today, pj = S.project;
    var ids = Object.keys(H.INFO).filter(function (id) { return H.body(id); });
    var done = ids.filter(function (id) { return H.isDone(prog[id]); });
    var l3 = Object.keys(prog).filter(function (id) { return prog[id].lv3; }).length, l3all = pj ? pj.sessions.filter(function (s) { return s.lv3; }).length : 0;
    var wk = H.monday(t), days = S.activity.filter(function (d) { return d >= wk; }).length;
    var h = '<div class="plain"><h1>' + esc(u.name) + '</h1><p class="muted small">' + ROLE[u.role] + (S.team ? '・' + esc(S.team.name) : '') + (u.loginId ? '・ID ' + esc(u.loginId) : '') + '</p></div>';
    if (H.isOps()) {
      var m = H.mode();
      h += '<section class="card"><h2>画面の切りかえ</h2><p class="small muted">' + (m === 'ops' ? '今は、運営の画面。学生と同じ画面に切りかえて、見え方を確かめられる。' : '今は、学生と同じ画面。') + '</p>' +
        '<div class="row wrap"><button class="btn sm' + (m === 'learn' ? '' : ' ghost') + '" data-act="toMode" data-m="learn">学生の画面</button><button class="btn sm' + (m === 'ops' ? '' : ' ghost') + '" data-act="toMode" data-m="ops">運営の画面</button></div></section>';
    }
    if (u.role !== 'client') {
      h += '<div class="tiles"><div class="stat"><span class="l">提出したカード</span><span class="v">' + done.length + '<small>/ ' + ids.length + '</small></span></div>' +
        '<div class="stat"><span class="l">今週の学習日</span><span class="v">' + days + '<small>/ 3日</small></span></div>' +
        (l3all ? '<div class="stat"><span class="l">レベル3の認定</span><span class="v">' + l3 + '<small>/ ' + l3all + '</small></span></div>' : '') + '</div>';
      h += '<section class="card"><h2>領域ごとの進み</h2><ul class="list">' + H.CAT.domains.map(function (d) {
        var av = d.cards.filter(function (c) { return H.body(c.id); }), dn = av.filter(function (c) { return H.isDone(prog[c.id]); }).length;
        return '<li><a style="width:92px;flex:none;text-decoration:none" href="#daizen-' + esc(d.id) + '">' + esc(d.name) + '</a>' + (av.length ? '<span class="meter" data-tip="' + esc(d.name) + '：' + dn + ' / ' + av.length + '枚" tabindex="0"><i style="width:' + Math.round(100 * dn / av.length) + '%"></i></span><span class="small muted num" style="width:44px;text-align:right">' + dn + ' / ' + av.length + '</span>' : '<span class="small muted grow">準備中</span>') + '</li>';
      }).join('') + '</ul><p class="small muted">分母は、今学べるカードの数。回が進むと増える。</p></section>';
      var hi = [0, 0], lo = [0, 0];
      Object.keys(prog).forEach(function (id) { var p = prog[id]; if (p.quizCorrect == null || !p.conf) return; var a = p.conf >= 3 ? hi : lo; a[0]++; if (p.quizCorrect) a[1]++; });
      h += '<section class="card"><h2>自信の目盛り</h2>';
      if (hi[0] + lo[0] === 0) h += '<p class="small muted">カードの「先に解く」に答えると、自信と正解のずれが分かる。</p>';
      else {
        h += '<dl class="kv"><dt>自信ありで答えた</dt><dd><span class="num">' + hi[0] + '</span>問のうち、正解 <span class="num">' + hi[1] + '</span>問</dd><dt>自信なしで答えた</dt><dd><span class="num">' + lo[0] + '</span>問のうち、正解 <span class="num">' + lo[1] + '</span>問</dd></dl>';
        if (hi[0] >= 3 && hi[1] / hi[0] < 0.6) h += '<p class="small">自信があるのに外れた問いが多い。答え合わせの前に、理由を1つ言ってから開く。</p>';
        else if (lo[0] >= 3 && lo[1] / lo[0] > 0.7) h += '<p class="small">自信がなくても当たっている。もう少し、自分の考えを言い切ってよい。</p>';
        else h += '<p class="small muted">自信と正解が合っているほど、自分の分かっていることと、分かっていないことを見分けられている。</p>';
      }
      h += '</section>';
      var subs = Object.keys(prog).filter(function (id) { return prog[id].submittedAt; }).sort(function (a, b) { return prog[a].submittedAt < prog[b].submittedAt ? 1 : -1; });
      h += '<section class="card"><h2>提出したカード</h2>' + (subs.length ? '<div class="list">' + subs.map(function (id) {
        var p = prog[id];
        return '<a class="item" href="#card-' + esc(id) + '" style="align-items:flex-start"><span class="cid">' + esc(id) + '</span><span class="grow"><span class="t">' + esc(H.info(id).name) + '</span>' +
          (p.comment ? '<br><span class="small muted">運営から：' + esc(p.comment) + '</span>' : '') + '</span><span class="small muted num">' + H.fdt(p.submittedAt).split(' ')[0] + '</span>' + H.chip(p) + '</a>';
      }).join('') + '</div>' : '<p class="small muted">まだありません。</p>') + '</section>';
    }
    // 使い方と、運営への声
    h += '<section class="card"><h2>使い方と、運営への連絡</h2><div class="list"><a class="item" href="#help"><span class="grow t">使い方を読む</span><span class="chip">3分</span></a></div>' +
      '<p class="small muted">使いにくい所、まちがい、分からない所は、そのまま運営に送れる。</p><div><button class="btn sm ghost" data-act="voiceOpen" data-kind="voice">運営に伝える</button></div>';
    if (u.role !== 'admin') {
      var vs = H.need('myvoices', function () { return store.voices(); });
      if (vs && vs.length) h += '<ul class="list">' + vs.slice(0, 10).map(function (v) {
        return '<li style="align-items:flex-start"><span class="grow small" style="white-space:pre-wrap;overflow-wrap:anywhere">' + esc(v.body) + '<br><span class="muted">' + H.fdt(v.at) + '</span></span>' + (v.status === 'done' ? '<span class="chip ok">運営が読んだ</span>' : '<span class="chip">送信ずみ</span>') + '</li>';
      }).join('') + '</ul>';
    } else h += '<p class="small"><a href="#admin-voice">届いた声を見る</a></p>';
    h += '</section>';
    if (store.mode !== 'demo') {
      var pt = ZO.keep.pwshow ? 'text' : 'password';
      h += '<section class="card"><h2>パスワードを変える</h2><form class="stack" data-form="pw"><label class="f">今のパスワード<input type="' + pt + '" id="pw-old" name="o" autocomplete="current-password" required></label>' +
        '<label class="f">新しいパスワード（10文字以上）<input type="' + pt + '" id="pw-new" name="n" autocomplete="new-password" minlength="10" required></label>' +
        '<label class="f">新しいパスワード（もう一度）<input type="' + pt + '" id="pw-new2" name="n2" autocomplete="new-password" minlength="10" required></label>' +
        '<label class="check sm"><input type="checkbox" id="pw-show" data-act="pwshow"' + (ZO.keep.pwshow ? ' checked' : '') + '><span>パスワードを表示する</span></label><div><button class="btn sm">変える</button></div></form></section>';
    }
    return h + '<button class="btn full ghost" data-act="logout">' + (store.mode === 'demo' ? '立場をえらび直す' : 'ログアウト') + '</button>';
  };
  ZO.forms.pw = function (f) {
    if (f.n.value !== f.n2.value) { H.toast('2つのパスワードがちがいます。'); return; }
    store.changePassword(f.o.value, f.n.value).then(function () { f.reset(); H.toast('パスワードを変えました。'); }, H.fail);
  };
})();
