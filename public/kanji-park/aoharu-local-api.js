// 漢字パーク（アオハルラーンの学習付録）用：サーバーのかわりを、この端末の中だけでつとめる。
// もとの漢字パークは、ログインして /api/index.php（PHP）に得点を送る作りだった。
// 付録では登録もログインもしないので、その呼び出しをここで受けとめ、得点はブラウザの保存領域（localStorage）に記録する。
// 氏名・メールアドレスは扱わない。運営のサーバーへは何も送らない。
(function () {
  "use strict";
  var STORE_KEY = "aoharu_kanji_park_v1";
  var BACK_URL = "/learn/kanji";
  var GAME_KEYS = ["othello", "sumo", "memory", "slash", "puzzle", "aidojo"];
  var MAX_POINTS = 500000;
  var USER = { id: "aoharu-guest", organizationId: "aoharu", name: "ゲスト", email: "", role: "learner", cohortLabel: null, status: "active" };
  var ORG = { id: "aoharu", name: "アオハルラーン", code: "aoharu", labelOptions: [], sharedAiKeyConfigured: false, sharedAiKeyMaskedTail: null, status: "active" };

  // 保存の形：{ days: { "2027-01-05": { sumo: 120, othello: 40 } }, last: { at: ISO文字列, game: "sumo", score: 120 } }
  function load() {
    try {
      var v = JSON.parse(window.localStorage.getItem(STORE_KEY) || "null");
      if (v && typeof v === "object" && v.days && typeof v.days === "object") return v;
    } catch (e) { /* 読めないときは、まっさらから始める */ }
    return { days: {}, last: null };
  }
  function save(state) {
    try { window.localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) { /* 保存できない端末でも、遊ぶことはできる */ }
  }
  // 日付は、その端末の日付でくぎる（本体の成績表が、端末の日付で数えるため）
  function dayKey(d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function byScoreThenKey(a, b) { return b.score - a.score || (a.gameKey < b.gameKey ? -1 : a.gameKey > b.gameKey ? 1 : 0); }

  function progress() {
    var state = load();
    var dates = Object.keys(state.days).sort();
    var since = new Date(); since.setDate(since.getDate() - 6);
    var threshold = dayKey(since);
    var total = 0, activeDays = 0, dailyScores = {}, dailyBreakdown = {}, perGame = {};
    dates.forEach(function (date) {
      var games = state.days[date] || {}, sum = 0, list = [];
      Object.keys(games).forEach(function (key) {
        var s = Math.max(0, Math.floor(Number(games[key]) || 0));
        if (!s) return;
        sum += s; perGame[key] = (perGame[key] || 0) + s; list.push({ gameKey: key, score: s });
      });
      if (!sum) return;
      total += sum; dailyScores[date] = sum; dailyBreakdown[date] = list.sort(byScoreThenKey);
      if (date >= threshold) activeDays += 1;
    });
    var breakdown = Object.keys(perGame).map(function (key) { return { gameKey: key, score: perGame[key] }; }).sort(byScoreThenKey);
    var last = state.last;
    return {
      userId: USER.id,
      totalScore: total,
      activeDaysLast7: activeDays,
      lastPlayedAt: last ? last.at : null,
      lastPlayedGame: last ? last.game : null,
      lastPlayedScore: last ? last.score : 0,
      dailyScores: total ? dailyScores : [],
      scoreBreakdown: breakdown,
      dailyScoreBreakdown: total ? dailyBreakdown : [],
      labelRanking: [],
      cohortLabel: null
    };
  }

  function bootstrap() {
    return { ok: true, csrfToken: "local", currentUser: USER, organizations: [ORG], users: [], progressByUserId: [], myProgress: progress() };
  }
  function fail(message, status) { return { status: status || 400, body: { ok: false, message: message } }; }

  function addScore(body) {
    var raw = body ? body.score : 0;
    var score = typeof raw === "number" ? raw : (typeof raw === "string" && /^-?\d+$/.test(raw.trim()) ? parseInt(raw.trim(), 10) : NaN);
    if (!isFinite(score) || Math.floor(score) !== score) return fail("スコアは整数で送信してください。");
    if (score < 0) return fail("スコアは 0 以上にしてください。");
    if (score > MAX_POINTS) return fail("1回の学習で送信できる徳は " + MAX_POINTS + " までです。");
    var key = String((body && body.gameKey) || "").trim() || "unknown";
    if (key !== "unknown" && GAME_KEYS.indexOf(key) < 0) return fail("不正なゲーム識別子です。");
    if (score > 0) {
      var state = load(), now = new Date(), today = dayKey(now);
      var day = state.days[today] || (state.days[today] = {});
      day[key] = (Number(day[key]) || 0) + score;
      state.last = { at: now.toISOString(), game: key, score: score };
      save(state);
    }
    return { status: 200, body: { ok: true, progress: progress() } };
  }

  function handle(action, body) {
    switch (action) {
      case "health": return { status: 200, body: { ok: true, status: "healthy" } };
      case "bootstrap":
      case "login": return { status: 200, body: bootstrap() };
      case "addScore": return addScore(body);
      case "logout":
        // 付録にはログイン画面がないので、「もどる」ボタンとして働かせる。
        // 返事を返すとアプリがログイン画面に切りかえてしまうので、返さずにそのまま移動する
        window.location.href = BACK_URL;
        return null;
      case "callOrganizationGemini":
      case "callOrganizationGeminiStream": return fail("漢字博士は、いま準備中です。");
      default: return fail("この付録では使えない機能です。", 403);
    }
  }

  var realFetch = window.fetch ? window.fetch.bind(window) : null;
  window.fetch = function (input, init) {
    var url = typeof input === "string" ? input : (input && input.url) || "";
    if (url.indexOf("/api/index.php") < 0) {
      return realFetch ? realFetch(input, init) : Promise.reject(new Error("fetch is not available"));
    }
    var action = "bootstrap", body = null;
    try { action = new URL(url, window.location.href).searchParams.get("action") || "bootstrap"; } catch (e) { /* そのまま bootstrap として扱う */ }
    try { if (init && typeof init.body === "string" && init.body) body = JSON.parse(init.body); } catch (e) { body = null; }
    var result;
    try { result = handle(action, body); } catch (e) { result = fail("この端末で記録できませんでした。", 500); }
    if (!result) return new Promise(function () {});
    return Promise.resolve(new Response(JSON.stringify(result.body), { status: result.status, headers: { "Content-Type": "application/json; charset=utf-8" } }));
  };
})();
