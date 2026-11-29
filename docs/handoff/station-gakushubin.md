# ラーニングステーション／学習便：別チャットからの変更の引き継ぎ

「アオハルOS」チャット以外（ラーニングステーション企画のチャット）が、このリポジトリに直接プッシュした変更の記録です。
次にこの周辺を触る前に読んでください。ローカルの写しは、作業の前に `git pull` で最新にしてください（古い写しのファイルで上書きすると、下の変更が消えます）。

## 決定事項（2026-11-23 代表）

- 収益化の最初の商品は「アオハル 学習便」（時刻表のある見守りつきオンライン自習便）。試験運用は 2027-01-13〜02-07、中学生24名、2,980円（税込・乗り放題）。
- 夜便＝月・水・木・金 19:30〜21:00、朝便＝日 9:00〜10:30。火・土は運休。
- 受付は前倒しで 2026-11-24 に開始（当初は 12/7）。冬休みの体験便を 12/26・27・28 の朝 9:00〜10:30 に走らせる（参加確定者は無料。`lib/station/bin.ts` の `TRIAL_BINS`）。
- 学習便への導線は `bin_link_click`（location＝置き場所）で計測。/parents、トップの保護者の段とフッター、公立高校入試模試、公立高校入試コースに置いた。/start は ABC テスト中なので入れていない。
- 説明会は行わない。ご案内ページの「よくあるご質問」と LINE（@724myiue）で対応する。
- 申込締切 1/8、第1週の予約締切 1/10、支払期限と班の通知 1/11、全額返金は 1/17 まで。
- ホームルームは 20:30〜20:50。見守り役は同席せず録画のみ（班がメインの部屋に残り、ほかは自習室へ）。
- `/station` は保護者が読む入口にした。売るものは学習便1つ、無料の自習室（アオハルーム）を並べる。
- 準備中の試作（サークル・教壇・掲示板・格付け・コイン・自分の棚）は `/station/lab`（実験室）へ移した。消してはいない。
- 代表者の表記は「代表取締役社長 川本 潤」。

## 追加・変更したもの

| 場所 | 内容 |
|---|---|
| `lib/station/gakushubin.ts` | 学習便の日付・料金・締切の定数（案内・規約・特商法表記・入口が同じ値を読む） |
| `app/station/page.tsx` | 入口。学習便のLP（報告の見本、無料の自習室との比較表、90分の流れ、FAQ） |
| `app/station/lab/page.tsx` | 実験室。もとの「駅の地図」・段とコイン・格付けの説明をここへ |
| `components/station/StationNav.tsx` | 案内を6つに。コインは実験室の中だけで表示 |
| `app/station/gakushubin/{page,terms,privacy}` | 保護者向けご案内（FAQ12問）、参加規約、プライバシーポリシー |
| `app/station/gakushubin/ride`、`components/station/BinRide.tsx` | 生徒の乗車ページ（改札・宣言・進行・下車） |
| `lib/station/bin*.ts`、`app/api/station/bin/*` | 乗車の記録（Supabase `station_bin_rides`、`station_members.team`） |
| `lib/station/log-store.ts`、`app/api/station/log`、`components/station/LearnLogSync.tsx` | 学習ログのサーバー保存（`station_learn_log`、`station_members`） |
| `app/admin/station/*` | 社内：学習ログ、出席表（未着通知・当日報告の文面）、週報 |
| `app/legal/tokushoho/page.tsx` | 学習便の項目を追記、代表者の表記 |
| `components/tensaku/PreviewForm.tsx`、`components/billing/ProQuickButton.tsx` | 添削の結果画面で、1通300円と Pro（月980円）をパスより先に出す |
| `lib/analytics.ts`、`components/CheckoutSuccessTracker.tsx` | gtag の初期化より先に呼ばれた計測を、最大5秒待って送る（購入の取りこぼし対策） |

SQL は `docs/station-log.sql` と `docs/station-bin.sql`。どちらも本番（Supabase aoharu-os）に適用ずみ。

## 気をつけること

- アオハルームの「保護者への週の報告（見本）」は外した（2026-11-23 代表）。保護者への報告は学習便だけのもの。無料の部屋に報告を付け直すと、学習便との線引きがなくなるので、戻さない。
- アオハルームは本物にした（2026-11-23）。座席（いま集中している人）とランキングは、登録した人どうしの記録（`lib/station/room-store.ts`、`app/api/station/room/*`、`components/station/useLiveRoom.ts`、SQL は `docs/station-room.sql`）。ほかの人に見えるのはニックネーム・学年・数字だけ。やることの文やひとことはサーバーへ送らない。声・映像・チャット・スタンプは無い。
- 週のリーグ（見本の30人）は外した。本物の人数が集まってから作り直す。`lib/station/room.ts` の PEERS・league まわりは、いまは使っていない。
- ニックネームの見回りは `/admin/station/room`（名前を消すと、その人は決め直すまで部屋に出ない）。
- 通し練習は、環境変数 `STATION_BIN_FROM` / `STATION_BIN_TO` で便の期間を広げると動かせる。
- `/station` 以下は noindex のまま（代表の公開OK待ち）。
  - 例外：直前コースの4ページ（`/station/course`・`/station/course/kyotsu`・`/station/course/koko`・`/station/course/shikoko`）は販売中なので、ページごとの metadata で検索に出し、サイトマップにも入れている（2026-11-23 代表OK。アオハルOSチャットの担当）。

## 直前コース（アオハルOSチャットの担当。2026-11-23）

- 4コースとも 4,980円・1回払い：共通テスト／大学入試（国公立2次・私大。1回の支払いで全大学）／公立高校入試／私立高校入試。高校入試の2コースは保護者あての支払いリンクだけ。Max・受験シーズンパスは追加なし。
- 種類と値段は `lib/station/course-kinds.ts`、利用権は `lib/station/course-pass.ts`（app_settings）、画面は `components/station/Course*.tsx`。
- `StationShell` に `notice` を足した（販売中のページでは「試作です」の注意を出さない）。`/station` の入口・学習便・アオハルームには手を入れていない。

## 2026-11-23 追記（#39・#40）

- 計測（#39）：`bin_guide_click`（/station → ご案内。location: station_hero / compare / faq / bottom）、`bin_apply_click`（申込フォームへ）、`bin_link_click`（ほかのページ → 学習便。アオハルームは location "room"）。社内ダッシュボードのラベルは lib/metrics/sources.ts・lib/metrics/format.ts・app/admin/page.tsx。
- OGP（#39）：`public/og-gakushubin.png`。/station と /station/gakushubin に openGraph / twitter。
- 班（#40）：乗車ページのプロフィールで、班は「まだ決まっていない」（空）でも保存できる（体験便は班のお知らせの前にあるため）。班分けのあとは、社内の出席表 `/admin/station/bin` の「班の設定」から運営が入れる（`setTeamAction` → `setTeam`）。
- 運用キット（申込への返信、体験便、本番前の連絡、LINEの返信集、管理表、Zoomの設定）：https://claude.ai/artifact/7hRr8BWN5AbtTzjfeDeFFy
- 検索公開（#41）：/station・/station/gakushubin・/station/room を index にし、サイトマップへ追加（代表の公開OK 2026-11-23）。app/station/layout.tsx の既定は noindex のままなので、実験室・サークル・教壇などの試作は検索に出ない。検索に出すページは各 page.tsx に robots: { index: true } を置く。

## 2026-11-29 追記（改名と入口の組み直し・第1段。代表の指示）

- 名前：場所は「アオハルステーション」（正式名：アオハル ラーニングステーション。略称 ALS は使わない）。有料の商品は「アオハル 学習便」→「アオハル ラーニングトレイン（通称：ラートレ）」。`lib/station/gakushubin.ts` の `BIN.name` を変え、`BIN.nick`・`BIN.formerName` を足した。案内・規約・プライバシーポリシー・特商法の表記には「旧称：学習便」を添えてある（申込みずみの方のため。消すのは試験運用が終わってから）。
- 変えていないもの：URL（`/station/gakushubin`）、計測のイベント名（`bin_*`）、料金・日程・締切、`BIN.line`（LINE公式アカウントの表示名は LINE 側の設定）、申込フォーム（Googleフォームの題名は代表が直す）、社内の画面（`/admin/station/*` と計測ラベルは「学習便」のまま）、コード内の名前（bin・gakushubin）。1回ごとの「便」（夜便・朝便・体験便）もそのまま。
- 入口（`app/station/page.tsx`）：駅の一言「行き先のない勉強は、もうおしまい。」→ のりば案内4つ（#train・#room・#passport・#staff）→ のりば1 ラーニングトレイン（報告の見本・流れ・時刻表）→ のりば2 アオハルーム（比較表）→ アオハルパスポート（準備中）→ 職員室（保護者・先生の窓口）→ 約束しないこと・FAQ・申込。`bin_guide_click` に location `station_staff` が増えた。
- アオハルパスポート（「ラーニングパスポート」という言い方は使わない。追記2を参照）は、学習ログ・乗車の記録・アオハルームの記録を1ページにまとめる予定のページで、まだ無い。入口では全部「準備中」と書いてある。作ったら入口の表示を直す（第2段）。
- 「学校に出せる学習の記録」：フリースクール・不登校向けの項目として入口に出した。「出席認定」「出席になる」とは書かない（出席の扱いは在籍校の校長の判断）。書式と個人情報の扱いを決めてから作る（第3段）。
- 言葉のきまり：「最短」「最速」など根拠を示せない最上級は使わない。アオハルームに保護者への報告を付けない、という線引きはそのまま。
- ナビ：実験室を外した（入口のいちばん下から行く）。OGP は `public/og-learning-train.png`（前の `og-gakushubin.png` は残してある）。

## 2026-11-29 追記2（第2段・第3段：アオハルパスポート、学校に出す記録、職員室）

- 商標（J-PlatPat で 2026-11-29 に確認）：「ラーニングパスポート」は他社の登録商標（登録第6648496号・第9/16/41類）。**画面でも文書でも「ラーニングパスポート」は使わない。「アオハルパスポート」だけ。**「ラーニングステーション」を称呼にふくむ他社の登録（登録第6211230号・第35/41類）もあるので、場所の名前は「アオハルステーション」で通す。「ラーニングトレイン」「ラートレ」「アオハルステーション」「アオハルパスポート」は、同じ文字・称呼の登録・出願は見つからなかった（類似の判断は弁理士の領分）。
- LINE公式アカウント（@724myiue）の表示名を「アオハル ラーニングトレイン」に変えた（次に変えられるのは 12/6 以降）。`BIN.line` も合わせた。
- アオハルパスポート `/station/passport`：本人（ログイン）だけ。`lib/station/passport.ts` が station_learn_log・station_bin_rides・station_room_cycles を読んで日ごとに並べる。**新しい保存はしていない。SQL の追加も無い。**期間は直近28日。表示は `components/station/PassportView.tsx`。
- 学校に出す記録 `/station/passport/record?from=&to=`：本人のアカウントで開く印刷用の1枚（`components/station/RecordSheet.tsx`）。最大92日。氏名・学校名は保存せず、紙に手で書く欄。本人が書いた文（宣言・ふり返り）は載せない。「出席認定」「出席になる」と書かない。
- 職員室 `/station/staff`：保護者・先生の窓口（記録の見かた、学校に出す記録の作り方）。大人用のアカウント・名簿は作っていない。index にしてサイトマップに入れた（2026-11-29 代表の公開OK）。
- 共有リンク `/station/staff/view/[token]`：ログインなしで数字だけ見せる。鍵は `station_shares`（`lib/station/share-store.ts`、SQL は `docs/station-share.sql`。本番（Supabase aoharu-os）に 2026-11-29 適用ずみ）。受験書類の「保護者と共有」（parent_shares）とは別の鍵にした（2026-11-29 代表の判断）。テーブルが無いあいだは、パスポートに「共有リンクは準備中です」と出る。
- アオハルームに保護者への報告を付けない線引きはそのまま（共有リンクは、本人が自分で作って渡すもの。運営からは何も送らない）。
- ナビに「パスポート」「職員室」を足した。
- 学校に出す記録の書式（2026-11-29 代表の指示：公式の提携は無いので、文部科学省の通知に沿い、校長先生が見やすい形に）：通知（元文科初第698号）別記2を読んで、①まとめ ②教科ごとの内容と確認テスト ③日ごと ④教材と記録のしくみ ⑤家庭と学校が書く欄（対面での指導・学習の計画・連絡）にした。別記2は対面指導を前提にしているが、このサービスに対面指導は無い。書類にも職員室のページにもそう書いてある。「記録を出せば出席扱いになる」と読める文は足さない。
- 2026-11-29 追記3：/station/guide に「いま使えるもの」（ラートレ・アオハルーム・パスポート・職員室）を足し、画面の文の「ラーニングステーション」を「アオハルステーション」にそろえた（guide・lab）。
