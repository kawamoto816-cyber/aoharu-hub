// アオハル プラスルーム（2026-12-31 じゅんさん決定。docs/plus-room.md）。
// 名前・値段・日付・回数は、ここ1か所に置く（画面とサーバーの両方から読む。環境変数は使わない）。
// 名前を変えるときは、ここの name・full・tagline を直す（弁理士への確認が済むまでは、案の名前）。

export const PLUS = {
  name: "プラスルーム",
  /** 外に出すときは、いつも「アオハル」とセットで書く（住宅・ホテルでも使われる言葉なので） */
  full: "アオハル プラスルーム",
  /** 名前だけでは中身が伝わらないので、いつも添える一言 */
  tagline: "学びの記録と作戦の、自分の部屋",
  path: "/plus",
  /** 値段（税込・円）。月払い／家族（きょうだい familyKids 人まで）の月払い／1年パス（1回払い・自動更新なし） */
  price: { monthly: 500, family: 800, year: 5000 },
  familyKids: 4,
  /** お試し（カードの登録なし）の日数 */
  trialDays: 30,
  /**
   * 公開の日。この日より前に登録していた人は「いまの無料登録ずみの人」で、お試しは existingTrialEnds まで。
   * 公開の日が決まったら直す（1月3日の通しの確認のあと、じゅんさんの OK で決める）。
   */
  launchDay: "2027-01-04",
  existingTrialEnds: "2027-03-31T23:59:59+09:00",
  /** 使えなくなったあと、記録をとっておく日数（消さずにとっておき、申し込んだら続きから） */
  keepDays: 90,
  /** 無料の記録を止める日（この日から、プラスルームでない人の記録は「その日かぎり」）。予告は noticeDays 日前から */
  wipeFrom: "2027-01-23",
  noticeDays: 14,
  /** 1日の区切り（日本時間の朝4時。夜おそくまで学習している人の途中経過を、日付が変わったとたんに消さないため） */
  dayStartsAtHour: 4,
  /** 冬期講習（14日のスタンプと修了証）は、この日まで今のまま */
  fuyuKeepUntil: "2027-01-31",
  /** Stripe の metadata.kind（Webhook で、ほかの契約と見分ける） */
  metadataKind: "plus",
  /** 保護者の方のページ（値段と申し込みは、ここだけに出す） */
  parentPath: "/plus/hogosha",
  site: "https://app.bluespring.co.jp",
  mailFrom: "アオハル プラスルーム（株式会社ブルースプリング） <pr@bluespring.co.jp>",
  replyTo: "pr@bluespring.co.jp",
  /** 保護者の方の設定ページの鍵を入れるクッキー（メールのリンクを開いてから2時間） */
  cookie: "aoharu_plus_k",
  cookieMaxAgeSec: 2 * 60 * 60,
  /** 1年パスの日数 */
  yearDays: 365,
} as const;

/**
 * 教科のAIの回数（2026-12-31 決定）。
 *   登録なし・プラスルームでない人：なぜなぜ先生・ツッコミAI・声で説明 1日5回ずつ、オシエル1日1回、採点しなおし1日1回
 *   プラスルーム（お試し中もふくむ）：1日10回ずつ、オシエル1日3回、採点しなおし月5回。4つ合わせて月120回まで（オシエルは1回を3回ぶん）
 * 1回あたりの費用の見積もり（Claude Haiku 4.5・1ドル150円）：なぜなぜ先生 約2〜3円／ツッコミAI 約0.3〜1.4円／声で説明 約1.5円／オシエル 約6円／採点しなおし 約9円。
 * 天井まで使っても約360円で、月500円の手取り（約430円）におさまる。じっさいの費用は ai_cost_log で確かめる。
 */
export const PLUS_AI = {
  guest: { daily: 5, oshieruDaily: 1, rejudgeDaily: 1 },
  plus: { daily: 10, oshieruDaily: 3, rejudgeMonthly: 5, monthlyCap: 120, oshieruWeight: 3 },
} as const;
