// ゼロワンOS 画面（4）スキル大全：六角形の地図、領域ごとの階段、場面からさがす
(function () {
  'use strict';
  var ZO = window.ZO, H = ZO.h, esc = H.esc;
  // 領域のひとこと（パックで足した領域は、名前だけ出す）
  var LEAD = {
    A: '頼まれたことを、約束どおりに、気持ちよく進める力。ほかの5つの領域は、この上に積む。',
    B: '答えるべき問いを立て、仮の答えを持ち、数字で判断する力。',
    C: '自分で調べ、人に聞き、データと会社を読んで、事実を集める力。',
    D: '書く、話す、場を動かす。考えたことを、相手が動ける形で届ける力。',
    E: 'AIに任せ、出てきたものを確かめ、仕組みにして届ける力。',
    F: '案件を進め、売り、お金と決まりを扱い、チームと事業を動かす力。'
  };
  // カード1枚の状態： done 提出ずみ（または認定）／ doing 学習中 ／ open 今学べる ／ lock 準備中
  function stat(id) {
    var p = ZO.S.progress[id], pj = ZO.S.project || {};
    if (H.isDone(p) || (p && p.lv3)) return 'done';
    if (!H.body(id)) return (pj.lv3 && pj.lv3[id]) ? 'lv3' : 'lock';
    return p && p.quizPick != null ? 'doing' : 'open';
  }
  var WORD = { done: '提出ずみ', doing: '学習中', open: '今学べる', lock: '準備中', lv3: '回で認定' };
  function count(d) {
    var c = { done: 0, open: 0, all: d.cards.length };
    d.cards.forEach(function (x) { var s = stat(x.id); if (s === 'done') c.done++; if (H.body(x.id)) c.open++; });
    return c;
  }

  // ---------- 六角形の地図（山を真上から見た形。外側のふもとが Lv1、まん中の頂上が上級） ----------
  var CX = 180, CY = 176, R = 120, FR = [0.93, 0.805, 0.68, 0.555, 0.43, 0.305];
  var pt = function (ang, r) { var a = ang * Math.PI / 180; return [CX + r * Math.cos(a), CY + r * Math.sin(a)]; };
  var f1 = function (n) { return Math.round(n * 10) / 10; };
  function hexMap(sel) {
    var doms = H.CAT.domains.slice(0, 6), next = H.nextCard(), nid = next && next.id, s = '';
    doms.forEach(function (d, i) {
      var mid = -90 + i * 60, v1 = pt(mid - 30, R), v2 = pt(mid + 30, R), on = d.id === sel, c = count(d);
      s += '<polygon class="sec' + (on ? ' on' : '') + '" data-act="dzdom" data-d="' + esc(d.id) + '" points="' + CX + ',' + CY + ' ' + f1(v1[0]) + ',' + f1(v1[1]) + ' ' + f1(v2[0]) + ',' + f1(v2[1]) + '"></polygon>';
      // 領域の名前（辺の外側）
      var lp = pt(mid, R * 0.866 + (i % 3 === 0 ? 0 : 11)), anchor = i === 0 || i === 3 ? 'middle' : i < 3 ? 'start' : 'end';
      var ly = i === 0 ? lp[1] - 22 : i === 3 ? lp[1] + 20 : lp[1] - 2;
      s += '<g class="lab' + (on ? ' on' : '') + '" data-act="dzdom" data-d="' + esc(d.id) + '"><text x="' + f1(lp[0]) + '" y="' + f1(ly) + '" text-anchor="' + anchor + '" class="nm">' + esc(d.id + ' ' + d.name) + '</text>' +
        '<text x="' + f1(lp[0]) + '" y="' + f1(ly + 13) + '" text-anchor="' + anchor + '" class="ct">' + c.done + ' / ' + c.all + '</text></g>';
    });
    // 段の境目（Lv1｜Lv2｜Lv3｜上級）
    [0.7425, 0.4925, 0.3675].forEach(function (f) {
      var ps = []; for (var k = 0; k < 6; k++) { var p = pt(-120 + k * 60, R * f); ps.push(f1(p[0]) + ',' + f1(p[1])); }
      s += '<polygon class="ring" points="' + ps.join(' ') + '"></polygon>';
    });
    // 144枚の点
    doms.forEach(function (d, i) {
      var mid = -90 + i * 60, v1 = pt(mid - 30, R), v2 = pt(mid + 30, R);
      for (var si = 0; si < 4; si++) for (var n = 0; n < 6; n++) {
        var c = d.cards[si * 6 + n]; if (!c) continue;
        var f = FR[n], t = 0.14 + si * 0.24;
        var x = CX + f * ((v1[0] - CX) + t * (v2[0] - v1[0])), y = CY + f * ((v1[1] - CY) + t * (v2[1] - v1[1])), st = stat(c.id);
        s += '<circle class="dot ' + st + (c.id === nid ? ' nx' : '') + '" data-act="dzdom" data-d="' + esc(d.id) + '" cx="' + f1(x) + '" cy="' + f1(y) + '" r="' + f1(2.6 + 2.4 * f) + '" data-tip="' + esc(c.id + ' ' + c.name + '\n' + H.lv(c.id) + '・' + WORD[st]) + '"></circle>';
      }
    });
    var total = 0; doms.forEach(function (d) { total += count(d).done; });
    s += '<circle class="hub" cx="' + CX + '" cy="' + CY + '" r="23"></circle><text class="hubn" x="' + CX + '" y="' + (CY + 2) + '" text-anchor="middle">' + total + '</text><text class="hubl" x="' + CX + '" y="' + (CY + 13) + '" text-anchor="middle">枚</text>';
    return '<svg class="hex" viewBox="0 34 360 290" role="img" aria-label="スキル大全の地図。6つの領域と、144枚のカードの進み。提出ずみは' + total + '枚。">' + s + '</svg>';
  }

  // ---------- 領域ごとの階段（下が Lv1、上が上級。たての列が科目） ----------
  function ladder(d) {
    var c = count(d), next = H.nextCard(), nid = next && next.id;
    var h = '<section class="card" id="dz-ladder"><div class="row"><h2 class="grow"><span class="num">' + esc(d.id) + '</span> ' + esc(d.name) + '</h2><span class="small muted">済み <span class="num">' + c.done + '</span>・今学べる <span class="num">' + c.open + '</span>・全 <span class="num">' + c.all + '</span></span></div>' +
      (LEAD[d.id] ? '<p class="small">' + LEAD[d.id] + '</p>' : '');
    h += '<div class="ladder"><span></span>' + d.subs.map(function (sn) { return '<span class="lh">' + esc(sn) + '</span>'; }).join('');
    for (var n = 5; n >= 0; n--) {
      if (n === 5) h += '<span class="ll" style="grid-row:2">上級</span>'; else if (n === 4) h += '<span class="ll" style="grid-row:3">Lv3</span>'; else if (n === 3) h += '<span class="ll" style="grid-row:4 / span 2">Lv2</span>'; else if (n === 1) h += '<span class="ll" style="grid-row:6 / span 2">Lv1</span>';
      for (var si = 0; si < d.subs.length; si++) {
        var card = d.cards[si * 6 + n];
        if (!card) { h += '<span></span>'; continue; }
        var st = stat(card.id), inner = '<span class="id">' + esc(card.id) + (st === 'done' ? ' ✓' : '') + '</span><span class="nm">' + esc(card.name) + '</span>' + (st === 'lv3' ? '<span class="tag">回で認定</span>' : '');
        var cls = 'rung ' + st + (card.id === nid ? ' nx' : ''), col = ' style="grid-column:' + (si + 2) + ';grid-row:' + (7 - n) + '"';
        h += H.body(card.id) ? '<a class="' + cls + '" href="#card-' + esc(card.id) + '"' + col + '>' + inner + '</a>' : '<button class="' + cls + '" data-act="tileInfo" data-id="' + esc(card.id) + '"' + col + '>' + inner + '</button>';
      }
    }
    return h + '</div><div class="legend"><span><i class="lg done"></i>提出ずみ・認定</span><span><i class="lg doing"></i>学習中</span><span><i class="lg open"></i>今学べる</span><span><i class="lg lv3"></i>回で認定</span><span><i class="lg lock"></i>準備中</span></div>' +
      '<p class="small muted">たての列が科目。下の段から上へ登る。Lv3は、回で実際に作ったものを見て、運営が認定する。</p></section>';
  }

  ZO.views.daizen = function (arg) {
    var S = ZO.S, prog = S.progress, K = ZO.keep, doms = H.CAT.domains;
    if (arg && ZO.ui.dzArg !== arg && doms.some(function (d) { return d.id === arg; })) { K.dz = arg; K.dzTab = 'map'; }
    ZO.ui.dzArg = arg || '';
    var next = H.nextCard();
    if (!K.dz || !doms.some(function (d) { return d.id === K.dz; })) K.dz = next ? H.info(next.id).dom : doms[0].id;
    var tab = K.dzTab || 'map', open = 0, done = 0;
    Object.keys(H.INFO).forEach(function (id) { if (H.body(id)) { open++; if (H.isDone(prog[id])) done++; } });
    var h = '<div class="plain"><h1>スキル大全</h1><p class="lead">仕事は、6つの動きの組み合わせでできている。約束どおりに動く。考える。調べる。伝える。AIに任せる。事業として回す。大全は、この6つを24の科目、144枚の型に分けた地図である。</p></div>';
    h += '<div class="filters" role="tablist">' + [['map', '地図で見る'], ['list', '今学べるカード'], ['scene', '困った場面から']].map(function (x) {
      return '<button role="tab" data-act="dztab" data-t="' + x[0] + '" aria-selected="' + (tab === x[0]) + '" aria-pressed="' + (tab === x[0]) + '">' + x[1] + '</button>';
    }).join('') + '</div>';
    if (tab === 'map') {
      var d = doms.filter(function (x) { return x.id === K.dz; })[0];
      h += '<section class="card mapcard">' + hexMap(K.dz) +
        '<p class="small center">六角形は、山を真上から見た地図。6つの面が、6つの領域。<br>外側のふもとが Lv1。内側へ登るほど段が上がり、まん中の頂上が上級。</p>' +
        '<div class="legend center"><span><i class="lg done"></i>提出ずみ</span><span><i class="lg doing"></i>学習中</span><span><i class="lg open"></i>今学べる</span><span><i class="lg lv3"></i>回で認定（Lv3）</span><span><i class="lg lock"></i>準備中</span></div>' +
        '<p class="small muted center">144枚のうち、今学べるのは <b class="num">' + open + '</b>枚。提出ずみは <b class="num">' + done + '</b>枚。回が進むごとに、学べるカードが増える。</p>' +
        (next ? '<a class="btn full" href="#' + (next.kind === 'recall' ? 'recall-' : 'card-') + esc(next.id) + '">次の1枚：' + esc(next.id + ' ' + H.info(next.id).name) + '</a>' : '') + '</section>';
      h += '<div class="domtabs" role="tablist" aria-label="領域をえらぶ">' + doms.map(function (x) {
        return '<button role="tab" data-act="dzdom" data-d="' + esc(x.id) + '" data-stay="1" aria-selected="' + (x.id === K.dz) + '" aria-pressed="' + (x.id === K.dz) + '"><b class="num">' + esc(x.id) + '</b>' + esc(x.short || x.name) + '</button>';
      }).join('') + '</div>' + ladder(d);
      h += '<section class="card why"><h2>なぜ、この144枚なのか</h2>' +
        '<div class="plain"><h3>仕事の全体を、6つでおおう</h3><p class="small">どんな職種の仕事も、頼まれて動き、考え、調べ、伝え、仕組みにし、事業として回す流れを通る。大全は、この流れに抜けが出ないように、6つの領域を置いた。営業でも、研究でも、起業でも、使うのは同じ6つである。</p></div>' +
        '<div class="plain"><h3>「知っている」ではなく、「できる」で数える</h3><p class="small">1枚は、1つの型。場面で先に解き、型を学び、自分の仕事に当てはめて書いて出す。出した答えは、仲間の答えと並び、運営が読む。レベル3は、実際に作ったものでしか認定されない。</p></div>' +
        '<div class="plain"><h3>AIがある前提で、作ってある</h3><p class="small">AIが作業を速くするほど、問いを立てる力、確かめる力、伝える力の差が、そのまま成果の差になる。だから「AI実装」を1つの領域に立て、どのカードにも「AIと一緒にやるなら」を入れた。</p></div>' +
        '<div class="plain"><h3>会社の中でも、ひとりでも通用する</h3><p class="small">どのカードにも「ひとりで仕事を受けるなら」がある。組織の中で働くときも、自分で仕事を受けるときも、同じ型が使える。</p></div>' +
        '<div class="plain"><h3>段を登る</h3><dl class="kv"><dt>Lv1・Lv2</dt><dd>基本（96枚）。カードで学び、自分の言葉で書いて出す。</dd><dt>Lv3</dt><dd>ひとり立ち（24枚）。実際に作ったものを見て、運営が認定する。</dd><dt>上級</dt><dd>実務で確かめた力（24枚）。実際の仕事での役割と成果で確かめる。</dd></dl></div></section>';
    } else if (tab === 'list') {
      var todo = [], fin = [];
      doms.forEach(function (x) { x.cards.forEach(function (c) { if (H.body(c.id)) (H.isDone(prog[c.id]) ? fin : todo).push(c.id); }); });
      h += '<section class="card"><div class="row"><h2 class="grow">まだ出していないカード</h2><span class="small muted num">' + todo.length + '枚</span></div>' +
        (todo.length ? '<div class="list">' + todo.map(function (id) { return H.cardRow(id, prog); }).join('') + '</div>' : '<p class="small muted">今学べるカードは、全部出してある。</p>') + '</section>';
      if (fin.length) h += '<section class="card"><div class="row"><h2 class="grow">提出ずみ</h2><span class="small muted num">' + fin.length + '枚</span></div><div class="list">' + fin.map(function (id) { return H.cardRow(id, prog); }).join('') + '</div></section>';
    } else {
      h += '<section class="card"><h2>困った場面からさがす</h2><p class="small muted">今の困りごとに近い場面をえらぶと、効くカードが3枚出る。青いカードは、今すぐ学べる。</p><ul class="list">' + H.CAT.scenes.map(function (sc) {
        return '<li><span class="grow">' + esc(sc.t) + '</span><span class="row wrap" style="gap:4px;justify-content:flex-end">' + sc.cards.map(function (id) {
          return H.body(id) ? '<a class="chip blue" href="#card-' + esc(id) + '" title="' + esc(H.info(id).name) + '">' + esc(id) + '</a>' : '<button class="chip" data-act="tileInfo" data-id="' + esc(id) + '">' + esc(id) + '</button>';
        }).join('') + '</span></li>';
      }).join('') + '</ul></section>';
    }
    return h;
  };
  ZO.acts.dztab = function (el) { ZO.keep.dzTab = el.getAttribute('data-t'); H.render(); };
  ZO.acts.dzdom = function (el) {
    ZO.keep.dz = el.getAttribute('data-d'); H.render();
    var x = document.getElementById('dz-ladder');
    if (x && !el.getAttribute('data-stay') && x.scrollIntoView) x.scrollIntoView({ behavior: (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) ? 'auto' : 'smooth', block: 'start' });
  };
  ZO.acts.tileInfo = function (el) {
    var id = el.getAttribute('data-id'), i = H.info(id), pj = ZO.S.project || {};
    H.toast(pj.lv3 && pj.lv3[id] ? i.name + '：レベル3。回で作ったものを見て、運営が認定する。' : i.name + '：' + i.desc + '（準備中）');
  };
})();
