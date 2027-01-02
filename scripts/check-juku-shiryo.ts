// 教室版の「資料・しおりの一覧」（/juku/shiryo）と、「コースの席で、できること」（/juku/course/seki）、そこへの入口の点検（2027-01-02）。外には何も送らない。
//   npx tsx scripts/check-juku-shiryo.ts
//   ・一覧（lib/juku/shiryo.ts）：鍵が重ならないか。PDF があるか・ページ数が合うか。ページの行き先が、ほんとうにあるか。
//     public/docs の教室版の PDF（aoharu-os-*.pdf）が、ぜんぶ一覧に入っているか。値段・使わない言葉が入っていないか。
//   ・コースの席のページ（lib/juku/seki.ts）：席ごとのちがいの表が、席の決まり（lib/team-pass/seats.ts）と合っているか。
//     先生カードの数・コースの名前と回の数・画面の見本の大きさ・書くべき文（税込・約束しない・対面での指導は行っていない）。
//   ・入口：/start・表紙・/juku・/donyu・/donyu/gakko・/learn/sensei・コースのしおり・お見積もり・ダッシュボード・コースの名簿・先生用のメニュー・サイトマップ・llms.txt。
//   ・生徒のページ（/juku/home）からは、席や料金のページへ行けないこと。
process.env.SUPABASE_URL = process.env.SUPABASE_URL ?? "http://fake.supabase";
process.env.SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY ?? "fake-role";

import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { DOCS } from "../lib/donyu/content";
import { COURSE_NAME, COURSE_TOTAL, SOGO_TOTAL } from "../lib/juku/course";
import { TEACHER_CARDS } from "../lib/juku/course-teacher";
import { SEKI_HREF, SHIRYO_HREF } from "../lib/juku/hrefs";
import { KOKO_NAME, KOKO_TOTAL } from "../lib/juku/koko-course";
import { kokoCard } from "../lib/juku/koko-teacher";
import { KYOTSU_NAME, KYOTSU_TOTAL } from "../lib/juku/kyotsu-course";
import { kyotsuCard } from "../lib/juku/kyotsu-teacher";
import { SEKI_CARD_TOTAL, SEKI_COURSES, SEKI_DOES, SEKI_FAQ, SEKI_MATRIX, SEKI_NO, SEKI_STEPS, SEKI_YES } from "../lib/juku/seki";
import { SHIRYO, shiryoPdfFiles, SEKI_HREF as SEKI_FROM_SHIRYO, SHIRYO_HREF as SHIRYO_FROM_SHIRYO } from "../lib/juku/shiryo";
import { SEAT_KEYS, SEATS } from "../lib/team-pass/pricing";
import { coversCourse, coversKyoka, coversSogo } from "../lib/team-pass/seats";

const errors: string[] = [];
const ok = (cond: boolean, msg: string) => {
  if (!cond) errors.push(msg);
};
const read = (f: string) => readFileSync(f, "utf8");

// 外に出す文に、使わない言葉（「塾」「個別指導」は、相手の呼び名・コースの名前として出てくるので、ここでは見ない）
const BAD = ["No.1", "ナンバーワン", "合格率", "成績が上が", "成績アップ", "最短", "最速", "必ず合格", "合格でき", "合格を保証", "絶対", "ラーニングパスポート", "出席認定", "出席になる"];

/** PDF のページ数（中の /Type /Page を数える。数えられない形の PDF は 0） */
const pdfPages = (f: string) => readFileSync(f, "latin1").match(/\/Type\s*\/Page(?![a-zA-Z])/g)?.length ?? 0;

/** アプリの中のページの行き先（? と # をはずして、app の下に page.tsx があるか） */
function pageExists(href: string): boolean {
  const path = href.split(/[?#]/)[0].replace(/\/$/, "");
  if (existsSync(join("app", path, "page.tsx"))) return true;
  // [doc] のような、名前が変わる所（1段だけ見る）
  const parts = path.split("/").filter(Boolean);
  const dir = join("app", ...parts.slice(0, -1));
  return existsSync(dir) && readdirSync(dir).some((d) => /^\[.+\]$/.test(d) && existsSync(join(dir, d, "page.tsx")));
}

/** WebP（VP8）の大きさ。ほかの形なら null */
function webpSize(f: string): { w: number; h: number } | null {
  const b = readFileSync(f);
  if (b.toString("ascii", 0, 4) !== "RIFF" || b.toString("ascii", 8, 12) !== "WEBP" || b.toString("ascii", 12, 16) !== "VP8 ") return null;
  return { w: b.readUInt16LE(26) & 0x3fff, h: b.readUInt16LE(28) & 0x3fff };
}

function main() {
  // ---- 場所の名前 ----
  ok(SEKI_HREF === "/juku/course/seki" && SHIRYO_HREF === "/juku/shiryo", "場所の名前（lib/juku/hrefs.ts）が変わっている。サイトマップ・llms.txt・メニューもいっしょに直す");
  ok(SEKI_FROM_SHIRYO === SEKI_HREF && SHIRYO_FROM_SHIRYO === SHIRYO_HREF, "lib/juku/shiryo.ts の場所の名前が、hrefs.ts とちがう");
  ok(pageExists(SEKI_HREF) && pageExists(SHIRYO_HREF), "コースの席のページか、資料の一覧のページが無い");
  const hrefsSrc = read("lib/juku/hrefs.ts");
  ok(!/^import /m.test(hrefsSrc), "lib/juku/hrefs.ts は、何も読みこまない（/start など、軽くしたい所から読むため）");

  // ---- 一覧 ----
  const items = SHIRYO.flatMap((g) => g.items);
  ok(SHIRYO.length === 4 && new Set(SHIRYO.map((g) => g.key)).size === SHIRYO.length, `組の数 ${SHIRYO.length}（4のはず）か、組の鍵が重なっている`);
  ok(new Set(items.map((x) => x.key)).size === items.length, "資料の鍵が重なっている");
  ok(new Set(items.map((x) => x.href)).size === items.length, "同じ行き先が2回入っている");
  for (const g of SHIRYO) {
    ok(!!g.title && !!g.who && !!g.lead && g.items.length >= 3, `組 ${g.key}：題・だれが使うか・説明・3つ以上の資料 のどれかが足りない`);
    for (const x of g.items) {
      ok(!!x.name && !!x.note && x.note.length <= 70, `${x.key}：名前か説明が空、または説明が長い（${x.note.length}字）`);
      if (x.pdf) {
        const f = join("public", x.href);
        ok(/^\/docs\/aoharu-os-[a-z0-9-]+\.pdf$/.test(x.href) && existsSync(f), `${x.key}：PDF が無い（${x.href}）`);
        if (existsSync(f)) {
          const n = pdfPages(f);
          if (n === 0) console.warn(`  （${x.href} は、ページ数を数えられない形です。目で確かめてください）`);
          else ok(n === x.pdf, `${x.key}：ページ数が合わない（一覧 ${x.pdf}・PDF ${n}）`);
          ok(statSync(f).size > 20_000, `${x.key}：PDF が小さすぎる`);
        }
      } else {
        ok(x.href.startsWith("/") && pageExists(x.href), `${x.key}：行き先のページが無い（${x.href}）`);
      }
      ok(!x.keyed || x.href === "/juku/course/meibo", `${x.key}：鍵が要るページは、いまはコースの名簿だけ`);
    }
  }
  // public/docs の教室版の PDF は、ぜんぶ一覧に入れる（自習室の見守りの資料は、教室版ではないので入れない）
  const listed = new Set(shiryoPdfFiles());
  const NOT_JUKU = new Set(["aoharu-jishushitsu-mimamori-hajimekata.pdf"]);
  for (const f of readdirSync("public/docs").filter((x) => x.endsWith(".pdf"))) {
    if (NOT_JUKU.has(f)) ok(!listed.has(f), `${f} は、教室版の資料ではない`);
    else ok(listed.has(f), `public/docs/${f} が、資料の一覧（lib/juku/shiryo.ts）に入っていない`);
  }
  // 導入のご案内（/donyu）の資料は、ぜんぶ一覧にもある
  for (const d of DOCS.flatMap((g) => g.items)) ok(items.some((x) => x.href === d.href) || d.href === "/juku/course", `/donyu の資料「${d.name}」が、資料の一覧に無い`);
  ok(DOCS.flatMap((g) => g.items).some((d) => d.href === SEKI_HREF), "/donyu の資料に、コースの席のページが無い");
  // 値段・使わない言葉
  const listText = JSON.stringify(SHIRYO);
  ok(!/[0-9０-９,，]+\s*円/.test(listText), "資料の一覧に、値段が入っている（値段は、資料の中と、先生むけのページだけ）");
  for (const w of BAD) ok(!listText.includes(w), `資料の一覧に、使わない言葉「${w}」`);
  // コースの名前と回の数
  const byKey = (k: string) => items.find((x) => x.key === k);
  ok(byKey("sogo")?.name === `${COURSE_NAME}（幹${SOGO_TOTAL}回＋枝${COURSE_TOTAL - SOGO_TOTAL}回）`, "一覧：総合型選抜・推薦対策コースの名前か回の数");
  ok(byKey("koko")?.name === `${KOKO_NAME}（全${KOKO_TOTAL}回）` && byKey("kyotsu")?.name === `${KYOTSU_NAME}（全${KYOTSU_TOTAL}回）`, "一覧：公立高校・共通テストのコースの名前か回の数");
  // 生徒さん・保護者の方にわたすもの：足すときは、教室版の席の値段が書いていないか、中身を読んで確かめてから、ここにも足す
  const KUBARU = ["home", "seito", "niji", "oshirase", "report", "sheet"];
  const kubaru = SHIRYO.find((g) => g.key === "kubaru");
  ok(!!kubaru && kubaru.items.map((x) => x.key).join() === KUBARU.join(), "「生徒さん・保護者の方にわたすもの」の中身が変わっている（席の値段が書いていないかを読んで確かめてから、点検の KUBARU も直す）");
  ok(!kubaru?.items.some((x) => [SEKI_HREF, "/juku", "/juku/mitsumori", "/donyu"].includes(x.href.split(/[?#]/)[0])), "「わたすもの」に、料金のページが入っている");

  // ---- 一覧のページ ----
  const hub = read("app/juku/shiryo/page.tsx");
  ok(hub.includes('<JukuNav here="shiryo" />') && hub.includes("SHIRYO.map"), "資料の一覧のページ：先生用のメニューか、一覧が無い");
  ok(!/[0-9]\s*円/.test(hub) && !hub.includes("yen("), "資料の一覧のページに、値段を書かない");
  ok(hub.includes("対面での指導は行っていません") && hub.includes('canonical: "/juku/shiryo"') && !hub.includes("robots:"), "資料の一覧のページ：決まりの文か、検索むけの指定");
  ok(hub.includes("/donyu#moushikomi") && hub.includes("SEKI_HREF"), "資料の一覧のページ：申し込み・コースの席への入口");

  // ---- コースの席のページ ----
  const seki = read("app/juku/course/seki/page.tsx");
  const sekiLib = read("lib/juku/seki.ts");
  ok(!/1,?980|480|880/.test(seki) && !/[0-9]\s*円/.test(sekiLib), "コースの席のページ：値段を直に書かない（lib/team-pass/pricing.ts から読む）");
  for (const w of ["先生へ：料金", "（税込）", "yen(s.price)", "合格や、点が上がることを約束するものではありません", "対面での指導は行っていません", "画面は見本です", "生徒さん・保護者の方への請求はありません", "/donyu#moushikomi", "/juku/mitsumori", "SHIRYO_HREF", 'canonical: "/juku/course/seki"'])
    ok(seki.includes(w), `コースの席のページに「${w}」が無い`);
  ok(/月\{yen\(s\.price\)\}\s*<span[^>]*>（税込）<\/span>/.test(seki), "コースの席のページ：値段のすぐ横に（税込）");
  ok(seki.includes("先生へ：金額は、生徒1人あたりの月額（税込）です"), "コースの席のページ：ちがいの表の上に、先生へ・税込");
  ok(!seki.includes("robots:"), "コースの席のページは、検索に出す（サイトマップにも入れてある）");
  const sekiText = JSON.stringify([SEKI_DOES, SEKI_COURSES, SEKI_MATRIX, SEKI_STEPS, SEKI_FAQ]) + seki.replace(/^\s*\/\/.*$/gm, "");
  for (const w of BAD) ok(!sekiText.includes(w), `コースの席のページに、使わない言葉「${w}」`);
  // 先生カードの数
  const sogoCards = Object.keys(TEACHER_CARDS).length;
  let kokoCards = 0;
  for (let n = 1; n <= KOKO_TOTAL; n++) if (kokoCard(n)) kokoCards++;
  let kyotsuCards = 0;
  for (let n = 1; n <= KYOTSU_TOTAL; n++) if (kyotsuCard(n)) kyotsuCards++;
  ok(sogoCards === COURSE_TOTAL && kokoCards === KOKO_TOTAL && kyotsuCards === KYOTSU_TOTAL, `先生カードの数（総合型 ${sogoCards}/${COURSE_TOTAL}・公立高校 ${kokoCards}/${KOKO_TOTAL}・共通テスト ${kyotsuCards}/${KYOTSU_TOTAL}）`);
  ok(SEKI_CARD_TOTAL === sogoCards + kokoCards + kyotsuCards && SEKI_DOES.some((x) => x.d.includes(`全${SEKI_CARD_TOTAL}回ぶん`)), `先生カードの合計（${SEKI_CARD_TOTAL}）が、ページの文と合わない`);
  ok(SEKI_DOES.length === 6 && SEKI_STEPS.length === 4 && SEKI_FAQ.length >= 4, "できること6つ・はじめ方4つ・質問4つ以上");
  // 使えるコース
  ok(SEKI_COURSES.map((c) => c.key).join() === "sogo,koko,kyotsu", "使えるコースは、総合型選抜・推薦／公立高校／共通テストの3つ");
  for (const c of SEKI_COURSES) ok(pageExists(c.href) && pageExists(c.home) && c.href === `/juku/course/${c.key}` && c.home === `/juku/home/${c.key}`, `使えるコース ${c.key}：しおりか、生徒のページが無い`);
  ok(SEKI_COURSES[0].name.includes(COURSE_NAME) && SEKI_COURSES[1].name === `${KOKO_NAME}（全${KOKO_TOTAL}回）` && SEKI_COURSES[2].name === `${KYOTSU_NAME}（全${KYOTSU_TOTAL}回）`, "使えるコースの名前か回の数");
  // 席ごとのちがいの表：席の決まりと合っているか
  const row = (k: string) => SEKI_MATRIX.find((r) => r.key === k);
  ok(SEKI_MATRIX.length === 6 && new Set(SEKI_MATRIX.map((r) => r.key)).size === 6, "ちがいの表は6行");
  for (const k of SEAT_KEYS) {
    ok(row("rec-kyoka")?.cells[k] === (coversKyoka(k) ? SEKI_YES : SEKI_NO) && row("ai-kyoka")?.cells[k] === (coversKyoka(k) ? SEKI_YES : SEKI_NO), `ちがいの表：${SEATS[k].name}の、教科の記録・教科のAI`);
    ok(row("rec-sogo")?.cells[k] === (coversSogo(k) ? SEKI_YES : SEKI_NO) && row("ai-sogo")?.cells[k] === (coversSogo(k) ? SEKI_YES : SEKI_NO), `ちがいの表：${SEATS[k].name}の、総合型選抜の記録・AI`);
    ok(row("course")?.cells[k] === (coversCourse(k) ? SEKI_YES : SEKI_NO), `ちがいの表：${SEATS[k].name}の、コースのしくみ`);
    const home = row("home")?.cells[k] ?? "";
    ok(home.includes("公立高校") === coversKyoka(k) || home === "3つとも", `ちがいの表：${SEATS[k].name}の、生徒のページ（教科のコース）`);
    ok(home.includes("総合型") === coversSogo(k) || home === "3つとも", `ちがいの表：${SEATS[k].name}の、生徒のページ（総合型のコース）`);
    ok(home !== "3つとも" || (coversKyoka(k) && coversSogo(k)), `ちがいの表：${SEATS[k].name}の「3つとも」`);
  }
  ok(SEAT_KEYS.filter((k) => coversCourse(k)).join() === "course", "コースのしくみを使える席は、コースの席だけのはず（変えたら、ページの文も直す）");
  // 生徒の印が残る席の決まり（表の「生徒のページ」の行のもと）
  const api = read("app/api/juku/course/route.ts");
  ok(api.includes("(isExamCourse(c) ? coversKyoka(role) : coversSogo(role))"), "生徒の印が残る席の決まり（app/api/juku/course/route.ts）が変わっている。ちがいの表の「生徒のページ」の行を見直す");
  ok(read("lib/team-pass/kyoka-plan.ts").includes('if (seat?.role === "kyoka") return "pro";') && read("lib/team-pass/kyoka-plan.ts").includes('if (seat?.role === "sogo") return "free";'), "教科のAIの回数の決まり（lib/team-pass/kyoka-plan.ts）が変わっている。ちがいの表を見直す");
  // 画面の見本
  for (const [f, w, h] of [["seki-meibo", 780, 1360], ["seki-card", 716, 1248], ["seki-record", 716, 1248], ["seki-sheet", 716, 1248]] as const) {
    const p = `public/juku/${f}.webp`;
    ok(existsSync(p), `画面の見本が無い（${p}）`);
    if (!existsSync(p)) continue;
    const size = webpSize(p);
    ok(!!size && size.w === w && size.h === h, `${p} の大きさ（${size?.w}×${size?.h}）が、ページの指定（${w}×${h}）とちがう`);
    ok(seki.includes(`src="/juku/${f}.webp"`) && new RegExp(`src="/juku/${f}\\.webp"\\s+w=\\{${w}\\}\\s+h=\\{${h}\\}`).test(seki), `ページの ${f} の大きさの指定`);
    ok(statSync(p).size < 160_000, `${p} が大きすぎる`);
  }

  // ---- 入口 ----
  const need = (f: string, words: string[], label = f) => {
    const src = read(f);
    for (const w of words) ok(src.includes(w), `${label}：「${w}」が無い`);
    return src;
  };
  // /start：先生あての枠（どの案でも同じ場所）。端末側の部品は、コースの中身を読みこまない
  const st = need("components/start/StartTeacher.tsx", ["SEKI_HREF", "SHIRYO_HREF", "/juku#ryokin", "/donyu#moushikomi", "塾・教室・学校の先生へ", "先生へ：料金は、生徒1人あたりの月額（税込）", "生徒さん・保護者の方への請求はありません", "SEAT_KEYS.map", "yen(SEATS[k].price)"]);
  ok(!st.includes('"use client"') && !/[0-9]\s*円/.test(st), "StartTeacher.tsx：サーバーで作る部品のまま・値段は直に書かない");
  for (const w of BAD) ok(!st.includes(w), `StartTeacher.tsx に、使わない言葉「${w}」`);
  need("app/start/page.tsx", ["teacher={<StartTeacher />}"]);
  const sp = need("components/start/StartPage.tsx", ["{teacher}", "teacher?: ReactNode"]);
  ok(sp.indexOf("{teacher}") > sp.indexOf("<VariantD d={data} v={v} />}") && sp.indexOf("{teacher}") < sp.indexOf("<StartLenses"), "/start：先生あての枠は、案の中身のあと・「0円の理由」の前");
  for (const f of ["components/start/StartPage.tsx", "components/start/FreeTable.tsx", "components/start/StartChooser.tsx"]) ok(!/from "@\/lib\/(juku|donyu)\//.test(read(f)), `${f}：端末側の部品で、コースや導入の中身を読みこまない`);
  // 表紙
  const home = need("components/landing/HomeTop.tsx", ["href: SEKI_HREF", "href={SHIRYO_HREF}", KOKO_NAME, KYOTSU_NAME, "`${SEATS.course.name}で、できること`"], "表紙（HomeTop.tsx）");
  ok(!/from "@\/lib\/juku\/(koko|kyotsu)-course"/.test(home), "表紙：公立高校・共通テストのコースの中身（模試のデータを読む）を読みこまない");
  // 塾・教室向けのご案内、導入のご案内、先生の方へ
  const juku = need("app/juku/page.tsx", ["href={SEKI_HREF}", "href={SHIRYO_HREF}"]);
  ok(juku.split("href={SEKI_HREF}").length - 1 >= 2 && juku.split("href={SHIRYO_HREF}").length - 1 >= 2, "/juku：コースの席・資料の一覧への入口は、2か所ずつ（コースの節と、料金の節）");
  need("app/donyu/page.tsx", ["href={SEKI_HREF}", "href={SHIRYO_HREF}"]);
  need("app/donyu/gakko/page.tsx", ["href={SEKI_HREF}", "href={SHIRYO_HREF}"]);
  need("components/toc/TeacherPriceMap.tsx", ["href={SEKI_HREF}", "href={SHIRYO_HREF}"]);
  need("app/learn/sensei/page.tsx", ["href={SHIRYO_HREF}"]);
  // コースのしおり（一覧と3つ）・お見積もり・ダッシュボード・コースの名簿
  const idx = need("app/juku/course/page.tsx", ["href={SEKI_HREF}", "href={SHIRYO_HREF}", KOKO_NAME.length ? "KOKO_NAME" : "", "KYOTSU_NAME"]);
  ok(!/[0-9]\s*円/.test(idx) && !idx.includes("yen("), "コースのしおりの一覧に、値段を書かない");
  for (const c of ["sogo", "koko", "kyotsu"]) need(`app/juku/course/${c}/page.tsx`, ["href={SEKI_HREF}"]);
  need("app/juku/mitsumori/page.tsx", ["href={SEKI_HREF}"]);
  need("app/juku/dashboard/page.tsx", ["href={SEKI_HREF}", "href={SHIRYO_HREF}"]);
  need("app/juku/course/meibo/page.tsx", ["href={SEKI_HREF}"]);
  need("app/juku/course/meibo/exam-view.tsx", ["href={SEKI_HREF}"]);
  // 先生用のメニュー
  need("components/juku/JukuNav.tsx", [`{ key: "shiryo", label: "資料", href: "${SHIRYO_HREF}" }`]);
  // 導入のご案内のフォームの、受けつけのメール（お待ちのあいだに、ご覧いただけるもの）
  need("lib/donyu/inquiry.ts", ["${BASE}${SHIRYO_HREF}"]);
  // サイトマップ・llms.txt
  need("app/sitemap.ts", ["${base}" + SEKI_HREF, "${base}" + SHIRYO_HREF]);
  need("public/llms.txt", [`https://app.bluespring.co.jp${SEKI_HREF}`, `https://app.bluespring.co.jp${SHIRYO_HREF}`]);

  // ---- 生徒のページからは、席・料金のページへ行けない ----
  const walk = (dir: string): string[] => readdirSync(dir).flatMap((d) => (statSync(join(dir, d)).isDirectory() ? walk(join(dir, d)) : [join(dir, d)]));
  const student = [...walk("app/juku/home"), "components/juku/JukuHomeView.tsx", "components/juku/KokoMine.tsx", "components/juku/KyotsuMine.tsx", "components/juku/CourseCheck.tsx", "components/juku/CourseKou.tsx", "components/juku/KadaiToday.tsx"].filter((f) => /\.tsx?$/.test(f));
  for (const f of student) {
    const src = read(f);
    ok(!/SEKI_HREF|SHIRYO_HREF|\/juku\/course\/seki|\/juku\/shiryo|JukuNav\b/.test(src.replace(/^\s*\/\/.*$/gm, "")), `${f}（生徒の画面）から、席・資料のページや先生用のメニューへつないでいる`);
  }

  if (errors.length) {
    console.error(`✗ ${errors.length} 件`);
    for (const e of errors.slice(0, 60)) console.error("  - " + e);
    process.exit(1);
  }
  console.log(`✓ 資料の一覧とコースの席のページの点検：問題なし（組 ${SHIRYO.length}・資料 ${items.length}・うち PDF ${listed.size}・先生カード ${SEKI_CARD_TOTAL}・表 ${SEKI_MATRIX.length}行）`);
}

main();
