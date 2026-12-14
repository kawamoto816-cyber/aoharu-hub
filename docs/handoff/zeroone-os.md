# ゼロワンOS モニター版（/zeroone/）

仕事の型を7分のカードで学ぶ、自学自習のアプリ。最初のモニターは、アウトターン参加の京大生。アオハルOSとは別のログイン（招待コード→自分でIDとパスワード）で動く。

## 置いてあるもの

| 場所 | 中身 |
|---|---|
| `public/zeroone/` | アプリ本体（ビルドなしの静的ファイル）。`/zeroone/index.html` で開く。`/zeroone` は `app/zeroone/route.ts` がここへ送る |
| `app/api/zeroone/rest/v1/rpc/[fn]/route.ts` | 中継。画面からの呼び出しを、Supabase の `zo_` で始まる関数へ渡す。内部用（`zo__`）、サーバ専用（`zo_svc_`）、`zo_make_admin` は通さない |
| `docs/zeroone-os.sql` | テーブルと関数（すべて `zo_` で始まる）。Supabase（aoharu-os）の SQL Editor で全文を実行する。流し直しても、足りない所だけ足される |

- 画面には、Supabase の住所もキーも出さない。中継が、サーバの環境変数（`SUPABASE_URL` / `SUPABASE_SERVICE_ROLE_KEY`）で呼ぶ。新しい環境変数は要らない。
- だれが呼んだかは、関数の中で、ログインのしるし（`p_token`）で確かめる。役割（学生・進行役・管理者・クライアント）ごとの制限も関数の中にある。
- 案件の中身（日程、宿題など）は、リポジトリに入れない。データベース（`zo_project`）に入れ、ログインした人にだけ届く。
- 検索には出さない（`noindex`）。

## 元のファイルとテスト

作るための一式（カードの元、案件データ、テスト）は、リポジトリの外の `~/Downloads/zeroone-os/` にある。カードや画面を直すときは、そこで直してテスト（`test/run-all.sh`）を回し、`web/` の中身を `public/zeroone/` へ写す（`config.js` は写さない）。カードと判定役（AIなど）の足し方は、その中の `docs/skill-assets.md`。

## 使いはじめる手順

1. SQL Editor で `docs/zeroone-os.sql` を実行する。続けて、案件のデータ（`~/Downloads/zeroone-os/sql/002_seed_project.sql`）を実行する。
2. SQL Editor で `select zo_make_admin('運営');` を実行する。招待コードが1つ返る。
3. `/zeroone/` を開き、「はじめての方」でそのコードを使って登録する。
4. 「名簿」で人を足し、1人ずつの招待コードを本人に知らせる。
