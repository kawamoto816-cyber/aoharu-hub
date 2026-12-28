# アオハル オンライン自習室（2026-12-28 じゅんさん決定）

「アオハルステーション」の、新しい名前と、有料の「見守りコース」。

| いままで | 新しい名前 | 料金 |
| --- | --- | --- |
| アオハルステーション | アオハル オンライン自習室 | — |
| アオハルーム | 自由席 | 無料（無料登録） |
| （新しく作った） | 見守りコース | 月額980円（税込・毎月自動で更新・いつでも解約） |
| ラーニングトレイン（人が進行する90分の回） | 名前はそのまま。「人が進行する回（旧称：ラーニングトレイン）」として、入口の下から行く | いまは募集していない（次は春休みと新学期の予定） |

決めたこと（じゅんさん・2026-12-28）：題は「家でできる、見守りつきのオンライン自習室」／「個別指導」「塾」とは名乗らず、通う教室とのちがいを表で見せる／
有料は、人が同席しない自動の形を先に／対象は小学生〜高校生／月額980円・自動更新。URL（/station…）は変えない。

## 見せ方の決まり

- 「個別指導」「塾」とは名乗らない。くらべる相手は「プリント学習の教室」「個別指導の塾」と書き、会社・教室の名前は書かない。
- くらべる表には、こちらに無いもの（教える先生・その場で見る人）も、同じ表に書く。「通う教室のほうが、合うとき」も書く。
- 「駅・列車・のりば・便」という言葉は、新しい説明では使わない。「ラーニングステーション」「ラーニングパスポート」は使わない（他社の登録商標にふくまれる）。
- 有料の案内は、保護者の方あて。自由席の画面で、お子さんに有料のコースを勧めない（見守りコースを使っている人にだけ、きょうの予定と、保護者の方に届くものを出す）。
- 「無料」には「一部の機能は有料」を添える。成績・合格について約束する言葉は書かない。
- 参考の数字（学校外活動費）は、文部科学省「令和7年度子供の学習費調査」（令和8年12月23日公表）表1。`components/station/JishuLanding.tsx` の `GAKUSHUHI`。
  「この金額には、自習の見守りとはちがうものが多くふくまれる」「かわりになるわけではない」と、いっしょに書く。次の調査が出たら直す。

## スイッチ（2つ）

| スイッチ | 場所 | いま | true にすると |
| --- | --- | --- | --- |
| `TOC_LIVE.jishushitsu` | `lib/toc/flags.ts` | **true（2026-12-29 から）** | /station が新しい入口になる。中の案内・パンくず・自由席の題（/station/room）・場面カード・表紙の1行が新しい名前になる。学年の選択肢に小1〜小5が出る。/station/mimamori が検索に出る |
| `MIMAMORI.open` | `lib/station/mimamori.ts` | false | 見守りコースの申し込みを受けつける。特定商取引法に基づく表記に、見守りコースの3つの文が出る。規約の「案」の文が消える |

- 確認用：/station/v2（入口。ここから先のページも、確認用の道 /station/v2/… でつながる。下の「確認用のページ」）・/station/mimamori（見守りコース。受付の前は「準備中」）・/station/mimamori/terms（規約の案）
  ・/station/mimamori?mihon=apply（お申し込みの画面の見本）・/station/mimamori?mihon=manage（設定ページの見本）。どれも検索に出ない。見本は、受付の前だけ出る。
- **2026-12-29：名前と入口を、先に切りかえた**（じゅんさん「１から６まで全て切り替えてください」）。見守りコースの受付（`MIMAMORI.open`）は、まだ false。どのページにも「お申し込みの受付は、準備中です」と出る。
- はじめに書いた、おすすめの順：① 確認用のページと規約を読む → ② `MIMAMORI.open` を true（まだ、どこからもリンクしていない）→ じゅんさんが本番で1回、申し込みをためす
  → ③ `jishushitsu` を true（入口と名前を切りかえる）。

## 確認用のページ（/station/v2/…。スイッチの前だけ使う）

2026-12-28 じゅんさんの指摘：新しい入口からパスポート・職員室・直前コース・使い方を開くと、前の「駅の入口」のページが出ていた。
本番のページ（/station/…）は、スイッチを入れるまで変えないので、同じページを「新しい名前」で描く道を作った。検索には出さない（noindex）。

- 道：`/station/v2/room`（自由席）・`passport`・`passport/record`・`staff`・`guide`・`course`・`course/kyotsu`・`course/koko`・`course/shikoko`・`lab`・`board`・`circle`・`stage`・`stage/<id>`・`ranking`・`shelf`
- しくみ：中身は、本番のページの部品をそのまま読む（別の作りは持たない）。描く前に印をつけると、下の部品が新しい名前で出る。
  - サーバーの部品 … `lib/station/preview.ts` の `jishuNow()`（新しい名前で出すか）と `stHref()`（中のリンクを確認用の道にする）
  - 画面の部品（"use client"）… `components/station/StLink.tsx` の `useJishu()`・`useStHref()`・`StLink`（いまのURLで見分ける）
  - 行き先の入れかえの決まりは `lib/station/brand.ts` の `jishuHref()`。ページを足すときは `JISHU_PREVIEW_PAGES` と `app/station/v2/[...rest]/page.tsx` の両方に足す。
- スイッチを入れると：本番の道が新しい名前になり、リンクの入れかえは止まる（/station/… のまま）。落ちついたら `app/station/v2` を消してよい。
- 確認用のページが無いもの：`/station/gakushubin`（人が進行する回のご案内。前の言葉のまま）・`/station/staff/view/<鍵>`（共有リンク。名前はスイッチで変わる）。

新しい名前のときの中身のちがい：使い方（/station/guide）は「自由席の使い方（生徒）」「見守りコースのはじめ方（保護者）」に書き直した（`components/station/JishuGuide.tsx`。値段は書かない）。
もとの10ステップのツアーは、実験室（/station/lab#tour）の下へ（`components/station/TourSteps.tsx`）。パスポートは「アオハルーム」→「自由席」、
「乗車・下車・便」→「入室・退室・回」（人が進行する回の記録がある人にだけ出す）。職員室は、保護者の方の箱を「見守りコース」のご案内にした。

## 見守りコースのしくみ

1. 保護者の方が、お子さんの使うアカウントでログインして、/station/mimamori で、曜日と時刻（朝6時〜。夜は21:45までに終わる）・1回の長さ（30・60・90分）・報告の送り先を決める。
2. Stripe の画面で1回目を支払う（月額980円）。払い終わると、控えのメール（設定ページのリンクつき）が、送り先に届く。
3. お子さんが、予定の時刻（15分前から）に、自由席で集中のタイマーを始めると「入室」。
4. 定時の処理（5分ごと）が、次のメールを送る。書くのは事実と数字だけ。
   - 未着のお知らせ：予定の10分後に、入室がないとき
   - 当日の報告：予定の終わりの10分後（入室の時刻・集中した時間・解いた数と正解の数・単元の名前）
   - 週の報告：月曜の朝7時（前の週の月曜〜日曜）。「図でみる1枚レポート」へのリンクつき
5. 設定の変更・報告の停止・解約・カードの変更は、メールのリンク（設定ページ）から。お子さんのアカウントの画面からは、変えられない。

約束しないこと：人は同席しない／教科は教えない／成績の向上は約束しない。入室は、タイマーの操作で数える（カメラ・マイクは使わない）。

## 図でみる1枚レポート（2026-12-28 じゅんさんの指示）

メールの文だけでなく、1枚の図でも見せる。保護者の方が、週の報告のメールのリンク（`/station/mimamori/k/<鍵>?r=<週の月曜>`）か、設定ページから開く。

- ページ：`/station/mimamori/report`（鍵はクッキー。`?w=<週の月曜>` で週をえらぶ。この週から申し込みの週まで・12週まで）。
  見本は `?mihon=1`（中学生）・`?mihon=sho`・`?mihon=ko`。だれでも開ける。検索には出さない。
- 中身（上から）：予定の日に入室したか・日ごとの集中の時間／解いた問題と正解・この4週間／この週に学んだ単元と理解度／学びの地図（学校段階の全部の単元のうち、記録のある単元に色）。
- 理解度の目安の決まり（紙にも書いてある。`LEVEL_RULE`）：その単元の、いちばん新しい20問までの正解の割合。8割以上＝よくできた（◎）、6割以上＝できた（○）、6割未満＝もう少し（△）。5問に足りない単元は、まだ出さない。
  もとになるのは、自動で採点する問題（単元模試・さかのぼりのチェック問題など）の記録（`station_learn_log`）だけ。読んだだけ・紙で学んだ分は入らない。
- 新しい保存はしない。いまある記録（`station_learn_log`・`station_room_cycles`・`mimamori:<ユーザーID>` の日ごとの記録）を、開いたときに読んで作る。
  前の週のレポートは、その週の終わりまでの記録だけで作る（あとから開いても変わらない）。
- 書かないこと：ほかの子とくらべる数字・順位／成績や合格の見こみ／指導の言葉。「理解度」は、正解の割合からの目安だと、紙の中に書く。
- 印刷：A4 たて1枚。中身の量で高さが変わるので、画面が開いたときに高さを測って、縮める割合を決める（`components/station/ReportPrintFit.tsx`）。
- 書体：見出しと数字は丸ゴシック（Zen Maru Gothic。`components/station/report-fonts.ts`。ほかのページには入れていない）。
- 契約が終わったあとは、開けない。お子さんの画面（自由席）には、何が届くかを書いてある（`MimamoriToday`）。

### はじめ方の1枚（フライヤー）

- `public/docs/aoharu-jishushitsu-mimamori-hajimekata.pdf`（A4 たて1枚）。申し込みの控えのメールと、受付を始めたあとの /station/mimamori から開ける。
- 作り方：`_jugyo-tools/mimamori-flyer.py`（もとは `mimamori-flyer.html`）。時刻と値段は `lib/station/mimamori.ts` から読む。
  決まり（15分前・10分後・月曜7時）を変えたら、紙の「ある日の流れ」の時刻も直して、作り直す（合わないと、スクリプトが止まる）。
- 紙の中のレポートの絵は、見本のレポート（`?mihon=1`）を PDF にして画像にしたもの。レポートの形を変えたら、絵も作り直す。
- 配るのは、受付を始めてから（紙に「申し込む」と書いてあり、QRの先は /station/mimamori）。

## ファイル

| 役わり | ファイル |
| --- | --- |
| 名前 | `lib/station/brand.ts`・`lib/station/brand-meta.ts`（検索・共有の題）・`public/og-jishushitsu.png` |
| 決まり（値段・時刻・メールの文。純粋な関数） | `lib/station/mimamori.ts` |
| 保存・定時の処理 | `lib/station/mimamori-store.ts` |
| 月額の契約（Stripe） | `lib/station/mimamori-stripe.ts` |
| 規約・特定商取引法に基づく表記の文 | `lib/station/mimamori-legal.ts`・`app/station/mimamori/terms/page.tsx`・`app/legal/tokushoho/page.tsx` |
| 入口 | `components/station/JishuLanding.tsx`・`app/station/v2/page.tsx`・`app/station/page.tsx` |
| 使い方・もとの構想のツアー | `components/station/JishuGuide.tsx`・`components/station/TourSteps.tsx` |
| 確認用のページ | `app/station/v2/[...rest]`・`v2/passport`・`v2/stage`・`lib/station/preview.ts`・`components/station/StLink.tsx` |
| 保護者の方のページ | `app/station/mimamori/page.tsx`・`components/station/Mimamori.tsx` |
| 設定ページのリンク | `app/station/mimamori/k/[key]/route.ts` |
| 窓口（API） | `app/api/station/mimamori/route.ts` |
| 定時の入口 | `app/internal/jishu/run/route.ts`（`vercel.json`：5分ごと・日本時間の6時〜23時） |
| 自由席に出す、きょうの予定 | `components/station/MimamoriToday.tsx` |
| 図でみる1枚レポート | `lib/station/mimamori-report.ts`（中身。純粋な関数）・`components/station/MimamoriReport.tsx`（絵）・`app/station/mimamori/report/page.tsx`・読み出しは `mimamori-store.ts` の `loadReport` |
| Stripe の通知 | `app/api/stripe/webhook/route.ts`（`metadata.kind = "mimamori"` を、共通の処理より先に受ける） |
| 毎日の突き合わせ | `app/internal/metrics/publish/route.ts`（`syncAllMimamori`） |

## 保存（app_settings。新しいテーブルは無い）

- `mimamori:<ユーザーID>`：設定・契約の写し・日ごとの記録（100日ぶん。レポートで、前の週の「予定の日に入室したか」を出すため）
- `mimamori_key:<鍵>` → ユーザーID ／ `mimamori_sub:<契約ID>` → ユーザーID ／ `mimamori_members`：一覧 ／ `mimamori_apply:<申し込みID>`：申し込みの控え
- `mimamori_once:welcome:<契約ID>`：控えのメールを1回だけにする印
- 持っている個人情報：保護者の方のメールアドレス（報告の送り先）。お子さんは、ニックネームと学年だけ（本名・学校名は持たない）。
- 入室と学習の記録は、いまある表を読むだけ（`station_room_presence`・`station_room_cycles`・`station_learn_log`）。

## 気をつけること

- **Pro・Max の契約とまぜない**：見守りコースは、Stripe の顧客を新しく作り（払うのは保護者の方）、`client_reference_id` と `metadata.clerk_user_id` を付けない。
  付けると、共通の Webhook の処理（`lib/aoharu-entitlements/stripe/webhook.ts`）が、その人の `subscriptions` の行を「free」に書きかえてしまう。
- **設定ページの鍵を、URLの「?」のあとに置かない**：GA4 に、ページのURLごと送られるため。メールのリンクは `/station/mimamori/k/<鍵>`。
  開くと、鍵を2時間だけクッキー（HttpOnly）に入れて、`/station/mimamori?m=1` に移す。
- 同じメールを二度送らない：日ごとの記録（`days[日付]`）と、週の印（`weekly`）で見る。メールが送れなかったときは、印を付けず、次の回に送る。
- 夜おそくに送らない：予定は21:45までに終わる形だけ受けつける（当日の報告は21:55まで）。当日の報告は、3時間をすぎたら送らない。
- 値段を変えるときは、`MIMAMORI.priceJpy` を変える（Stripe の値段は、名前に金額を入れて新しく作られる。前の契約は、前の値段のまま）。

## 確かめ方

- 単体・つなぎのテスト：`_jugyo-tools/jishu-test.ts`（偽の DB `jishu-fakedb.js` と、偽の Stripe）。`MIMAMORI.open` を true にして走らせると、申し込み〜解約も確かめる。
- 画面のテスト：`_jugyo-tools/jishu-act.py lp|live|scenes|mimamori|manage|apply|flip|report`
  （`apply` は、受付を始めた状態と、ログイン中のふりで走らせる。走らせ方は、スクリプトの頭に書いてある）。
- 確認用のページ（/station/v2/…）のテスト：`_jugyo-tools/jishu-v2pages-run.sh`（前の言葉が残っていないか・メニューと中のリンクが確認用の道のままか・本番のページが前のままか）。
- この場（サンドボックス）で確かめられないこと：本物の Stripe での支払い・更新・失敗、本物のメールの到着、Vercel の定時の実行、本番のログイン。
  受付を始める前に、じゅんさんが本番で1回、申し込み → 入室 → メール → 解約をためす。

## 受付を始めるとき（`MIMAMORI.open` を true にするパッチに、いっしょに入れるもの）

- じゅんさんが、規約の案（/station/mimamori/terms）と、特定商取引法に基づく表記に出る3つの文（`lib/station/mimamori-legal.ts`）を読む。
- `/start` の「無料と有料の境目」（`components/start/FreeTable.tsx`）：「お金がかかるのは…だけです」と「有料の4つの選び方」に、見守りコースを足す。
- 「準備中」の文は、`MIMAMORI.open` を見ているので、自動で消える（入口・保護者の方へ・表紙・公立高校入試模試・成果カード・コラム）。
- 本番で1回、申し込み → 入室 → メール → 解約をためしてから、案内する。

## まだ直していない所

- /station/gakushubin（人が進行する回のご案内・乗車の画面・規約）の中の文。「便」などの言葉が残っている。次の募集（春休み）の準備のときに直す
- LINE公式アカウントの名前（じゅんさんの操作。いまは「アオハル ラーニングトレイン」）
- 新しい名前の商標の確認（「アオハル オンライン自習室」「見守りコース」。出願するか・弁理士に見てもらうかは、じゅんさんの判断）

2026-12-29 の切りかえで直したもの：コラム（`lib/guide/articles/online-jishushitsu.ts`）、公立高校入試模試（/learn/koko-moshi）と成果カード（/report/…）の保護者の方あての1行、
/learn/hogosha の「有料」の表、/parents の「ラーニングトレインのくわしい内容」の行き先（/station → /station/gakushubin）。
`public/llms.txt` と、アオハルOS の利用規約・プライバシーポリシーには、もとから名前が書かれていなかった（直すところは無い）。
