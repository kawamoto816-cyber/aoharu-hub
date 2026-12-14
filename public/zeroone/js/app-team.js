// ゼロワンOS 画面（3）自分で決めるやること・チームのボード・運営への声・使い方
(function () {
  'use strict';
  var ZO = window.ZO, H = ZO.h, esc = H.esc, fd = H.fd, store = H.store, P = ZO.parts;

  // ---------- やること（自分・チーム） ----------
  var listOf = function (scope) { return (scope === 't' ? ZO.S.teamTasks : ZO.S.tasks) || []; };
  var byDue = function (a, b) { return (a.done - b.done) || ((a.due || '9999') < (b.due || '9999') ? -1 : (a.due || '9999') > (b.due || '9999') ? 1 : 0) || (a.at < b.at ? -1 : 1); };
  function put(task) {
    var S = ZO.S, key = task.scope === 't' ? 'teamTasks' : 'tasks', a = (S[key] || []).filter(function (x) { return x.id !== task.id; });
    a.push(task); a.sort(byDue); S[key] = a;
  }
  function drop(id) { var S = ZO.S; S.tasks = (S.tasks || []).filter(function (x) { return x.id !== id; }); S.teamTasks = (S.teamTasks || []).filter(function (x) { return x.id !== id; }); }
  var find = function (id) { return listOf('u').concat(listOf('t')).filter(function (x) { return x.id === id; })[0]; };
  function dueChip(t, today) {
    if (!t.due) return '';
    var n = H.diff(t.due, today);
    return '<span class="chip' + (t.done ? '' : n < 0 ? ' red' : n <= 1 ? ' warn' : '') + '">' + (t.done ? fd(t.due, true) : H.dueWord(t.due, today)) + '</span>';
  }
  function memberOpts(cur) {
    return '<option value="">担当：みんな</option>' + (ZO.S.mates || []).map(function (m) { return '<option value="' + esc(m.id) + '"' + (m.id === cur ? ' selected' : '') + '>担当：' + esc(m.name) + '</option>'; }).join('');
  }
  function taskRow(t, opt) {
    opt = opt || {};
    var S = ZO.S, open = ZO.ui.topen === t.id && !opt.plain, ro = S.user.role === 'client';
    var meta = (t.scope === 't' ? '<span class="chip' + (t.assignee === S.user.id ? ' blue' : '') + '">' + (t.assigneeName ? esc(t.assigneeName) : 'みんな') + '</span>' : '') + dueChip(t, S.today) +
      (t.cardId ? '<a class="chip blue" href="#card-' + esc(t.cardId) + '">型 ' + esc(t.cardId) + '</a>' : '') + (opt.team ? '<span class="chip">チーム</span>' : '');
    var h = '<li class="task' + (t.done ? ' done' : '') + '"><input type="checkbox" id="tk-' + esc(t.id) + '" aria-label="' + esc(t.title) + ' を終わりにする" data-act="tkdone" data-id="' + esc(t.id) + '"' + (t.done ? ' checked' : '') + (ro ? ' disabled' : '') + '>' +
      '<span class="grow">' + (opt.plain ? '<span class="ttl">' + esc(t.title) + '</span>' : '<button class="ttl" data-act="tkopen" data-id="' + esc(t.id) + '" aria-expanded="' + open + '">' + esc(t.title) + '</button>') +
      (meta ? '<span class="meta">' + meta + '</span>' : '') + (t.note && !open ? '<span class="small muted note1">' + esc(t.note) + '</span>' : '') +
      (t.done && t.doneAt ? '<span class="small muted">' + (t.scope === 't' && t.doneBy ? esc(t.doneBy) + '・' : '') + H.fdt(t.doneAt).split(' ')[0] + ' に終わった</span>' : '') + '</span></li>';
    if (open) {
      h += '<li class="tedit"><form class="stack" data-form="tkedit" data-id="' + esc(t.id) + '"><label class="f">やること<input type="text" id="te-title" name="title" maxlength="120" value="' + esc(t.title) + '" required></label>' +
        '<div class="row wrap">' + (t.scope === 't' ? '<select class="sm" id="te-as" name="assignee" aria-label="担当">' + memberOpts(t.assignee) + '</select>' : '') +
        '<label class="inl">期限<input class="sm" type="date" id="te-due" name="due" value="' + esc(t.due || '') + '"></label></div>' +
        '<label class="f">メモ（なくてもよい）<textarea id="te-note" name="note" style="min-height:72px" placeholder="終わりの形、使う資料、気をつけること">' + esc(t.note || '') + '</textarea></label>' +
        '<div class="row wrap"><button class="btn sm">保存</button><button type="button" class="btn sm ghost" data-act="tkopen" data-id="' + esc(t.id) + '">とじる</button><span class="grow"></span>' +
        '<button type="button" class="btn sm danger" data-act="tkdel" data-id="' + esc(t.id) + '">' + (ZO.ui.tsure === t.id ? 'もう一度押すと消える' : '消す') + '</button></div>' +
        '<p class="small muted">' + esc(t.by || '') + ' が ' + H.fdt(t.at).split(' ')[0] + ' に作った。</p></form></li>';
    }
    return h;
  }
  function addForm(scope, ph) {
    var k = 'tadd-' + scope;
    return '<form class="tadd" data-form="tkadd" data-scope="' + scope + '"><input type="text" id="ta-' + scope + '" name="title" maxlength="120" placeholder="' + esc(ph) + '" aria-label="足すやること" data-input="fkeep" data-k="' + k + '" value="' + esc(H.fv(k)) + '">' +
      '<div class="row wrap">' + (scope === 't' ? '<select class="sm" id="ta-as" name="assignee" aria-label="担当">' + memberOpts(ZO.keep.f['tadd-as'] || '') + '</select>' : '') +
      '<label class="inl">期限<input class="sm" type="date" id="ta-due-' + scope + '" name="due" data-input="fkeep" data-k="' + k + '-due" value="' + esc(H.fv(k + '-due')) + '"></label><span class="grow"></span><button class="btn sm">足す</button></div></form>';
  }
  function doneBox(done, key) {
    if (!done.length) return '';
    var open = !!ZO.keep['d' + key];
    return '<div><button class="btn sm ghost" data-act="tkshow" data-k="' + key + '" aria-expanded="' + open + '">終わったこと ' + done.length + '件を' + (open ? 'しまう' : '見る') + '</button></div>' +
      (open ? '<ul class="tasks">' + done.slice().sort(function (a, b) { return (a.doneAt || '') < (b.doneAt || '') ? 1 : -1; }).map(function (t) { return taskRow(t); }).join('') + '</ul>' : '');
  }
  ZO.acts.tkshow = function (el) { var k = 'd' + el.getAttribute('data-k'); ZO.keep[k] = !ZO.keep[k]; H.render(); };
  ZO.acts.tkopen = function (el) { var id = el.getAttribute('data-id'); ZO.ui.topen = ZO.ui.topen === id ? null : id; ZO.ui.tsure = null; H.render(); };
  ZO.acts.tkdone = function (el) {
    var id = el.getAttribute('data-id'), on = el.checked;
    store.taskSave(id, { done: on }).then(function (t) { put(t); H.render(); if (on) H.toast('終わりにしました。'); }, function (e) { el.checked = !on; H.fail(e); });
  };
  ZO.acts.tkdel = function (el) {
    var id = el.getAttribute('data-id');
    if (ZO.ui.tsure !== id) { ZO.ui.tsure = id; H.render(); return; }
    store.taskDelete(id).then(function () { drop(id); ZO.ui.topen = null; H.toast('消しました。'); H.render(); }, H.fail);
  };
  ZO.forms.tkadd = function (f) {
    var scope = f.getAttribute('data-scope'), title = f.title.value.trim();
    if (!title) { H.toast('やることを1つ書いてください。'); f.title.focus(); return; }
    var patch = { scope: scope, title: title };
    if (f.due.value) patch.due = f.due.value;
    if (f.assignee && f.assignee.value) patch.assignee = f.assignee.value;
    store.taskSave(null, patch).then(function (t) { put(t); H.fclear('tadd-' + scope); H.toast('足しました。'); H.render(); var x = document.getElementById('ta-' + scope); if (x) x.focus(); }, H.fail);
  };
  ZO.forms.tkedit = function (f) {
    var id = f.getAttribute('data-id'), patch = { title: f.title.value, due: f.due.value || '', note: f.note.value };
    if (f.assignee) patch.assignee = f.assignee.value || '';
    store.taskSave(id, patch).then(function (t) { put(t); ZO.ui.topen = null; H.toast('保存しました。'); H.render(); }, H.fail);
  };

  // 今日：自分のやること
  P.myTasks = function () {
    var S = ZO.S; if (S.user.role === 'client') return '';
    var all = listOf('u'), open = all.filter(function (t) { return !t.done; }), done = all.filter(function (t) { return t.done; });
    var mine = listOf('t').filter(function (t) { return !t.done && t.assignee === S.user.id; });
    var h = '<section class="card"><div class="row"><h2 class="grow">自分のやること</h2><span class="small muted">残り <span class="num">' + (open.length + mine.length) + '</span></span></div>' +
      '<p class="small muted">カードや宿題のほかに、自分で決めて書く。大きな仕事は、2時間以下の作業に分けて書くと進む。</p>' +
      addForm('u', '例：聞き取りの相手を2人さがして、連絡する');
    if (open.length || mine.length) h += '<ul class="tasks">' + open.map(function (t) { return taskRow(t); }).join('') + mine.map(function (t) { return taskRow(t, { team: true, plain: true }); }).join('') + '</ul>';
    else h += '<p class="small muted">まだない。上の欄に、今週やることを1つ書いてみる。</p>';
    return h + doneBox(done, 'u') + '</section>';
  };
  // 今日：チームの今週（短く）
  P.teamToday = function () {
    var S = ZO.S; if (!S.team || S.user.role === 'client') return '';
    var pl = S.teamPlan, open = listOf('t').filter(function (t) { return !t.done; });
    var h = '<section class="card"><div class="row"><h2 class="grow">' + esc(S.team.name) + 'の今週</h2><a class="small" href="#team">チームを開く</a></div>';
    if (pl && pl.goal) h += '<p class="small"><span class="eyebrow">ねらい</span><br>' + esc(pl.goal) + '</p>';
    else h += '<div class="note">今週のねらいが、まだ書かれていない。チームで話して、決めたことを書く。<a href="#team">書く</a></div>';
    return h + '<p class="small muted">チームのやること：残り <span class="num">' + open.length + '</span>件' + (open.length ? '（うち、自分の担当 ' + open.filter(function (t) { return t.assignee === S.user.id; }).length + '件）' : '') + '</p></section>';
  };
  // カードのあと：この型を使う場面を、自分で決める
  P.useKata = function (id, b) {
    var S = ZO.S, linked = listOf('u').concat(listOf('t')).filter(function (t) { return t.cardId === id; }), k = 'kadd-' + id;
    return '<section class="card"><h2>この型を、次にどこで使うか</h2><p class="small muted">学んだ型は、自分の仕事で1回使うと身につく。使う場面を、自分で決めて書く。</p>' +
      (linked.length ? '<ul class="tasks">' + linked.map(function (t) { return taskRow(t, { plain: true, team: t.scope === 't' }); }).join('') + '</ul>' : '') +
      '<form class="tadd" data-form="kadd" data-card="' + esc(id) + '"><input type="text" id="ka-title" name="title" maxlength="120" aria-label="この型を使うやること" placeholder="例：次の集まりで、「' + esc(b.kata.name) + '」を使って話す" data-input="fkeep" data-k="' + k + '" value="' + esc(H.fv(k)) + '">' +
      '<div class="row wrap"><button class="btn sm" data-scope="u">自分のやることに足す</button>' + (S.team ? '<button class="btn sm ghost" data-scope="t">チームのやることに足す</button>' : '') + '</div></form></section>';
  };
  ZO.forms.kadd = function (f, ev) {
    var id = f.getAttribute('data-card'), title = f.title.value.trim(), scope = (ev && ev.submitter && ev.submitter.getAttribute('data-scope')) || 'u';
    if (!title) { H.toast('どこで使うかを、1つ書いてください。'); f.title.focus(); return; }
    store.taskSave(null, { scope: scope, title: title, cardId: id }).then(function (t) { put(t); H.fclear('kadd-' + id); H.toast(scope === 't' ? 'チームのやることに足しました。' : '自分のやることに足しました。「今日」で見られます。'); H.render(); }, H.fail);
  };

  // ---------- チーム ----------
  var PLAN = [['goal', 'ねらい', '今週の終わりに、何ができていれば前進か。1〜2文で書く。'], ['next', '次の一歩', 'ねらいに向けて、最初にやること。だれが、いつまでに。'], ['ask', '運営に聞きたいこと', '詰まっていること、確かめたいこと。ここに書くと、運営の画面に出る。']];
  ZO.views.team = function () {
    var S = ZO.S, t = S.today, wk = S.week || H.monday(t);
    if (!S.team) {
      return '<div class="plain"><span class="eyebrow">チーム</span><h1>まだ、チームに入っていません</h1></div><div class="note">チームに入ると、今週のねらいと、チームのやることを、自分たちで決めて書ける。' +
        (H.isOps() ? '運営の「名簿」で、自分をチームに入れると、この画面を確かめられる。' : '入るチームが分からないときは、運営に聞く。') + '</div>';
    }
    var h = '<div class="plain"><span class="eyebrow">チーム</span><h1>' + esc(S.team.name) + '</h1><p class="muted small">' + S.mates.map(function (m) { return esc(m.name); }).join('、') + '</p>' +
      '<p class="small muted">ここは、チームが自分たちで決めて書く場所。宿題とは別に、今週のねらいと、やることを、毎週書きかえる。</p></div>';
    // 今週のねらい
    var pl = S.teamPlan, pv = S.teamPlanPrev, edit = !pl || ZO.ui.pedit, has = pl && (pl.goal || pl.next || pl.ask);
    h += '<section class="card"><div class="row"><h2 class="grow">今週の作戦</h2><span class="small muted">' + fd(wk, true) + '〜' + fd(H.addDays(wk, 6), true) + '</span></div>';
    if (edit) {
      if (!pl && pv && (pv.goal || pv.next)) {
        h += '<div class="quote small"><span class="eyebrow">前に書いたもの（' + fd(pv.week, true) + 'の週）</span>\n' + esc(pv.goal || '') + (pv.next ? '\n次の一歩：' + esc(pv.next) : '') + '</div>' +
          '<div><button class="btn sm ghost" data-act="pcopy">前の内容を写して、書きかえる</button></div>';
      }
      h += '<form class="stack" data-form="plan">' + PLAN.map(function (f) {
        var k = 'plan-' + f[0], cur = (k in ZO.keep.f) ? ZO.keep.f[k] : ((pl && pl[f[0]]) || '');
        return '<label class="f">' + f[1] + '<textarea id="pl-' + f[0] + '" name="' + f[0] + '" style="min-height:76px" maxlength="2000" data-input="fkeep" data-k="' + k + '" placeholder="' + esc(f[2]) + '">' + esc(cur) + '</textarea></label>';
      }).join('') + '<div class="row wrap"><button class="btn sm">保存</button>' + (pl ? '<button type="button" class="btn sm ghost" data-act="pedit" data-on="0">やめる</button>' : '') +
        '<span class="small muted grow">チームのだれが書いてもよい。書いた人の名前が残る。</span></div></form>';
    } else {
      h += PLAN.map(function (f) { return '<div class="plain pl"><span class="eyebrow">' + f[1] + '</span><p class="pre">' + (pl[f[0]] ? esc(pl[f[0]]) : '<span class="muted">（まだ書かれていない）</span>') + '</p></div>'; }).join('') +
        '<div class="row"><button class="btn sm ghost" data-act="pedit" data-on="1">書きかえる</button><span class="small muted grow">' + esc(pl.by || '') + '・' + H.fdt(pl.at) + '</span></div>' +
        (has ? '' : '<p class="small muted">まだ中身がない。チームで話して、決めたことを書く。</p>');
    }
    h += '</section>';
    // チームのやること
    var all = (S.teamTasks || []), mineOnly = !!ZO.keep.tmine;
    var open = all.filter(function (x) { return !x.done && (!mineOnly || x.assignee === S.user.id); }), done = all.filter(function (x) { return x.done; });
    h += '<section class="card"><div class="row"><h2 class="grow">チームのやること</h2><span class="small muted">残り <span class="num">' + all.filter(function (x) { return !x.done; }).length + '</span></span></div>' +
      '<p class="small muted">ねらいに向けてやることを、1つずつ書く。担当と期限を決めると、進む。</p>' + addForm('t', '例：聞き取りの質問10問を作る');
    if (all.some(function (x) { return !x.done; })) {
      h += '<div class="filters"><button data-act="tkmine" data-on="0" aria-pressed="' + !mineOnly + '">全部</button><button data-act="tkmine" data-on="1" aria-pressed="' + mineOnly + '">自分の担当</button></div>' +
        (open.length ? '<ul class="tasks">' + open.map(function (x) { return taskRow(x); }).join('') + '</ul>' : '<p class="small muted">自分の担当は、今はない。</p>');
    } else h += '<p class="small muted">まだない。上の欄に、最初の1つを書く。</p>';
    h += doneBox(done, 't') + '</section>';
    // メンバーの今週
    var nx = S.project && H.nextSession(), pre = (nx && nx.pre) || [];
    h += '<section class="card"><h2>メンバーの今週</h2><ul class="list">' + S.mates.map(function (m) {
      var dn = pre.filter(function (id) { return m.done.indexOf(id) >= 0; }).length, dots = '';
      for (var i = 0; i < 3; i++) dots += '<i' + (i < m.days.length ? ' class="on"' : '') + '></i>';
      return '<li><span class="grow">' + esc(m.name) + (m.id === S.user.id ? ' <span class="small muted">（自分）</span>' : '') + '</span>' +
        '<span class="dots" title="今週の学習日">' + dots + '</span><span class="small muted num" style="min-width:74px;text-align:right">' + (pre.length ? '事前 ' + dn + '/' + pre.length : '学習 ' + m.days.length + '日') + '</span></li>';
    }).join('') + '</ul><p class="small muted">点は、今週カードを学んだ日の数（めやす3日）。' + (pre.length ? '「事前」は、' + esc(nx.label) + 'の事前カード。' : '') + '</p></section>';
    // 回ごとの記録
    if (S.project) {
      h += '<section class="card"><h2>回ごとの、チームの記録</h2><div class="list">' + H.sessions().filter(function (s) { return s.date && s.date <= t || (nx && s.key === nx.key); }).map(function (s) {
        var n = S.teamNotes[s.key];
        return '<a class="item" href="#session-' + esc(s.key) + '"><span class="cid">' + esc(s.label) + '</span><span class="grow t">' + esc(s.title) + '</span>' + (n && n.body ? '<span class="chip ok">記録あり</span>' : '<span class="chip">まだ</span>') + '</a>';
      }).join('') + '</div></section>';
    }
    return h;
  };
  ZO.acts.tkmine = function (el) { ZO.keep.tmine = el.getAttribute('data-on') === '1'; H.render(); };
  ZO.acts.pedit = function (el) { ZO.ui.pedit = el.getAttribute('data-on') === '1'; if (!ZO.ui.pedit) H.fclear('plan-'); H.render(); };
  ZO.acts.pcopy = function () { var pv = ZO.S.teamPlanPrev || {}; ZO.keep.f['plan-goal'] = pv.goal || ''; ZO.keep.f['plan-next'] = pv.next || ''; ZO.keep.f['plan-ask'] = ''; H.render(); };
  ZO.forms.plan = function (f) {
    if (!(f.goal.value.trim() || f.next.value.trim() || f.ask.value.trim())) { H.toast('ねらいを1文、書いてください。'); f.goal.focus(); return; }
    store.saveTeamPlan(f.goal.value, f.next.value, f.ask.value).then(function (p) { ZO.S.teamPlan = p; ZO.ui.pedit = false; H.fclear('plan-'); H.toast('保存しました。'); H.render(); }, H.fail);
  };

  // ---------- 運営への声・点検メモ ----------
  function screenName() {
    var r = ZO.route || H.home(), n = r.split('-')[0], arg = r.slice(n.length + 1);
    var base = { today: '今日', team: 'チーム', project: '案件', daizen: '大全', me: '自分', help: '使い方', admin: '運営', client: '進み具合', person: '個人の記録' }[n] || r;
    if (n === 'card') { var u = ZO.ui.card; return 'カード ' + arg + ' ' + H.info(arg).name + (u ? '（' + ['場面', '先に解く', '型', '書く', 'くらべる'][u.step] + '）' : ''); }
    if (n === 'recall') return '思い出す一問 ' + arg;
    if (n === 'session') { var s = H.sessions().filter(function (x) { return x.key === arg; })[0]; return '回 ' + (s ? s.label : arg); }
    if (n === 'admin' && arg) return '運営 ' + ({ queue: '見直し', roster: '名簿', config: '設定', voice: '届いた声' }[arg] || arg);
    if (n === 'daizen' && arg) return '大全 ' + arg;
    return base;
  }
  ZO.acts.voiceOpen = function (el) { ZO.ui.sheet = 'voiceSheet'; ZO.ui.vkind = el.getAttribute('data-kind') || 'voice'; ZO.ui.vscreen = screenName(); H.render(); var x = document.getElementById('vo-body'); if (x) x.focus(); };
  ZO.acts.voiceClose = function () { ZO.ui.sheet = null; H.render(); };
  P.voiceSheet = function () {
    var rv = ZO.ui.vkind === 'review';
    return '<div class="sheet-in" role="dialog" aria-modal="true" aria-label="' + (rv ? '点検メモ' : '運営に伝える') + '"><div class="row"><h2 class="grow">' + (rv ? '点検メモ' : '運営に伝える') + '</h2><button class="btn sm ghost" data-act="voiceClose">とじる</button></div>' +
      '<p class="small muted">今の画面：' + esc(ZO.ui.vscreen || '') + '。' + (rv ? '気づいたことを、1つずつ短く送る。例：言葉が分かりにくい、押す場所が分からない、こう直すとよい。' : '使いにくい所、まちがい、分からない所を、そのまま書く。') + '</p>' +
      '<form class="stack" data-form="voice"><textarea id="vo-body" name="body" maxlength="2000" style="min-height:120px" aria-label="伝えること" data-input="fkeep" data-k="voice" placeholder="どの場面で、何が起きたか。どうなるとよいか。">' + esc(H.fv('voice')) + '</textarea>' +
      '<button class="btn full">送る</button></form></div>';
  };
  ZO.forms.voice = function (f) {
    var b = f.body.value.trim();
    if (!b) { H.toast('ひとこと書いてください。'); return; }
    store.sendVoice(b, (ZO.ui.vscreen || '').slice(0, 80), ZO.ui.vkind || 'voice').then(function () {
      H.fclear('voice'); ZO.ui.sheet = null; delete ZO.data.myvoices; delete ZO.data.voices; H.toast('送りました。ありがとうございます。'); H.render();
    }, H.fail);
  };

  // ---------- 使い方 ----------
  ZO.views.help = function () {
    var sec = function (t, body) { return '<section class="card"><h2>' + t + '</h2>' + body + '</section>'; };
    var ol = function (a) { return '<ol class="steps">' + a.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol>'; };
    var client = ZO.S.user.role === 'client';
    return H.backLink('me') + '<div class="plain"><h1>使い方</h1><p class="muted">ゼロワンOSは、仕事の「型」を、1枚7分のカードで身につける場所。型は、うまくいくやり方を、だれでも同じ手順でできる形にしたもの。</p></div>' +
      sec('1枚のカードの流れ', ol([
        '<b>場面</b>　仕事でよくある、困った場面を読む。',
        '<b>先に解く</b>　4つから答えをえらび、自信の目盛りもえらぶ。まちがえてよい。先に考えると、型が残りやすい。',
        '<b>型</b>　3つの要点と見本を読む。今の案件での使いどころと、AIと一緒にやる方法も出る。',
        '<b>書く</b>　自分の仕事に当てはめて、20字以上で書く。3つの点を自分で確かめてから出す。書きかけは、端末に残る。',
        '<b>くらべる</b>　出すと、模範の答え、別解、仲間の答えが見られる。'])) +
      sec('出したあと', '<ul class="plain small"><li>・運営が読んで、「確認ずみ」か「もう一歩」を返す。コメントは「今日」に出る。全部に返事がつくとは限らない。</li><li>・「もう一歩」が返ったら、コメントを読んで書き直し、もう一度出す。</li><li>・3日後に、「今日」へ「思い出す一問」が出る。何も見ないで思い出すと、身につく。</li></ul>') +
      sec('レベル', '<dl class="kv"><dt>Lv1・Lv2</dt><dd>基本。カードで学び、自分の言葉で書いて出す。</dd><dt>Lv3</dt><dd>ひとり立ち。回で実際に作ったものを見て、運営が認定する。</dd><dt>上級</dt><dd>実際の仕事での役割と成果で確かめる（準備中）。</dd></dl>') +
      (client ? '' : sec('5つの画面', '<dl class="kv"><dt>今日</dt><dd>今やる1枚、返事、自分のやること。まず、ここを開く。</dd><dt>チーム</dt><dd>今週のねらいと、チームのやること。自分たちで決めて書く。</dd><dt>案件</dt><dd>回の流れ、宿題、守ること。</dd><dt>大全</dt><dd>144枚のスキルの地図。気になる型を、先に学んでもよい。</dd><dt>自分</dt><dd>進み、自信の目盛り、提出したカード。</dd></dl>') +
      sec('自分とチームで決める', '<ul class="plain small"><li>・「今日」の「自分のやること」に、自分で決めたやることを書く。宿題を、自分の作業に分けて書くのもよい。</li><li>・「チーム」に、今週のねらい、次の一歩、やること（担当と期限）を書く。だれが書いてもよい。</li><li>・運営に聞きたいことを「チーム」に書くと、運営の画面に出る。</li><li>・カードを出したあと、「この型を、次にどこで使うか」を1つ決めると、やることに足せる。</li></ul>')) +
      sec('困ったとき', '<ul class="plain small"><li>・パスワードを忘れた：運営に再設定コードを出してもらい、「はじめての方」から登録し直す。IDは前のまま。</li><li>・まちがいや、使いにくい所を見つけた：「自分」の「運営に伝える」から送る。</li><li>・スマホで毎日使う：ブラウザのメニューから「ホーム画面に追加」をえらぶと、アプリのように開ける。</li></ul>');
  };
})();
