// ゼロワンOS データの出し入れ
//  - 本番: Supabase の関数（RPC）を fetch で呼ぶ。画面のキー（anon）だけを使う
//  - デモ: ブラウザの中の見本データ（window.ZO_DEMO_DB）を使う。何も保存しない
(function () {
  'use strict';
  var cfg = window.ZO_CONFIG || {};
  var err = function (code) { var e = new Error(code); e.code = code; return e; };
  var mem = {};
  var ls = {
    get: function (k) { var v = null; try { v = localStorage.getItem(k); } catch (e) {} return v == null ? (mem[k] || null) : v; },
    set: function (k, v) { mem[k] = v; try { localStorage.setItem(k, v); } catch (e) {} },
    del: function (k) { delete mem[k]; try { localStorage.removeItem(k); } catch (e) {} }
  };
  var clone = function (o) { return JSON.parse(JSON.stringify(o)); };

  // ---------- 本番（Supabase RPC） ----------
  function remote() {
    var base = String(cfg.url || '').replace(/\/+$/, '');
    var key = cfg.anonKey || '';
    var TK = 'zo_token';
    function rpc(fn, args) {
      return fetch(base + '/rest/v1/rpc/' + fn, {
        method: 'POST',
        headers: key ? { 'Content-Type': 'application/json', apikey: key, Authorization: 'Bearer ' + key } : { 'Content-Type': 'application/json' },
        body: JSON.stringify(args || {})
      }).then(function (res) {
        return res.text().then(function (t) {
          var data = null; try { data = t ? JSON.parse(t) : null; } catch (e) {}
          if (!res.ok) {
            var m = (data && data.message) || '';
            var c = (m.match(/ZO_[A-Z]+/) || [])[0] || 'ZO_NET';
            if (c === 'ZO_AUTH') ls.del(TK);
            throw err(c);
          }
          if (data && data.error) throw err(data.error);
          return data;
        });
      }, function () { throw err('ZO_NET'); });
    }
    var tk = function () { return ls.get(TK); };
    var auth = function (fn, args) { args = args || {}; args.p_token = tk(); return rpc(fn, args); };
    var keep = function (r) { ls.set(TK, r.token); return r.state; };
    return {
      mode: 'remote',
      hasSession: function () { return !!tk(); },
      join: function (invite, loginId, password, name) { return rpc('zo_join', { p_invite: invite, p_login_id: loginId, p_password: password, p_name: name || null }).then(keep); },
      login: function (loginId, password) { return rpc('zo_login', { p_login_id: loginId, p_password: password }).then(keep); },
      logout: function () { var t = tk(); ls.del(TK); return t ? rpc('zo_logout', { p_token: t }).catch(function () {}) : Promise.resolve(); },
      changePassword: function (o, n) { return auth('zo_change_password', { p_old: o, p_new: n }); },
      state: function () { return auth('zo_state'); },
      saveCard: function (id, patch) { return auth('zo_save_card', { p_card_id: id, p_patch: patch }); },
      setCheck: function (item, scope, done, note) { return auth('zo_set_check', { p_item_id: item, p_scope: scope, p_done: !!done, p_note: note == null ? null : note }); },
      saveTeamNote: function (k, body) { return auth('zo_save_team_note', { p_key: k, p_body: body }); },
      peers: function (id) { return auth('zo_peers', { p_card_id: id }).then(function (r) { return r.peers; }); },
      kudos: function (id, to) { return auth('zo_kudos', { p_card_id: id, p_to: to }); },
      adminOverview: function () { return auth('zo_admin_overview'); },
      adminQueue: function (all) { return auth('zo_admin_queue', { p_all: !!all }).then(function (r) { return r.items; }); },
      adminPerson: function (uid) { return auth('zo_admin_person', { p_user_id: uid }); },
      adminReview: function (uid, id, status, comment) { return auth('zo_admin_review', { p_user_id: uid, p_card_id: id, p_status: status, p_comment: comment || null }); },
      adminLv3: function (uid, id, pass) { return auth('zo_admin_lv3', { p_user_id: uid, p_card_id: id, p_pass: !!pass }); },
      adminAddMembers: function (rows) { return auth('zo_admin_add_members', { p_rows: rows }).then(function (r) { return r.users; }); },
      adminUpdateUser: function (uid, patch) { return auth('zo_admin_update_user', { p_user_id: uid, p_patch: patch }); },
      adminResetUser: function (uid) { return auth('zo_admin_reset_user', { p_user_id: uid }); },
      adminDeleteUser: function (uid) { return auth('zo_admin_delete_user', { p_user_id: uid }); },
      adminSaveTeam: function (name, id) { return auth('zo_admin_save_team', { p_name: name, p_id: id || null }); },
      adminDeleteTeam: function (id) { return auth('zo_admin_delete_team', { p_team_id: id }); },
      adminSetSetting: function (k, v) { return auth('zo_admin_set_setting', { p_key: k, p_value: v }); },
      adminSetProject: function (p) { return auth('zo_admin_set_project', { p_project: p }); },
      clientOverview: function () { return auth('zo_client_overview'); },
      // AIの見立て：接続先（config.aiReviewUrl）に、ログインのしるしとカードのidだけを送る。答えの本文は送らない
      // （接続先が、service_role のキーで zo_svc_submission を呼んで本文を取り、zo_svc_record_assessment で結果を書く）
      aiReview: function (id) {
        if (!cfg.aiReviewUrl) return Promise.reject(err('ZO_FORBIDDEN'));
        return fetch(cfg.aiReviewUrl, { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: key, Authorization: 'Bearer ' + key },
          body: JSON.stringify({ token: tk(), cardId: id }) })
          .then(function (res) { return res.json().catch(function () { return {}; }).then(function (d) { if (!res.ok) throw err((d && d.code) || 'ZO_NET'); return d; }); },
            function () { throw err('ZO_NET'); });
      }
    };
  }

  // ---------- デモ（見本データ。本番の関数と同じ動きをブラウザの中でまねる） ----------
  function local() {
    var db = window.ZO_DEMO_DB;
    var me = null;
    var seq = 1000;
    var today = function () { return db.today; };
    var now = function () { return db.today + 'T12:00:00+09:00'; };
    var addDays = function (d, n) { var t = new Date(d + 'T00:00:00Z'); t.setUTCDate(t.getUTCDate() + n); return t.toISOString().slice(0, 10); };
    var monday = function (d) { var t = new Date(d + 'T00:00:00Z'); return addDays(d, -((t.getUTCDay() + 6) % 7)); };
    var U = function (id) { return db.users.filter(function (u) { return u.id === id; })[0]; };
    var need = function (roles) {
      var u = U(me);
      if (!u || u.status !== 'active') throw err('ZO_AUTH');
      if (roles && roles.indexOf(u.role) < 0) throw err('ZO_FORBIDDEN');
      return u;
    };
    var prow = function (uid, cid, make) {
      var p = db.progress.filter(function (x) { return x.u === uid && x.c === cid; })[0];
      if (!p && make) { p = { u: uid, c: cid, lv3: false, recallStage: 0 }; db.progress.push(p); }
      return p;
    };
    var nn = function (v) { return v === undefined ? null : v; };
    var pj = function (p) {
      return { quizPick: nn(p.quizPick), quizCorrect: nn(p.quizCorrect), conf: nn(p.conf), answer: nn(p.answer), checks: nn(p.checks),
        submittedAt: nn(p.sub), review: nn(p.rev), comment: nn(p.comment), lv3: !!p.lv3, recallDue: nn(p.recallDue), recallStage: p.recallStage || 0, assessments: p.assessments || {}, updatedAt: nn(p.at) };
    };
    var students = function () { return db.users.filter(function (x) { return x.role === 'student' && x.status !== 'disabled'; }); };
    var obj = function (pairs) { var o = {}; pairs.forEach(function (p) { o[p[0]] = p[1]; }); return o; };
    var invite = function () {
      var a = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', r = '';
      for (var i = 0; i < 10; i++) r += a[Math.floor(Math.random() * 32)];
      return r.slice(0, 5) + '-' + r.slice(5);
    };
    function state() {
      var u = need(), wk = monday(today());
      return {
        today: today(),
        user: { id: u.id, loginId: u.loginId, name: u.name, role: u.role, teamId: u.teamId || null },
        team: u.teamId ? db.teams.filter(function (t) { return t.id === u.teamId; }).map(function (t) { return { id: t.id, name: t.name }; })[0] : null,
        mates: u.teamId ? students().filter(function (m) { return m.teamId === u.teamId; }).map(function (m) {
          return { id: m.id, name: m.name,
            days: db.activity.filter(function (a) { return a.u === m.id && a.d >= wk; }).map(function (a) { return a.d; }).sort(),
            done: db.progress.filter(function (p) { return p.u === m.id && p.sub; }).map(function (p) { return p.c; }) };
        }) : [],
        project: db.project, settings: db.settings,
        progress: obj(db.progress.filter(function (p) { return p.u === u.id; }).map(function (p) { return [p.c, pj(p)]; })),
        checks: obj(db.checks.filter(function (c) { return c.s === 'u' && c.o === u.id; }).map(function (c) { return [c.i, { done: c.done, note: nn(c.note), at: c.at }]; })),
        teamChecks: obj(db.checks.filter(function (c) { return c.s === 't' && c.o === u.teamId; }).map(function (c) { return [c.i, { done: c.done, note: nn(c.note), at: c.at, by: c.by }]; })),
        teamNotes: obj(db.notes.filter(function (n) { return n.t === u.teamId; }).map(function (n) { return [n.k, { body: n.body, at: n.at, by: n.by }]; })),
        activity: db.activity.filter(function (a) { return a.u === u.id && a.d > addDays(today(), -70); }).map(function (a) { return a.d; }).sort()
      };
    }
    var api = {
      mode: 'demo',
      hasSession: function () { return !!me; },
      demoLogin: function (role) {
        var u = db.users.filter(function (x) { return x.role === role && x.status === 'active'; })[0];
        if (!u) throw err('ZO_LOGIN');
        me = u.id; return state();
      },
      join: function () { throw err('ZO_INVITE'); },
      login: function () { throw err('ZO_LOGIN'); },
      logout: function () { me = null; },
      changePassword: function () { return { ok: true }; },
      state: state,
      saveCard: function (id, patch) {
        var u = need(['student', 'staff', 'admin']), p = prow(u.id, id, true), d = today();
        if (patch.quiz && p.quizPick == null) { p.quizPick = patch.quiz.pick; p.quizCorrect = !!patch.quiz.correct; p.conf = Math.min(4, Math.max(1, patch.quiz.conf)); }
        if (patch.submit) {
          var ans = String(patch.submit.answer || '').trim();
          if (ans.length < 20 || ans.length > 4000) throw err('ZO_INPUT');
          if (!p.sub) p.recallDue = addDays(d, 3);
          p.answer = ans; p.checks = patch.submit.checks; p.sub = now(); p.rev = 'pending'; p.assessments = {};
        }
        if (patch.recall && p.recallDue) {
          var r = Math.min(3, Math.max(1, patch.recall.result));
          p.recallDue = (r === 1 || p.recallStage >= 1) ? null : addDays(d, 4);
          p.recallStage = (p.recallStage || 0) + 1; p.recallLast = r;
        }
        p.at = now();
        if (!db.activity.some(function (a) { return a.u === u.id && a.d === d; })) db.activity.push({ u: u.id, d: d });
        return { progress: pj(p), today: d };
      },
      setCheck: function (item, scope, done, note) {
        var u = need(['student', 'staff', 'admin']);
        if (scope === 't' && !u.teamId) throw err('ZO_NOTEAM');
        var o = scope === 't' ? u.teamId : u.id;
        var c = db.checks.filter(function (x) { return x.s === scope && x.o === o && x.i === item; })[0];
        if (!c) { c = { s: scope, o: o, i: item }; db.checks.push(c); }
        c.done = !!done; if (note != null) c.note = note; c.by = u.name; c.at = now();
        return { check: { done: c.done, note: nn(c.note), at: c.at, by: c.by } };
      },
      saveTeamNote: function (k, body) {
        var u = need(['student', 'staff', 'admin']);
        if (!u.teamId) throw err('ZO_NOTEAM');
        var n = db.notes.filter(function (x) { return x.t === u.teamId && x.k === k; })[0];
        if (!n) { n = { t: u.teamId, k: k }; db.notes.push(n); }
        n.body = body || ''; n.by = u.name; n.at = now();
        return { note: { body: n.body, at: n.at, by: n.by } };
      },
      peers: function (id) {
        var u = need();
        if (u.role === 'client' || (u.role === 'student' && db.settings.peer_answers === false)) return [];
        var mine = prow(u.id, id);
        if (u.role === 'student' && !(mine && mine.sub)) return [];
        var cnt = function (to) { return db.kudos.filter(function (k) { return k.t === to && k.c === id; }).length; };
        return db.progress.filter(function (p) { var x = U(p.u); return p.c === id && p.sub && p.u !== u.id && x && x.role === 'student' && x.status === 'active'; })
          .map(function (p) { return { uid: p.u, name: U(p.u).name, answer: p.answer, kudos: cnt(p.u), mine: db.kudos.some(function (k) { return k.f === u.id && k.t === p.u && k.c === id; }) }; })
          .sort(function (a, b) { return b.kudos - a.kudos; }).slice(0, 30);
      },
      kudos: function (id, to) {
        var u = need(['student', 'staff', 'admin']);
        if (to === u.id) throw err('ZO_FORBIDDEN');
        if (!db.kudos.some(function (k) { return k.f === u.id && k.t === to && k.c === id; })) db.kudos.push({ f: u.id, t: to, c: id });
        return { kudos: db.kudos.filter(function (k) { return k.t === to && k.c === id; }).length };
      },
      adminOverview: function () {
        var u = need(['admin', 'staff']);
        return {
          today: today(),
          users: db.users.map(function (x) { return { id: x.id, loginId: nn(x.loginId), name: x.name, role: x.role, teamId: x.teamId || null, status: x.status, invite: u.role === 'admin' ? nn(x.invite) : null, joinedAt: nn(x.joinedAt), lastSeen: nn(x.lastSeen) }; }),
          teams: db.teams,
          progress: db.progress.map(function (p) { return { u: p.u, c: p.c, qc: nn(p.quizCorrect), conf: nn(p.conf), sub: nn(p.sub), rev: nn(p.rev), lv3: !!p.lv3 }; }),
          checks: db.checks.map(function (c) { return { s: c.s, o: c.o, i: c.i, done: c.done }; }),
          activity: db.activity.filter(function (a) { return a.d > addDays(today(), -70); }),
          notes: db.notes.map(function (n) { return { t: n.t, k: n.k, body: n.body, at: n.at, by: n.by }; })
        };
      },
      adminQueue: function (all) {
        need(['admin', 'staff']);
        return db.progress.filter(function (p) { return p.sub && (all || p.rev === 'pending'); })
          .sort(function (a, b) { return a.sub < b.sub ? 1 : -1; }).slice(0, 300)
          .map(function (p) { var x = U(p.u); return { uid: p.u, name: x.name, teamId: x.teamId || null, cardId: p.c, answer: p.answer, checks: nn(p.checks), submittedAt: p.sub, review: p.rev, comment: nn(p.comment), assessments: p.assessments || {} }; });
      },
      adminPerson: function (uid) {
        need(['admin', 'staff']);
        return {
          progress: obj(db.progress.filter(function (p) { return p.u === uid; }).map(function (p) { return [p.c, pj(p)]; })),
          checks: obj(db.checks.filter(function (c) { return c.s === 'u' && c.o === uid; }).map(function (c) { return [c.i, { done: c.done, note: nn(c.note), at: c.at }]; })),
          activity: db.activity.filter(function (a) { return a.u === uid; }).map(function (a) { return a.d; }).sort()
        };
      },
      adminReview: function (uid, id, status, comment) {
        need(['admin', 'staff']);
        var p = prow(uid, id);
        if (!p || !p.sub) throw err('ZO_INPUT');
        p.rev = status; p.comment = (comment || '').trim() || null;
        return { ok: true };
      },
      adminLv3: function (uid, id, pass) { need(['admin', 'staff']); prow(uid, id, true).lv3 = !!pass; return { ok: true }; },
      adminAddMembers: function (rows) {
        need(['admin']);
        var res = [];
        rows.forEach(function (r) {
          var nm = String(r.name || '').trim().slice(0, 40); if (!nm) return;
          var tn = String(r.team || '').trim(), tid = null;
          if (tn) {
            var t = db.teams.filter(function (x) { return x.name === tn; })[0];
            if (!t) { t = { id: 't' + (++seq), name: tn, sort: db.teams.length + 1 }; db.teams.push(t); }
            tid = t.id;
          }
          var x = { id: 'u' + (++seq), name: nm, role: r.role || 'student', teamId: tid, status: 'invited', invite: invite() };
          db.users.push(x); res.push({ id: x.id, name: x.name, invite: x.invite });
        });
        return res;
      },
      adminUpdateUser: function (uid, patch) {
        need(['admin']);
        var t = U(uid); if (!t) throw err('ZO_INPUT');
        var admins = db.users.filter(function (x) { return x.role === 'admin' && x.status === 'active' && x.id !== uid; }).length;
        var nrole = patch.role || t.role, nstatus = patch.status || t.status;
        if (t.role === 'admin' && t.status === 'active' && (nrole !== 'admin' || nstatus !== 'active') && !admins) throw err('ZO_LASTADMIN');
        t.role = nrole; t.status = nstatus;
        if (patch.name && String(patch.name).trim()) t.name = String(patch.name).trim().slice(0, 40);
        if ('teamId' in patch) t.teamId = patch.teamId || null;
        return { ok: true };
      },
      adminResetUser: function (uid) {
        var u = need(['admin']); var t = U(uid);
        if (!t || uid === u.id || t.status === 'disabled') throw err('ZO_INPUT');
        t.invite = invite(); t.status = 'invited';
        return { invite: t.invite };
      },
      adminDeleteUser: function (uid) {
        need(['admin']); var t = U(uid);
        if (!t || t.joinedAt) throw err('ZO_INPUT');
        db.users = db.users.filter(function (x) { return x.id !== uid; });
        return { ok: true };
      },
      adminSaveTeam: function (name, id) {
        need(['admin']);
        var nm = String(name || '').trim().slice(0, 40); if (!nm) throw err('ZO_INPUT');
        if (db.teams.some(function (x) { return x.name === nm && x.id !== id; })) throw err('ZO_TAKEN');
        var t = id ? db.teams.filter(function (x) { return x.id === id; })[0] : null;
        if (t) t.name = nm; else { t = { id: 't' + (++seq), name: nm, sort: db.teams.length + 1 }; db.teams.push(t); }
        return { id: t.id };
      },
      adminDeleteTeam: function (id) {
        need(['admin']);
        db.teams = db.teams.filter(function (x) { return x.id !== id; });
        db.users.forEach(function (x) { if (x.teamId === id) x.teamId = null; });
        db.notes = db.notes.filter(function (n) { return n.t !== id; });
        db.checks = db.checks.filter(function (c) { return !(c.s === 't' && c.o === id); });
        return { ok: true };
      },
      adminSetSetting: function (k, v) { need(['admin']); if (['client_members', 'peer_answers', 'notice', 'ai_review'].indexOf(k) < 0) throw err('ZO_INPUT'); db.settings[k] = v; return { ok: true }; },
      aiReview: function () { throw err('ZO_FORBIDDEN'); },
      adminSetProject: function (p) { need(['admin']); db.project = p; return { ok: true }; },
      clientOverview: function () {
        var u = need(['client', 'admin', 'staff']), d = today(), st = students(), from7 = addDays(d, -7);
        var ids = obj(st.map(function (x) { return [x.id, x]; }));
        var act7 = function (list) { return list.filter(function (x) { return db.activity.some(function (a) { return a.u === x.id && a.d > from7; }); }).length; };
        var count = function (rows, keyOf) { var o = {}; rows.forEach(function (r) { var k = keyOf(r); o[k] = (o[k] || 0) + 1; }); return o; };
        var show = db.settings.client_members === true;
        var wk0 = monday(d), weeks = [];
        for (var g = 9; g >= 0; g--) {
          var w = addDays(wk0, -7 * g), w2 = addDays(w, 7);
          var set = {};
          db.activity.forEach(function (a) { if (ids[a.u] && a.d >= w && a.d < w2) set[a.u] = 1; });
          weeks.push({ w: w, active: Object.keys(set).length, subs: db.progress.filter(function (p) { return ids[p.u] && p.sub && p.sub.slice(0, 10) >= w && p.sub.slice(0, 10) < w2; }).length });
        }
        return {
          today: d, showMembers: show,
          totals: { members: st.length, joined: st.filter(function (x) { return x.status === 'active'; }).length, active7: act7(st),
            submitted: db.progress.filter(function (p) { return ids[p.u] && p.sub; }).length },
          teams: db.teams.map(function (t) {
            var ms = st.filter(function (x) { return x.teamId === t.id; }), mid = obj(ms.map(function (x) { return [x.id, 1]; }));
            return { id: t.id, name: t.name, n: ms.length, active7: act7(ms),
              done: count(db.progress.filter(function (p) { return mid[p.u] && p.sub; }), function (p) { return p.c; }),
              lv3: count(db.progress.filter(function (p) { return mid[p.u] && p.lv3; }), function (p) { return p.c; }),
              checks: count(db.checks.filter(function (c) { return c.s === 'u' && c.done && mid[c.o]; }), function (c) { return c.i; }),
              tchecks: db.checks.filter(function (c) { return c.s === 't' && c.o === t.id && c.done; }).map(function (c) { return c.i; }) };
          }),
          weeks: weeks,
          members: (show || u.role !== 'client') ? st.map(function (x) {
            var days = db.activity.filter(function (a) { return a.u === x.id; }).map(function (a) { return a.d; }).sort();
            return { name: x.name, teamId: x.teamId || null, done: db.progress.filter(function (p) { return p.u === x.id && p.sub; }).map(function (p) { return p.c; }),
              days7: days.filter(function (v) { return v > from7; }).length, last: days.length ? days[days.length - 1] : null };
          }) : null
        };
      }
    };
    // どの関数も、本番と同じく「約束（Promise）」で返し、返す値は写しにする
    Object.keys(api).forEach(function (k) {
      if (typeof api[k] !== 'function' || k === 'hasSession') return;
      var f = api[k];
      api[k] = function () {
        var a = arguments;
        return new Promise(function (ok, ng) {
          try { var r = f.apply(api, a); ok(r === undefined ? undefined : clone(r)); } catch (e) { ng(e); }
        });
      };
    });
    return api;
  }

  window.ZO_STORE = (cfg.mode === 'demo') ? local() : remote();
})();
