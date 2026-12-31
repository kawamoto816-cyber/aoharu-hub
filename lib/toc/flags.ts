// ToC（生徒・保護者）の見せ方の切りかえ（2026-12-28。じゅんさん OK の提案「生徒と保護者に、ひと目で伝わる見せ方」）。
// いまあるページの最初の画面を変えるものは、まず確認用のURLで見られるようにして、
// 本番で目で見た じゅんさんの OK が出たものだけ true にする（true にすると、もとのURLが新しい形になる）。
// 足すだけのもの（印刷する方へ・このサイトでできること・/start の4つめの案）には、切りかえはない。
//
// 2026-12-29 0:30ごろ：じゅんさん「１から６まで全て切り替えてください」→ 6つとも true にした。
// 2026-12-29 1:30ごろ：「オンライン自習室」が、教育の分野（41類）で他社の登録商標（登録6391668）だとわかったので、
//   じゅんさんの決定で、名前を「アオハル自習室」にした（「では「オンライン自習室」の代わりに「アオハル自習室」でいきましょう」）。くわしくは docs/jishushitsu.md の「商標」。
// 前の形にもどすときは、もどしたいものだけ false にする（前の形の部品は、まだ消していない）。

export const TOC_LIVE = {
  /** /parents の最初の画面を新しい形に。確認用：/parents/v2 */
  parents: true,
  /** 直前コース4ページの最初の画面を「あと何日・無料の1歩・有料の線」に。確認用：/station/course/v2/kyotsu・daigaku・koko・shikoko */
  courseTop: true,
  /** 料金を場面で見せる：受験シーズンパスのページ（確認用：/season/v2）と、表紙の料金（確認用：/top/v2） */
  pricing: true,
  /** 表紙（/）の主役と上の帯を、季節で切りかえる（12月29日〜3月15日は入試の直前。lib/toc/season.ts）。確認用：/top/v2 */
  homeSeason: true,
  /**
   * 「アオハルステーション」を「アオハル自習室」に（自由席＝無料・見守りコース＝月額980円。2026-12-28・29 じゅんさん決定。lib/station/brand.ts）。
   * true にすると、/station の入口・駅の中の案内の言葉・自由席（/station/room）の題・場面カード（見守りつきの自習）が新しい名前になる。
   * 確認用：/station/v2（入口）・/station/mimamori（見守りコース。申し込みは lib/station/mimamori.ts の MIMAMORI.open が true になるまで閉じている）
   */
  jishushitsu: true,
  /**
   * アオハルラーンの表紙（/learn）を、新しい形「開いている本棚」に（2026-12-28 じゅんさんの依頼：UI/UX の見直し。docs/learn-top.md）。
   * 確認用：/learn/v2。題・説明文（検索に出る文）は変えない。
   */
  learnTop: true,
  /**
   * 「えらぶ」画面を、日本地図（タイルの形）からえらぶ形に（2026-12-30 じゅんさんの依頼：無機質な羅列ではなく、地図からポップに）。
   * 公立高校入試の過去問チャレンジ（/learn/koko-nyushi）・大学別模試（/learn/daigaku-moshi）・2次試験の過去問チャレンジ（/learn/niji）。
   * false にすると、前の一覧の形にもどる。部品は components/picker。
   */
  examPicker: true,
  /**
   * 公立高校入試の「県別の型の模試」（2026-12-30 じゅんさんの決定：47都道府県ぶん作って、地図を埋める）。
   * true にすると、/learn/koko-nyushi の地図で過去問のない県もえらべるようになり、/learn/koko-moshi と県別ガイドからも行ける。
   * 県ごとのページは /learn/koko-moshi/<県>。中身は lib/exam/koko。
   */
  kokoPrefMoshi: true,
  /**
   * アオハル プラスルーム（学びの記録と作戦の、自分の部屋。月500円。2026-12-31 じゅんさん決定。docs/plus-room.md）。
   * false のあいだは、/plus とその API は、管理者（@bluespring.co.jp でログイン中）にだけ見える。お試しも自動では始まらない。
   * true にするのは、1月3日の通しの確認のあと、じゅんさんの OK が出てから（lib/plus/config.ts の launchDay も、その日に合わせる）。
   */
  plusRoom: false,
} as const;
