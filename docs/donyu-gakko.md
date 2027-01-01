# 学校・自治体の方への入口（/donyu/gakko）と、問い合わせが来る導線

2027-01-01。じゅんさん：「プラスルームの導入は塾だけではなく学校へも展開できる」「プル営業で問い合わせが舞い込む導線をひきたい」。
作戦の全体は、Claude Docs の「プラスルームを広げる作戦：無料の発信と、問い合わせが来る導線（2027年1〜3月）」。

## 何を足したか

| もの | 場所 | 中身 |
| --- | --- | --- |
| 学校・自治体の方への入口 | `app/donyu/gakko/page.tsx`・文は `lib/donyu/gakko.ts` | 使い方の3つの段（申し込みなしで配る・映す → 教室版で進み具合を見る → どの席にもアオハル プラスルーム）・料金・はじめ方・先に確かめること・学校で使うとき・場ごとの使い方・質問・フォーム |
| フォーム | `components/donyu/DonyuForm.tsx` | `/donyu` と同じもの。`firstKind="school"`（はじめの種類）と `form="gakko"`（GA4 の generate_lead の form）だけがちがう。届く先（`/api/donyu`・受けつけのメール）は同じ |
| 記事の案内ボタン | `lib/guide/types.ts`・`lib/guide/parse.ts`・`components/GuideCta.tsx` | 行き先を3つ足した：`plus`（/plus/hogosha）・`gakko`（/donyu/gakko）・`donyu`（/donyu）。ボタンのそばの注も、行き先ごとの文にした（「無料・カード不要」とだけ書かない） |
| 記事7本（/guide） | `lib/guide/articles/` | 2027-01-01 の4本：先生むけ2本（`gakko-zukai-kyozai-tsukaikata`・`futoko-kateigakushu-sensei`。案内は gakko）／保護者むけ2本（`kateigakushu-kiroku-tsuzukeru`・`kateigakushu-kyo-yaru-4tsu`。案内は plus）。2027-01-02 の3本：保護者むけ `fukushu-itsu-hi-o-akete`（復習の間。案内は plus）／先生むけ `tanmatsu-mochikaeri-kadai`（端末の持ち帰りと課題。案内は gakko）／塾や支援の場むけ `gakushu-shien-gakunen-chigau`（学年のちがう子が集まる場。案内は donyu） |
| リンク | `/learn/sensei` の下の文・`/donyu` のいちばん下・`app/sitemap.ts`・`public/llms.txt` | 入口への道 |

## 決まり

- 学校あての文には、かならず「対面での指導は行っていません」「出席の扱いは、校長先生のご判断」を入れる。出席について、何も約束しない。
  文部科学省の通知（令和元年10月25日）は、判断は在籍校の校長・要件は7つ（その1つが「訪問等による対面指導が適切に行われること」）。リンクだけ置く。
- 「無料」には「一部の機能は有料」。アオハルOSを「塾」「個別指導」とは呼ばない。ほかの会社・団体の名前は出さない。
- 値段・日数・単元の数は、文の中に数字で書かない（`lib/team-pass/pricing.ts`・`lib/plus/config.ts`・`lib/donyu/content.ts` の `TRIAL`・`lib/donyu/numbers.ts`）。
- `plus` の案内（有料）は、保護者むけの記事（`topic: "katei"`・`noSeasonPass: true`）だけに使う。生徒むけの記事から、有料の案内へ送らない。
- 「学習塾1校で、2027年4月からの導入が内定」は、このページには書いていない（サイトに出すかは、じゅんさんが決める）。
- `lib/gakko/` は、生徒むけの「あたらしいがっこう」（/learn/gakko）のもの。名前が似ているので、学校あての文は `lib/donyu/gakko.ts` に置いた。

## 点検

`npx tsx scripts/check-donyu-gakko.ts`：学校あての2つの文・使わない言葉・「無料」の添え書き・値段を数字で書いていないか・案内ボタンの行き先・plus の案内を使う記事・足した記事7本
（01-02 からの記事は、値段とお試しの日数を文に数字で書いていないか・出典が役所か論文のページか・案内が donyu の記事に「対面での指導は行っていません」「成績の向上を約束するものではない」があるか、も見る）。

## 記事を書くときの決まり（01-02 に足した分）

- 数字は、出典のページを開いて確かめたものだけ。足し算をした数字は、「合わせて」と書き、足したことを注に書く。
- 表（`type: "table"`）は、スマホでは右の列が画面の外に出る（横にすべらせないと見えない）。数字を見せたいときは、1行ずつの箇条書き（`type: "list"`）にする。
- 研究の数字は、論文の要旨に書いてあるものだけ。要旨に無い期間や条件の数字は、書かない。

## 数え方（作戦の数字）

- 学校・塾からの問い合わせ：`/api/donyu` に届いた件数（`app_settings` の `donyu_inquiries`）。どのページのフォームかは、GA4 の `generate_lead` の `form`（donyu／gakko）。
- 記事から入口へ：GA4 の `guide_cta_click`（`app` が gakko／plus／donyu）。
