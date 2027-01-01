// 学校・自治体の方への入口（/donyu/gakko）と、2027-01-01・01-02 に足した記事7本・記事の案内ボタン・「どの席にもプラスルーム」の段（/donyu・/juku）の点検。
//   npx tsx scripts/check-donyu-gakko.ts
//   ・学校あての決まり：「対面での指導は行っていません」「出席の扱いは、校長先生のご判断」が入っているか
//   ・使わない言葉（No.1・合格率・成績が上がる・最短・最速・出席認定・出席になる・個別指導 など）が入っていないか
//   ・教材の「無料」に「一部の機能は有料」が添えてあるか（「無料お試し」「無料登録」は、お試し・登録のこと）
//   ・値段を、文の中に数字で書いていないか（lib/team-pass/pricing.ts・lib/plus/config.ts から出す）
//   ・記事の案内ボタン：plus（保護者の方へ）は、保護者むけの記事（katei・noSeasonPass）だけが使っているか。行き先が合っているか
import { readFileSync } from "node:fs";
import { CTA_HREF } from "../components/GuideCta";
import { FAQ_PICK, JICHITAI, MEXT_NOTICE, PLUS_FOR, PLUS_SEAT_NOTE, PLUS_SEAT_TITLE, plusSeatLead, SCHOOL_NOTES, STEPS3 } from "../lib/donyu/gakko";
import { donyuFaq } from "../lib/donyu/content";
import { GUIDE_ARTICLES } from "../lib/guide";
import { PLUS } from "../lib/plus/config";

const errors: string[] = [];
const ok = (cond: boolean, msg: string) => {
  if (!cond) errors.push(msg);
};

const BAD = ["No.1", "ナンバーワン", "合格率", "成績が上が", "成績アップ", "最短", "最速", "出席認定", "出席になる", "個別指導", "塾レベル", "塾と同じ", "ラーニングパスポート", "オンライン自習室", "絶対", "かならず上が"];
/** 教材の「無料」に、「一部の機能は有料」が添えてあるか（お試し・登録・先生は無料、は別のこと） */
const freeOk = (t: string) => {
  const rest = t.replace(/無料お試し|無料登録|無料のお試し|先生は無料|登録なしの無料|0円/g, "");
  return !rest.includes("無料") || t.includes("一部の機能は有料");
};

// ---- ページの文（lib/donyu/gakko.ts）----
const texts: string[] = [...STEPS3.flatMap((s) => [s.pill, s.title, s.text]), ...PLUS_FOR.flatMap((p) => [p.who, ...p.items]), ...SCHOOL_NOTES, ...JICHITAI, MEXT_NOTICE.label, PLUS_SEAT_TITLE, plusSeatLead(), PLUS_SEAT_NOTE.before + PLUS_SEAT_NOTE.link + PLUS_SEAT_NOTE.after];
for (const t of texts) {
  for (const b of BAD) ok(!t.includes(b), `使わない言葉「${b}」：${t}`);
  ok(freeOk(t), `「無料」に「一部の機能は有料」が無い：${t}`);
}
ok(SCHOOL_NOTES.some((t) => t.includes("対面での指導は行っていません")), "学校あて：「対面での指導は行っていません」が無い");
ok(SCHOOL_NOTES.some((t) => t.includes("出席の扱いは、校長先生のご判断")), "学校あて：「出席の扱いは、校長先生のご判断」が無い");
ok(MEXT_NOTICE.url.startsWith("https://www.mext.go.jp/"), "通知のリンクが、文部科学省のページでない");
ok(PLUS_FOR.some((p) => p.items.some((t) => t.includes("点数や、お子さんが書いた文は届きません"))), "保護者の方に届くもの：「点数は届かない」が無い");

const src = readFileSync("lib/donyu/gakko.ts", "utf8").replace(/^\s*\/\/.*$/gm, "");
ok(!/[1-9]\d*円/.test(src), "lib/donyu/gakko.ts に、値段を数字で書いている（pricing.ts・config.ts から出す）");
const page = readFileSync("app/donyu/gakko/page.tsx", "utf8").replace(/^\s*\/\/.*$/gm, "");
ok(!/月\s?\d{3,}\s?円/.test(page), "app/donyu/gakko/page.tsx に、値段を数字で書いている");
ok(page.includes('firstKind="school"'), "フォームのはじめの種類が「中学校・高校」になっていない");
ok(page.includes("SCHOOL_NOTES") && page.includes("MEXT_NOTICE"), "ページが、学校あての注意と通知のリンクを出していない");
for (const b of BAD) ok(!page.includes(b), `ページに、使わない言葉「${b}」`);

// ---- 「どの席にもプラスルーム」の段（/donyu・/juku の料金のところ。2027-01-01）----
ok(PLUS_SEAT_TITLE.includes(PLUS.full), "段の題に、プラスルームの名前が無い");
ok(plusSeatLead().includes(`月${PLUS.price.monthly}円（税込）`), "段の説明：ご家庭での値段に（税込）が無い");
ok(plusSeatLead().includes("席の料金だけで使えます"), "段の説明：「席の料金だけで使えます」が無い");
const seatPart = readFileSync("components/donyu/PlusForSeats.tsx", "utf8").replace(/^\s*\/\/.*$/gm, "");
ok(!/\d{3,}\s?円/.test(seatPart), "components/donyu/PlusForSeats.tsx に、値段を数字で書いている");
ok(seatPart.includes("PLUS.parentPath"), "段の下の注：保護者の方のページへのリンクが無い");
for (const f of ["app/donyu/page.tsx", "app/juku/page.tsx"]) {
  const t = readFileSync(f, "utf8");
  ok((t.match(/<PlusForSeats\b/g) ?? []).length === 1, `${f}：「どの席にもプラスルーム」の段が、1つだけ入っていない`);
  const iSeat = t.indexOf("税込・先生1人は無料"), iPlus = t.indexOf("<PlusForSeats");
  ok(iSeat > 0 && iPlus > iSeat && iPlus - iSeat < 600, `${f}：段が、席の値段のすぐ下に無い`);
}

// よくある質問：選ぶ文が、/donyu の質問に見つかるか
const faq = donyuFaq({ priceLine: "x", trial: "y" });
for (const q of FAQ_PICK) ok(faq.filter((f) => f.q.startsWith(q)).length === 1, `よくある質問が見つからない（/donyu の文が変わった？）：${q}`);

// ---- 記事の案内ボタン ----
ok(CTA_HREF.gakko === "/donyu/gakko", "案内ボタン gakko の行き先");
ok(CTA_HREF.plus === PLUS.parentPath, "案内ボタン plus の行き先は、保護者の方のページ");
ok(CTA_HREF.donyu === "/donyu", "案内ボタン donyu の行き先");
for (const a of GUIDE_ARTICLES) {
  if (a.cta.app === "plus") {
    ok(a.topic === "katei" && a.noSeasonPass === true, `plus の案内は、保護者むけの記事（katei・noSeasonPass）だけ：${a.slug}`);
    ok(a.cta.text.includes(`お試しの${PLUS.trialDays}日は0円`) && a.cta.text.includes(`月${PLUS.price.monthly}円`), `plus の案内の文に、値段とお試しが無い：${a.slug}`);
  }
}

// ---- 足した記事（2027-01-01 の4本・01-02 の3本）----
const NEW = [
  "gakko-zukai-kyozai-tsukaikata",
  "futoko-kateigakushu-sensei",
  "kateigakushu-kiroku-tsuzukeru",
  "kateigakushu-kyo-yaru-4tsu",
  "fukushu-itsu-hi-o-akete",
  "tanmatsu-mochikaeri-kadai",
  "gakushu-shien-gakunen-chigau",
];
// 01-02 からの記事：値段・日数を、文の中に数字で書かない（lib/plus/config.ts・lib/donyu/content.ts から出す）。出典は、役所か論文のページだけ
const NO_NUMBERS = ["fukushu-itsu-hi-o-akete", "tanmatsu-mochikaeri-kadai", "gakushu-shien-gakunen-chigau"];
for (const slug of NO_NUMBERS) {
  const code = readFileSync(`lib/guide/articles/${slug}.ts`, "utf8").replace(/^\s*\/\/.*$/gm, "");
  ok(!/[1-9]\d*円/.test(code), `${slug}：値段を、文の中に数字で書いている`);
  ok(!/\d+日の無料お試し|\d+日間の無料/.test(code), `${slug}：お試しの日数を、文の中に数字で書いている`);
  const a = GUIDE_ARTICLES.find((x) => x.slug === slug);
  ok(!!a && a.sources.every((s) => /^https:\/\/([a-z0-9-]+\.)*(go\.jp|nih\.gov)\//.test(s.url)), `${slug}：出典が、役所か論文のページでない`);
}
for (const slug of NEW) {
  const a = GUIDE_ARTICLES.find((x) => x.slug === slug);
  ok(!!a, `記事が一覧に無い：${slug}`);
  if (!a) continue;
  const body = [a.title, a.description, a.lead, ...a.sections.flatMap((s) => [s.heading, ...s.blocks.flatMap((b) => ("text" in b ? [b.text] : "items" in b ? b.items : []))]), ...a.faq.flatMap((f) => [f.q, f.a]), a.cta.heading, a.cta.text, a.cta.button];
  for (const t of body) {
    for (const b of BAD) ok(!t.includes(b), `${slug}：使わない言葉「${b}」：${t.slice(0, 40)}`);
    ok(freeOk(t), `${slug}：「無料」に「一部の機能は有料」が無い：${t.slice(0, 60)}`);
  }
  ok(a.noSeasonPass === true, `${slug}：noSeasonPass（受験の案内を出さない）`);
  ok(a.sources.length > 0 && a.sources.every((s) => s.url.startsWith("https://")), `${slug}：出典`);
}
const sensei = GUIDE_ARTICLES.filter((a) => a.cta.app === "gakko");
ok(sensei.length >= 3, "先生むけの記事（案内 gakko）が3本より少ない");
for (const a of sensei) {
  const all = JSON.stringify(a);
  ok(all.includes("対面での指導は行っていません") || all.includes("対面での指導を行っておらず"), `${a.slug}：「対面での指導は行っていません」が無い`);
  ok(all.includes("校長先生"), `${a.slug}：出席の扱い（校長先生のご判断）が無い`);
}

// 塾や支援の場むけの記事（案内 donyu）：対面での指導は行っていない・成績は約束しない、と書く
for (const a of GUIDE_ARTICLES.filter((x) => x.cta.app === "donyu")) {
  const all = JSON.stringify(a);
  ok(all.includes("対面での指導は行っていません"), `${a.slug}：「対面での指導は行っていません」が無い`);
  ok(all.includes("約束するもの"), `${a.slug}：「成績の向上を約束するものではない」が無い`);
}

if (errors.length) {
  console.error(`✗ ${errors.length} 件`);
  for (const e of errors) console.error("  - " + e);
  process.exit(1);
}
console.log(`✓ 学校・自治体の方への入口と、記事${NEW.length}本・案内ボタンの点検：問題なし（文 ${texts.length}・記事 ${NEW.length}）`);
