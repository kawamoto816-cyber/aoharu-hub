// ゼロワンOS スキルアセットの受け口（レジストリ）
//  - カードは「パック」単位で足す：ZO_SKILLS.register({ id, title, version, cards: {...}, catalog? })
//  - 中身の形は ZO_SKILLS.validate で点検する（tools/build.js も同じ点検を使う）
//  - 判定のしかた（自己点検・運営・AI）は「判定役」として足せる：ZO_SKILLS.registerAssessor(name, def)
//  くわしくは docs/skill-assets.md
(function (root) {
  'use strict';
  var FORMAT = 1;
  var packs = [];
  var assessors = {};
  var cards = root.ZO_CARDS = root.ZO_CARDS || {};

  // ---------- カードの形の点検 ----------
  // 必須：scene, quiz(4択), kata(3点+見本), ai, solo, task(問い+自己点検3つ+模範+別解), recall
  // 任意：level, tags, blocks（追加の読みもの）, rubric（AIや運営が見る観点）, assess（使う判定役）
  function validate(id, c) {
    var e = [], str = function (v) { return typeof v === 'string' && v.trim().length > 0; };
    if (!/^[A-Z][0-9A-Za-z-]{1,15}$/.test(id)) e.push('idの形がちがう（英大文字1字＋英数字とハイフン、16字まで）');
    if (!c || typeof c !== 'object') return e.concat(['中身がない']);
    if (!str(c.scene)) e.push('scene がない');
    var q = c.quiz;
    if (!q || !str(q.q) || !Array.isArray(q.opts) || q.opts.length !== 4 || !q.opts.every(str) || !(q.ans >= 0 && q.ans < 4) || !str(q.why)) e.push('quiz（問い・4択・答え・理由）');
    var k = c.kata;
    if (!k || !str(k.name) || !Array.isArray(k.points) || k.points.length !== 3 || !k.points.every(str) || !str(k.ex)) e.push('kata（名前・3つの要点・見本）');
    if (!str(c.ai)) e.push('ai がない');
    if (!str(c.solo)) e.push('solo がない');
    var t = c.task;
    if (!t || !str(t.q) || !Array.isArray(t.checks) || t.checks.length !== 3 || !t.checks.every(str) || !str(t.model) || !str(t.alt)) e.push('task（問い・自己点検3つ・模範・別解）');
    if (!c.recall || !str(c.recall.q) || !str(c.recall.a)) e.push('recall（思い出す一問）');
    if (c.blocks != null && (!Array.isArray(c.blocks) || !c.blocks.every(function (b) { return b && str(b.label) && str(b.text) && (b.step == null || b.step === 'kata' || b.step === 'model'); })))
      e.push('blocks は [{label, text, step?:"kata"|"model"}] の形');
    if (c.rubric != null && (!Array.isArray(c.rubric) || !c.rubric.length || !c.rubric.every(function (r) { return r && str(r.point) && (r.weight == null || r.weight > 0); })))
      e.push('rubric は [{point, weight?}] の形');
    if (c.assess != null && (!Array.isArray(c.assess) || !c.assess.every(str))) e.push('assess は判定役の名前の配列');
    return e;
  }

  // ---------- パックの登録 ----------
  function register(pack) {
    if (!pack || typeof pack !== 'object' || typeof pack.id !== 'string' || !pack.cards) throw new Error('ZO_SKILLS: パックには id と cards が要る');
    if ((pack.format || FORMAT) > FORMAT) { warn(pack.id + ': このアプリより新しい形式のパック（format ' + pack.format + '）なので読みこまない'); return; }
    var errs = [];
    Object.keys(pack.cards).forEach(function (id) {
      var e = validate(id, pack.cards[id]);
      if (e.length) { errs.push(id + ': ' + e.join('、')); return; }
      if (cards[id] && cards[id].__pack !== pack.id) warn(id + ': パック ' + cards[id].__pack + ' のカードを ' + pack.id + ' で上書きした');
      var c = pack.cards[id];
      Object.defineProperty(c, '__pack', { value: pack.id, enumerable: false });
      cards[id] = c;
    });
    if (pack.catalog) extendCatalog(pack.catalog);
    packs.push({ id: pack.id, title: pack.title || pack.id, version: pack.version || 1, count: Object.keys(pack.cards).length, errors: errs });
    if (errs.length) warn(pack.id + ' に形のちがうカードがあり、読みこまなかった：\n' + errs.join('\n'));
  }

  // 大全にない領域やカードを足す（例：AIエージェント領域）。既存の名前は上書きしない
  function extendCatalog(add) {
    var cat = root.ZO_CATALOG = root.ZO_CATALOG || { domains: [] };
    (add.domains || []).forEach(function (d) {
      var cur = cat.domains.filter(function (x) { return x.id === d.id; })[0];
      if (!cur) { cat.domains.push({ id: d.id, name: d.name, short: d.short || d.name, subs: d.subs || [], cards: (d.cards || []).slice() }); return; }
      (d.cards || []).forEach(function (c) { if (!cur.cards.some(function (x) { return x.id === c.id; })) cur.cards.push(c); });
    });
  }

  // ---------- 判定役 ----------
  // def = { label, ready(ctx) -> bool, run(ctx) -> Promise<{verdict:'pass'|'retry', score?, points?:[{point, ok, note}], feedback}> }
  // ctx = { cardId, card, progress, settings, config, store }
  function registerAssessor(name, def) {
    if (!/^[a-z][a-z0-9_]{1,20}$/.test(name) || !def || typeof def.ready !== 'function') throw new Error('ZO_SKILLS: 判定役の形がちがう');
    assessors[name] = def;
  }
  // カードが使う判定役（既定は self と staff。カードの assess で足せる。設定と接続先がそろったものだけ動く）
  function assessorsFor(card) {
    var names = (card && card.assess) || ['self', 'staff', 'ai'];
    return names.filter(function (n) { return assessors[n]; }).map(function (n) { return { name: n, def: assessors[n] }; });
  }

  // 組みこみの判定役
  registerAssessor('self', { label: '自分で確かめる', builtin: true, ready: function () { return true; } });
  registerAssessor('staff', { label: '運営の見直し', builtin: true, ready: function () { return true; } });
  // AIの見立て：接続先（config.aiReviewUrl）と設定（ai_review）の両方がそろったときだけ動く。今は未接続
  registerAssessor('ai', {
    label: 'AIの見立て',
    ready: function (ctx) { return !!(ctx.config && ctx.config.aiReviewUrl) && !!(ctx.settings && ctx.settings.ai_review === true); },
    run: function (ctx) { return ctx.store.aiReview(ctx.cardId); }
  });

  function warn(m) { if (root.console && root.console.warn) root.console.warn('[ゼロワンOS] ' + m); }

  root.ZO_SKILLS = {
    FORMAT: FORMAT, register: register, validate: validate, extendCatalog: extendCatalog,
    registerAssessor: registerAssessor, assessorsFor: assessorsFor,
    assessor: function (n) { return assessors[n] || null; },
    packs: function () { return packs.slice(); }
  };
})(typeof window !== 'undefined' ? window : globalThis);
