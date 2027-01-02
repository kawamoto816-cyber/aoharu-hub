# 「1投稿＝1単元」（Instagram・Threads・Facebook ページ・Bluesky。X は出していない）

2027-01-01 じゅんさんの指示。SNS を見るだけで勉強の助けになる投稿にする。1つの投稿に1つの単元（全872単元）。
アプリの画面（図解・要点・まず1問・よくあるまちがい・答え）を画像にして、学生がいま授業で習っているあたりの単元から順に出す。
TikTok は、同じ画像の 9:16 版を TikTok Studio の予約投稿で出している（TikTok の公式 API は、自分のアカウントに上げる道具には使えないため）。

## X には出さない（2027-01-02 から）

じゅんさんの判断（2027-01-02）：「X は投稿するだけで有料なら、やらなくてよい」。

- X の公式 API は、使った分だけ払う形。1投稿 0.015ドル・リンクつきは 0.20ドル。無料で投稿できる枠は書かれていない
  （https://docs.x.com/x-api/getting-started/pricing 。2027-01-02 に確かめた。値段は変わることがある）。
- API を使わずに X の画面を機械で操作するのは、X の自動化ルールで禁止（`SNS-HOLD`。2027-01-01 に確かめた）。だから、どちらの道でも出さない。
- 投稿のルート（`app/internal/social/tangen/route.ts`）は、X を飛ばす。X に出す処理（`lib/social/tangen-run.ts`）と点検は、そのまま残してある。
- もう一度出すとき：Vercel の環境変数 `TANGEN_X=on`（＋ X の鍵4つと、開発者コンソールのクレジット）。
- 下の文の「X」の行（本数・止め方・文の決まり）は、`TANGEN_X=on` にしたときの話。

## Threads・Facebook ページ・Bluesky を足した（2027-01-02）

じゅんさんの指示（2027-01-02）：「同じ内容で投稿できるもので無料のものは、どんどん自動投稿してください」。

- **Threads**（@aoharu_os）：Instagram 用の画像（6枚まで）をカルーセルで。本文に、単元のページへのリンクを1つ。話題のふだ（topic_tag）に学年教科（例：中3英語）。
  鍵（`THREADS_ACCESS_TOKEN`）は、前から本番に入っている。push のあと、そのまま出はじめる。
- **Facebook ページ**（アオハルラーン）：Instagram 用の画像を、1つの投稿に何枚か付ける。本文にリンクを1つ。
  鍵（`FACEBOOK_PAGE_ID`・`FACEBOOK_PAGE_TOKEN`）は、前から本番に入っている（リール動画の投稿と同じもの）。
- **Bluesky**：X 用の画像（4枚）。本文にリンクを1つ。アカウントと鍵を入れると、動きだす（下の「Bluesky の始め方」）。入れるまでは、何もせずに飛ばす。
- どれも公式 API。投稿の料金は、公式ページに書かれていない（2027-01-02 に確かめた。変わることがある）。
- 文の決まりは、X・Instagram と同じ（単元の文はそのまま・値段は書かない・「無料」には「一部の機能は有料」）。
  リンクは `https://app.bluespring.co.jp/learn/lecture/<単元id>?from=threads`（`facebook`・`bluesky`）。どこから来たかが、アクセスの記録で分かる。

### Bluesky の始め方（じゅんさんがすること。3つ）

1. https://bsky.app でアカウントを作る（ハンドルの例：`aoharu-os.bsky.social`。プロフィールに、自動で投稿していることを書いておく）。
2. 設定 →「プライバシーとセキュリティ」→「アプリパスワード」で、1つ作る（ログインのパスワードは使わない）。
3. Vercel の環境変数（Production）に `BLUESKY_HANDLE`（ハンドル）と `BLUESKY_APP_PASSWORD`（2で作ったもの）を入れて、Redeploy する。

### 記録の置き場

- X・Instagram・Threads：`social_posts`（`source = "tangen:<単元id>"`）。
- Facebook ページ・Bluesky：`app_settings` の `tangen_log_facebook`・`tangen_log_bluesky`（JSON。出した単元と時刻・失敗を200件まで）。
  `social_posts` の `channel` は x・threads・instagram だけを受けつける決まり（`docs/social-posts.sql`）なので、表の決まりを変えずに足せる形にした。

### 二重に出さない歯止め（足した3つ）

- Threads：Instagram と同じ。公開の前に待ちの印（`tangen_threads_pending`）を付け、次の回に「公開ずみ」と分かったら記録だけする。
- Facebook ページ・Bluesky：出す前に、とちゅうの印（`tangen_fb_sending`・`tangen_bsky_sending`）を付ける。投稿の返事が届かなかったときは、
  次の回に、相手の新しい投稿を読んで、同じ頭の行（【学年教科】単元名）があれば記録だけする。読めないあいだ（2時間まで）は、出さずに待つ。

## しくみ

1. **画像を作る**（GitHub Actions `sns-tangen`。6時間おき・手動でも動く。このしくみのファイルを push したときにも動く）
   - `scripts/sns-tangen/run.sh`：順番の表（`lib/social/tangen-order.ts`）の上から、まだ作っていない単元を1回に150個まで。
   - 本番の単元ページ（`/learn/lecture/<単元id>`）をヘッドレスブラウザで開いて、部品（図解・要点・ためす・よくあるまちがい）を撮る。
     計測（Google タグ）は読みこまないので、アクセスの数には入らない。
   - X 用（1080×1350・4枚まで）と Instagram 用（1080×1350・6枚まで）に組み立てて、Supabase Storage の `shorts/tangen/<単元id>/` に置く
     （`x-1.jpg`〜・`ig-1.jpg`〜・`manifest.json`。manifest があれば、その単元の画像はそろっている）。
   - 872単元がそろったあとは、最初の確認（数秒）だけで終わる。
2. **投稿する**（Vercel Cron → `/internal/social/tangen`。日本時間 7:03〜22:43 の20分おき）
   - その時刻までに出しているはずの本数より、きょう出した数が少なければ、SNS ごとに1本だけ出す。
   - X：画像を1枚ずつアップロード（`POST /2/media/upload`）→ その id を付けて投稿（`POST /2/tweets`）。リンクは入れない。
   - Instagram：画像ごとのコンテナ → カルーセルのコンテナ → 公開。取り込みが間に合わなければ、次の回に公開する。
   - Threads：画像ごとのコンテナ（`media_type=IMAGE`・`is_carousel_item=true`）→ まとめ（`media_type=CAROUSEL`・`children`）→ 公開（`threads_publish`）。
   - Facebook ページ：写真を公開せずに上げる（`/{page-id}/photos`・`published=false`）→ `attached_media` を付けて投稿（`/{page-id}/feed`）。
   - Bluesky：ログイン（`createSession`）→ 画像を上げる（`uploadBlob`）→ 投稿（`createRecord`）。リンクとタグの場所を `facets` で知らせる。
   - SNS ごとに、同時に進める（2027-01-02 から）。同じ単元は、同じ SNS に1回だけ。

## 本数（じゅんさんの OK 2027-01-01：少なく始めて、1週間ごとに上げる）

| | 1週め | 2週め | 3週めから | 各社の上限（2027-01-01 に公式ページで確認） |
| --- | --- | --- | --- | --- |
| X | 12本/日 | 24本/日 | 40本/日 | 未認証のアカウントは、1日50本まで |
| Instagram | 4本/日 | 8本/日 | 12本/日 | API での投稿は24時間に50本まで（カルーセルは1本と数える） |
| Threads | 8本/日 | 16本/日 | 24本/日 | API での投稿は24時間に250本まで（カルーセルは1本と数える。2027-01-02 に確認） |
| Facebook ページ | 4本/日 | 6本/日 | 8本/日 | 本数の上限は書かれていない（呼び出しが多すぎると、エラー 80001 で断られる。ひかえめにする） |
| Bluesky | 8本/日 | 16本/日 | 24本/日 | 自動の投稿は、パスワードで入る形でよいと案内されている。上限は、ずっと上 |

- 「1週め」は、その SNS に最初に出した日から数える（`app_settings` の `tangen_start_<SNS>`）。
- 本数を固定したいとき：Vercel の環境変数 `TANGEN_X_PER_DAY`・`TANGEN_IG_PER_DAY`・`TANGEN_THREADS_PER_DAY`・`TANGEN_FB_PER_DAY`・`TANGEN_BSKY_PER_DAY`
  （0 で止まる。上限は X 40・Instagram 12・Threads 24・Facebook 8・Bluesky 24）。
- Threads・Facebook ページ・Bluesky の本数は、Claude が決めた目安（じゅんさんの指示は「どんどん」。各社の上限よりずっと少なく始めて、1週間ごとに上げる形にそろえた）。
- 出す時間帯は 7:00〜22:40。その中に、同じ間隔でならべる（12本の日は約78分おき、40本の日は約24分おき）。

## 止める・やり直す

- **止める**：Supabase の `app_settings` に `key = tangen_paused`、`value = threads`（または `instagram`・`facebook`・`bluesky`・`x`・`all`。
  空白かコンマで区切って、いくつでも）を入れる。消すと再開する。
  すぐ全部を止めたいときは、Vercel の環境変数 `TANGEN_PAUSED=1`。
- **状態を見る**：`GET /internal/social/tangen?status=1`（`x-admin-token` つき）。出した数・きょうの本数・次の単元・画像がまだ無い単元。
- **出さずに文を見る**：`GET /internal/social/tangen?dry=1`。
- **ある単元を出しなおす**：`GET /internal/social/tangen?unit=<単元id>&channel=x`（出してある単元は、出さない）。
- **画像を作り直す**（授業を直したあと）：GitHub の Actions →「sns-tangen」→ Run workflow → `units` に単元id、`force` に 1。
- **失敗したとき**：失敗は `social_posts` に残り、配信アラートのメールが届く（同じ種類は12時間に1通まで）。
  - 失敗のあと1時間は出さない。3回つづけて失敗したら3時間（X のクレジット切れ・認証切れのあいだ、何度も呼ばない）。
  - 失敗した単元は6時間あと回しにして、次の単元をためす（1つの単元の不具合で、列が止まらない）。
  - どの単元も出せないあいだは、どの単元もあきらめない。直ったあと、順番どおりに出す。
  - ほかの単元は出せているのに、その単元だけ出せない日が3日あったら、その単元はあきらめて次へ進む（状態の `gaveUp` に出る）。
- **二重に出さない歯止め**：同じ単元は、記録（`social_posts`）にあれば出さない。記録の前に止まったときのために、
  X は「同じ文がもうある」と断られたら出したものとして記録し、Instagram は公開の前に印（`tangen_ig_pending`）を付けて、
  次の回に「公開ずみ」と分かったら記録だけする。

## 文の決まり（`lib/social/tangen.ts`）

- 単元の中身（単元名・ひとこと・要点・問い）は、アプリの文をそのまま使う。こちらが足すのは、学年教科のふだ・案内の1文・ハッシュタグだけ。
- 値段は書かない。「無料」には「一部の機能は有料」を添える。使わない言葉（No.1・合格率・最短 など）は、`scripts/check-sns-tangen.ts` が見る。
- X は280までに収める（全角は2・半角は1）。長いときは、入れる行を減らす（単元の文は書きかえない）。
  リンク・あて先（@）・銘柄（$）に見える文字があるときも、その行を外す。

## 順番

`lib/social/tangen-order.ts`（872単元）。`scripts/sns-tangen/order.py` が、2027-01-01 を基準の日にして作った。
学年暦を38週とみて、教科書の順と科目ごとの進み方から「いまごろ習うあたり」を出し、そこから先へ近い順にならべている（目安。学校ごとの進み方はちがう）。
単元を足したら、`scripts/check-sns-tangen.ts` が「順番の表に無い単元」を知らせる。表の最後に足すのが安全。

## 各社の決まり（2027-01-01 に公式ページで確認）

- X の自動化ルール：API を使わない自動化（サイトを機械で操作すること）は禁止。情報を知らせる自動の投稿は可。同じ・ほぼ同じ投稿は不可。
  → この投稿は、公式 API だけで出す。単元ごとに中身がちがう。あて先（@）つきの自動投稿はしない。
- X の API は、使った分だけ払う形（投稿1本ごと。リンク入りは単価が高い）。クレジットが切れると 402 で止まり、配信アラートが届く。
- Instagram：許可のない自動化は禁止。公式 API（Instagram API with Instagram Login）で出す。画像は JPEG・縦横比 4:5〜1.91:1・公開の URL。
- TikTok：公式の投稿 API は、自分のアカウントに上げる道具には使えない（審査なしのアプリは、非公開の投稿だけ）。TikTok Studio の予約投稿を使う。
  宣伝にあたる投稿は「投稿コンテンツを開示」→「あなたのブランド」をオンにする。

## 各社の決まり（足した3つ。2027-01-02 に公式ページで確認）

- Threads：https://developers.facebook.com/docs/threads/posts/ 。カルーセルは画像2〜20枚・JPEG か PNG・8MB まで・横 320〜1440。
  24時間に250本まで（カルーセルは1本）。リンクは5つまで。話題のふだは、1つの投稿に1つ。公開の前に、取り込みを待つ（平均30秒が目安）。
- Facebook ページ：https://developers.facebook.com/docs/graph-api/reference/page/photos 。写真は 10MB まで。公開しなかった写真は、約24時間で消える。
  いるのは、ページのトークンと `pages_manage_posts`・`pages_read_engagement`・`pages_show_list`。
- Bluesky：https://docs.bsky.app/docs/advanced-guides/posts 。画像は1つの投稿に4枚まで・1枚 1,000,000 バイトまで（2MB と書いてあるページもある。小さいほうに合わせた）。
  リンクとタグの場所は、UTF-8 のバイトの位置で知らせる。ボットは、アプリパスワードで入る形でよい。

## 点検

- `npx tsx scripts/check-sns-tangen.ts`：順番の表・全単元の文・本数と時間帯の計算・設定。
- `npx tsx scripts/check-sns-tangen-run.ts`：出す処理の通し（X・Instagram。にせものの相手で。外には何も送らない）。
- `npx tsx scripts/check-sns-tangen-more.ts`：Threads・Facebook ページ・Bluesky の文（全単元）と、出す処理の通し。
- 手もとで画像を作ってみる：`node scripts/sns-tangen/render.cjs --units <units.json> --out <作業フォルダ> --font-dir <書体のフォルダ> --base <サイト> <単元id>`
