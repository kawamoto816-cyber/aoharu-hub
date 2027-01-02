// 表紙（/。2027-01-02 からの形：メインコピー「人は何者にでもなれる。勉強をすべての人へ」）の点検。外には何も送らない。
//   npx tsx scripts/check-home-top.ts
//   ・数：lib/home/stats.ts（表紙に出す数と本棚）が、いまの教材のデータから作ったものと同じか（教材をふやしたら、gen-home-stats.ts を走らせる）
//   ・メインコピー：じゅんさんの言葉のままか。題（title）・SNSのカードの文にも入っているか
//   ・書き方の決まり：使わない言葉が入っていないか。「無料」「0円」のそばに「一部の機能は有料」があるか。値段に（税込）があるか
//   ・リンク：表紙から行く先のページが、ほんとうにあるか
//   ・切りかえ：スイッチ（homeMission）・前の表紙（/top/v2）・入試の直前ではない時期の形（/top/v3）
import { existsSync, readFileSync } from "node:fs";
import { AI_COUNT, AI_STAGES, SOGO_STEPS } from "../components/landing/sogo-data";
import { HOME_STATS } from "../lib/home/stats";
import { COURSE_TOTAL } from "../lib/juku/course";
import { JISHU } from "../lib/station/brand";
import { PLUS } from "../lib/plus/config";
import { TOC_LIVE } from "../lib/toc/flags";
import { homeStats, render } from "./gen-home-stats";

export {};

const errors: string[] = [];
const ok = (cond: boolean, msg: string) => {
  if (!cond) errors.push(msg);
};

const MAIN_COPY = "人は何者にでもなれる。勉強をすべての人へ";

// ---- 数 ----
const fresh = render();
const now = readFileSync("lib/home/stats.ts", "utf8");
ok(fresh === now, "lib/home/stats.ts が、いまの教材のデータと合っていない（npx tsx scripts/gen-home-stats.ts で作り直す）");
const st = homeStats();
ok(st.units === HOME_STATS.units && st.shelves.reduce((a, s) => a + s.n, 0) === st.units, `本棚の冊数の合計（${st.shelves.reduce((a, s) => a + s.n, 0)}）が、授業の数（${st.units}）と合わない`);
ok(st.shelves.length === 3 && st.shelves.every((s) => s.n > 0 && s.subjects.reduce((a, x) => a + x.n, 0) === s.n), "本棚：小学校・中学校・高校の3段で、教科の冊数の合計が段の冊数と同じはず");
ok(st.kokoPrefs === 47, `公立高校入試の型の模試は、47都道府県のはず（いま ${st.kokoPrefs}）`);
ok(st.voice <= st.units && st.moshi <= st.units && st.univ > 0 && st.art > 0, "数がおかしい（声の授業・単元模試は、授業の数より多くならない）");
ok(AI_COUNT === 11 && AI_STAGES.length === 4 && SOGO_STEPS.length === 3, `AIは11・段は4・ステップは3のはず（いま ${AI_COUNT}・${AI_STAGES.length}・${SOGO_STEPS.length}）`);

// ---- メインコピー・題 ----
const src = readFileSync("components/landing/HomeTop.tsx", "utf8");
const page = readFileSync("app/page.tsx", "utf8");
const layout = readFileSync("app/layout.tsx", "utf8");
const m = /export const HOME_COPY = \[(.+?)\] as const;/.exec(src);
const copy = m ? (JSON.parse(`[${m[1]}]`) as string[]).join("") : "";
ok(copy === MAIN_COPY, `メインコピーが、じゅんさんの言葉とちがう：「${copy}」`);
ok(/<h1[^>]*>[\s\S]*?HOME_COPY\[0\][\s\S]*?HOME_COPY\[1\][\s\S]*?<\/h1>/.test(src) && (src.match(/<h1/g) ?? []).length === 1, "表紙の h1 は、メインコピーの1つだけのはず");
ok(page.includes("const HOME_TITLE = `アオハルOS｜${HOME_COPY.join(\"\")}`") && page.includes("title: HOME_TITLE") && page.includes('canonical: `${SITE_URL}/`') && page.includes('"/og-top.png"'), "表紙の題・canonical・SNSのカードの画像");
ok(layout.includes("人は何者にでもなれる。勉強をすべての人へ") && layout.includes('"/og-top.png"'), "サイト全体の説明・SNSのカードに、メインコピーが入っていない");
ok(existsSync("public/og-top.png") && existsSync("public/og-image.png"), "SNSのカードの画像（public/og-top.png。前の画像も残す）");
ok(readFileSync("public/llms.txt", "utf8").includes(`${MAIN_COPY}。`), "public/llms.txt に、メインコピーが入っていない");
ok(page.includes('"@type": "WebSite"') && page.includes('"@type": "Organization"') && page.includes("株式会社ブルースプリング"), "検索に伝えるサイトと会社のこと（JSON-LD）");

// ---- 書き方の決まり（コメントをのぞいた本文で見る）----
const body = src.replace(/^\s*\/\/.*$/gm, "").replace(/\{\/\*[\s\S]*?\*\/\}/g, "");
const NG = ["No.1", "ナンバーワン", "ナンバー1", "合格率", "成績が上がる", "成績アップ", "最短", "最速", "日本一", "業界初", "塾レベル", "塾と同じ", "100分の1", "分の1", "専門塾", "ラーニングパスポート", "ラーニングステーション", "オンライン自習室", "冒険の書", "Pomodoro", "ポモドーロ", "ラーニングトレイン", "代ゼミ", "代々木", "会津", "内定", "奨学", "出席認定", "出席になる", "絶対", "必ず受か", "個別指導"];
for (const w of NG) ok(!body.includes(w), `表紙に、使わない言葉「${w}」が入っている`);
ok(!/アオハルOSは、?[^。]*塾です|アオハルOSの塾/.test(body), "アオハルOSを「塾」と呼んでいる");
// 「無料」「0円」と書いた文には、同じ文か、すぐ次の文に「一部の機能は有料」（または、どこから有料かの説明）がある
const texts = [...body.matchAll(/(?:>|"|`)([^<>"`{}]*(?:無料|0円)[^<>"`{}]*)(?:<|"|`)/g)].map((x) => x[1].trim()).filter((t) => t.length > 6);
const EXPLAINED = /一部の機能は有料|有料|月2本まで|登録なしで|無料登録|お試し|請求は/;
// 見出し・ボタン・質問の題は短いので、すぐそばの文で説明する（その文があるかを、下で1つずつ確かめる）
const NEAR: Record<string, string> = {
  "何が無料ですか？": "小学校から高校までの授業・単元模試・入試の模試・プリントは、無料です（一部の機能は有料）",
  "無料で添削してみる": "添削は月2本まで無料（3本目からは有料）",
  "授業で配る・映すは、0円。": "教室で映す・配ることができます（一部の機能は有料）",
};
for (const t of texts) {
  if (t in NEAR) ok(body.includes(NEAR[t]), `「${t}」のそばに、説明の文（${NEAR[t]}）が無い`);
  else ok(EXPLAINED.test(t), `「無料」「0円」の文に、どこまでが無料かの説明がない：「${t.slice(0, 50)}」`);
}
ok((body.match(/一部の機能は有料/g) ?? []).length >= 6, "「一部の機能は有料」が少ない（メインコピーの下・入口・棚・保護者の方へ・先生の方へ・よくある質問に要る）");
// 値段：数字で書くのは、先生の欄だけ（ほかは、もとの定義から読む部品が書く）。どれも（税込）つき
const prices = [...body.matchAll(/月\$\{yen\([^)]*\)\}[^`"<]{0,12}/g)].map((x) => x[0]);
ok(prices.length === 2 && prices.every((p) => /税込/.test(p)), `先生の欄の値段は2つで、どちらも（税込）つきのはず：${prices.join(" ／ ")}`);
ok(!/\d[\d,]*円/.test(body.replace(/0円/g, "")), "表紙に、数字で書いた値段がある（値段は、もとの定義から読む）");
ok(body.includes("対面での指導は行っていません"), "先生の欄に「対面での指導は行っていません」が無い");
ok(body.includes("plusPriceLine()") && body.includes("PLUS.trialDays") && body.includes("<PriceScenes"), "保護者の方への値段は、もとの定義（lib/station/paid.ts・lib/toc/scenes.ts）から読む");
// 入試の形の模試は「登録なしで1回分、無料登録で何回でも」（components/exam/SeriesPage.tsx と同じ）
ok(readFileSync("components/exam/SeriesPage.tsx", "utf8").includes("登録なしでは1回分、無料登録すると何回でも解けます") && (body.match(/登録なしで1回分/g) ?? []).length >= 3, "入試の形の模試の「登録なしで1回分」が、模試のページの決まりと合っていない");

// ---- リンク ----
const hrefs = new Set<string>();
for (const x of body.matchAll(/href[:=]\s*\{?["'`](\/[^"'`#?${}]*)/g)) if (x[1] === "/" || !x[1].endsWith("/")) hrefs.add(x[1]); // 「/tutorial/${…}」のような、途中までの道は下で足す
for (const extra of [JISHU.room, JISHU.home, PLUS.parentPath, "/tutorial/shiboriyu", "/tutorial/tensakun", "/tutorial/mensatsu"]) hrefs.add(extra);
const routeExists = (path: string) => {
  if (path === "/") return existsSync("app/page.tsx");
  const parts = path.replace(/^\/|\/$/g, "").split("/");
  const direct = `app/${parts.join("/")}/page.tsx`;
  if (existsSync(direct)) return true;
  // /tutorial/<app> のような、名前で分かれるページ
  const parent = `app/${parts.slice(0, -1).join("/")}`;
  return existsSync(`${parent}/[app]/page.tsx`) || existsSync(`${parent}/[slug]/page.tsx`) || existsSync(`${parent}/[id]/page.tsx`);
};
for (const h of hrefs) ok(routeExists(h), `表紙のリンク先が無い：${h}`);
ok(hrefs.size >= 14, `表紙のリンクが少ない（${hrefs.size}）`);
for (const id of ["iriguchi", "nyushi", "manabu", "sogo", "apps", "hogosha", "pricing", "sensei", "omoi"]) ok(src.includes(`id="${id}"`) || (id === "nyushi" && readFileSync("components/landing/ExamHero.tsx", "utf8").includes('id="nyushi"')), `ページの中の行き先 #${id} が無い`);
ok(readFileSync("components/learn/top/Covers.tsx", "utf8").includes('id={`row-${id}`}') && body.includes('"/learn#row-nyushi"'), "入試の直前ではない時期の「入試」の行き先（/learn#row-nyushi）");

// ---- 切りかえ ----
ok(TOC_LIVE.homeMission === true, "スイッチ homeMission が true のはず（表紙を前の形にもどすときだけ false）");
ok(page.includes("if (!TOC_LIVE.homeMission) return <Landing") && page.includes("<HomeTop season={season} />"), "app/page.tsx：スイッチで、前の表紙にもどせるはず");
ok(readFileSync("app/top/v2/page.tsx", "utf8").includes("<Landing season=\"nyushi\" pricing preview />") && readFileSync("app/top/v3/page.tsx", "utf8").includes('<HomeTop season="sogo" />'), "確認用のページ（/top/v2＝前の表紙・/top/v3＝入試の直前ではない時期の形）");
for (const f of ["app/top/v2/page.tsx", "app/top/v3/page.tsx"]) ok(readFileSync(f, "utf8").includes("robots: { index: false, follow: false }"), `${f} は、検索に出さない`);
// 表紙では、重い教材のデータを読まない（マイページも同じルート）
const HEAVY = /from "@\/lib\/(lecture|jugyo|learn\/top|exam)(\/[^"]*)?"/;
ok(!HEAVY.test(src) && !HEAVY.test(page), "表紙が、重い教材のデータ（lib/lecture・lib/jugyo・lib/learn/top・lib/exam）を読んでいる");
ok(readFileSync("components/learn/top/Spines.tsx", "utf8").includes('import type { TopSubject } from "@/lib/learn/top";'), "Spines.tsx は、型だけを読む（教材のデータを読みこまない）");
ok(COURSE_TOTAL === 35, `コースの回の数（いま ${COURSE_TOTAL}）。表紙の「全◯回」は、ここから読む`);

if (errors.length) {
  console.error(`✗ ${errors.length} 件`);
  for (const e of errors.slice(0, 60)) console.error("  - " + e);
  process.exit(1);
}
console.log(`✓ 表紙の点検：問題なし（授業 ${HOME_STATS.units}単元・本棚 ${HOME_STATS.shelves.map((s) => `${s.level}${s.n}`).join("・")}・リンク ${hrefs.size}）`);
