import type { ExamPoolSection } from "../pool/types";
import type { Question } from "@/lib/moshi/types";
import type { DaimonSpec } from "../types";
import type { UnivExam, UnivTier } from "./types";
import { build, G, JUKU, KAIWA, V2000, type Text } from "./kankan-eigo-kit";
import { READ } from "./kankan-eigo-read";
import { GRAM_KWANSEI, GRAM_RITSUMEI, NARABE, SEIJO_KWANSEI, TALK } from "./kankan-eigo-talk";
import { CHUKEN_READ, CHUKEN_TALK } from "./chuken-eigo-read";
import { CHUKEN_READ_2 } from "./chuken-eigo-read-2";
import { READ_2 } from "./kankan-eigo-read-2";
import { TASU_GRAM, TASU_SEIJO } from "./eigo-tasu-2027";
import { C_GRAM, C_IDIOM, C_SEIJO, C_VOCAB } from "./chuken-eigo-gram";

// 産近甲龍・日東駒専などの 英語の型 (2026-12-29)。新しく書いた標準的な英文を中心に、関関同立の型のために書いた英文も使う。
// 形式を確かめたもの:
//   京都産業 https://www.kyoto-su.ac.jp/admissions/assets/pdf/general_english_lecture_2026_ksu.pdf （大学の対策資料：80分・100点・全問マーク式・大問8題。語句補充6・内容把握7・言いかえ4・会話8・文整序2・空所4・文法15・語彙6）
//   東洋 https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/event/taisakuwebstyle/past_exam_eigo_resume_2026.pdf （大学の過去問解説：60分・100点・大問5題。長文2・文法約10・会話約6・整序約8）
//   日本 https://www.nihon-u.ac.jp/assets/ippan_i_260519.pdf （2027年度 N全学統一方式：外国語60分・100点）、大問の内容は https://search.keinet.ne.jp/topics/33/2267 （2026年度の分析：大問8題・45問・すべて選択式）
//   龍谷 https://search.keinet.ne.jp/2505sp/topics/33_sp （2026年度の分析：大問4題・全問マーク式。長文15・長文5・会話・整序5）。時間は目安
//   駒澤 https://search.keinet.ne.jp/topics/33_sp/2216 （2026年度の分析：60分・大問9題・50問・全問マーク式）
//   甲南 https://ch.konan-u.ac.jp/themes/konan/about/assets/pdf/goutai-02.pdf （大学の資料：前期日程70分、大問4題＝約800語と約400語の読解・文法の空所補充・会話文の空所補充）
//   國學院 https://search.keinet.ne.jp/2213/topics/33 （2026年度の分析：大問4題・37問・すべて選択式。英語・現代文）。時間は目安
//   近畿 https://jyuke-labo.com/daigakujyukentaisaku/kinkidaigaku/kamokubetsu/ （受験情報サイト：60分・100点・全問マーク式。大学の資料では未確認）。大問の数は目安
//   成蹊 https://www.seikei.ac.jp/university/s-net/pdf/2027_admission_guidelines.pdf （2027年度 E方式：英語90分・全科目マークシート）
//   成城 https://admission.seijo.ac.jp/application/files/2217/9392/4062/2027_ippan_boshuyoko.pdf （2027年度 S方式：英語80分・全問マーク式）
//   明治学院 https://www.meijigakuin.ac.jp/admission/guidelines/guide_ippan/book.pdf （2027年度 A日程：外国語 13:50〜15:00＝70分）
//   武蔵 https://www.musashi.ac.jp/admissions/ahdlv30000000p0g-att/2027_yoko.pdf （2027年度 一般方式：英語60分・マークシート）
//   専修 https://www.senshu-u.ac.jp/admission/faq.html （英語はマーク式）。時間は目安
//   この5大学は、大問の数と小問の数を大学の資料で確かめられなかったので、目安と書いた
// 2026-12-29 の夜に足した大学（どれも大学の要項・入試ガイドで確かめた）:
//   南山 https://www.nanzan-u.ac.jp/admission/nyushi/shubetsu/pdf/2027/ippan.pdf （2027年度 一般入試：外国語90分・国語90分・地歴/数学60分。配点は学科によってちがう）
//   名城 https://www.meijo-u.ac.jp/admissions/assets/pdf/faculties/doc/ippan_yoko.pdf （2027年度 A方式：各60分・100点、文系の学部は全科目マーク、理工の数学・理科は90分）
//   中京 https://nc.chukyo-u.ac.jp/conts/wp-content/uploads/A-1.pdf （2027年度 前期日程A方式：各60分・100点。英語は全問マーク、国語は大問1〜3が必須で4古文か5漢文を選ぶ）
//   北海学園 https://www.hgu.jp/examination/pdf/examination-requirements_01.pdf （2027年度：各60分、国語・外国語はマークシート、国語に古文・漢文はふくまない）
//   福岡 https://nyushi.fukuoka-u.ac.jp/cms/wp-content/uploads/2026/11/ippan.pdf （令和9年度 前期日程：外国語・国語・選択科目 各70分・100点、理工の数学90分。漢文の独立問題はなし）
//   獨協 https://nyushi.dokkyo.ac.jp/wp-content/uploads/2026/06/35b296dd49d7ce5ebb466a52c3df57c6.pdf （2027年度 受験の手引き：各60分。国語は近代以降の文章）
//   神奈川 https://www.kanagawa-u.ac.jp/admissions/faculty/about_application/general/file/general_yoko2026.pdf （2026年度 全学統一型：各70分・100点。国語は漢文をのぞく）
//   京都女子 https://www.kyoto-wu.ac.jp/nyushi/daigaku/grd7hl0000004upq-att/eotv8r000000097w.pdf （2027年度 前期3科目型：英語60分・100点、ほかの2科目は合わせて120分）
//   摂南 https://www.setsunan.ac.jp/upload/news/attach/guide_d_0320.pdf （2027年度：試験時間は60分、全科目マークセンス方式）
//   愛知 https://adm.aichi-u.ac.jp/assets/pdf/ippan/ippan_guide.pdf （2027年度 スタンダード方式：外国語80分・国語80分・地歴公民数学60分、各100点。外国語は全問マーク、国語は約7割がマーク。国語は古文か漢文を選ぶ）
//   東北学院 https://www.tohoku-gakuin.ac.jp/admission/admissions/files/guidebook/2027/general.pdf （2027年度 前期日程：外国語10:00〜11:00、選択2科目12:30〜14:30、各100点。英語は全問マーク、国語・理科は一部マーク。国語に古文・漢文はふくまない）
//   東海 https://www.u-tokai.ac.jp/uploads/2021/02/3138531a9456e7e37c3281d7a941b022.pdf （2027年度 全学部統一選抜・一般選抜：各時限70分・100点。全学部統一選抜はマークシートで、国語に古文・漢文はふくまない）
//   帝京 https://www.teikyo-u.ac.jp/application/files/5017/5496/5079/02_2026.pdf （2026年度：英語60分、選択2科目で120分、各100点。マークシートと記述。国語に古文・漢文はふくまない）
//   工学院 https://secure.nanaop-web.com/kogakuin/admission_guide_2027/pdf/admission_guide.pdf （2027 入試ガイド S日程・A日程：数学90分・英語70分・理科80分・国語60分、各100点。国語は建築学部だけで、古文・漢文をのぞく）
//   東京都市 https://www.comm.tcu.ac.jp/nyushi/exam/mod/exam_previous/ （前期：理科か地歴90分・数学か国語90分・英語80分、各100点。英語と理科はマーク・記述併用、数学は記述、地歴は全問マーク。国語は近代以降の文章だけ。ページに年度の表記なし。2026年12月に確認）
//   東京電機 https://www.dendai.ac.jp/special2027/youkou/viewerpdf/web/yoko.pdf （2027年度 前期：数学90分・理科か国語70分・英語60分、各100点。記述式問題をふくむ。国語は古文・漢文をのぞく）
//   大阪工業 https://www.oit.ac.jp/admission/digital_pamphlet/book_youkou2027_all/book/#target/page_no=42 （2027年度 前期A日程：各70分・150点。英語マーク、数学・物理・化学は記述、生物マーク、国語は漢字だけ記述。国語は古文・漢文をのぞく）
//   津田塾 https://www.tsuda.ac.jp/admissions/ug-general/cipsia0000005pgh-att/application2027.pdf （2027年度 A方式：外国語100分・200点（学科により80分・90分）、国語80分・100点、地歴か数学60分・100点、数学科の数学90分・200点。記述式をふくむ。古文・漢文の独立問題は出さない）
//   東京女子 https://www.twcu.ac.jp/admission/ippan2027/2027ippan.pdf （2027年度 個別学力試験型 11ページ：国語90分・150点、地歴か数学60分・100点、外国語90分・150点。情報数理は数学イか理科60分・100点）
//   日本女子 https://www.jwu.ac.jp/unv/admission/exam/ct6r0e0000007526-att/2027general.pdf （2027年度 個別選抜型：全科目70分・各100点（学科により傾斜）。国語は漢文をのぞく。記述式を出し、一部の科目はマーク式を併用＝47ページ）
//   同志社女子 https://www.dwc.doshisha.ac.jp/admissions/exam_information/overview/general_bef （2027年度 前期日程：各60分・100点。国語は漢文をのぞく。数学は薬学部のほかは数学Ⅰ・Aだけ。理科は化学か生物）
//   神戸学院 https://admission.kobegakuin.ac.jp/kobegakuin_cms/wp-content/uploads/2027youkou.pdf （2027年度 前期スタンダード型：各70分・150点・100％マークセンス。国語は漢文をのぞく。数学はⅠ・Ⅱ・A）
//   追手門学院 https://nyushi.otemon.ac.jp/admission/ippan-kyou-3/ （2027年度 前期 3教科型：各60分・100点・マーク式。国語は古文・漢文をのぞく）
//   桃山学院 は、要項の自動取得が断られているので作らない
//   順天堂（医） https://www.juntendo.ac.jp/assets/2027_Juntendo_Med_NyugakuShikenYoukou.pdf （2027年度 A方式 30ページ：理科2科目120分・200点、英語80分・200点、数学70分・100点）
//   日本医科 https://www.nms.ac.jp/college/nyushi-book/pdf_2027/guidelines_2027.pdf （2027年度 前期 6ページ：英語90分・300点、数学90分・300点、理科2科目120分・400点）
//   慈恵 https://www.jikei.ac.jp/wp-content/uploads/2026/10/Application_Guidelines_for_Admission_2027.pdf （2027年度 5ページ：理科2科目130分・200点、数学100分・100点、英語60分・100点。全科目記述式）
//   昭和医科 https://adm.showa-u.ac.jp/albums/abm.php?d=2405&f=abm00074504.pdf （2027年度 医学部Ⅰ期 10ページ：英語と数学か国語で140分・各100点、理科2科目140分・200点）
//   東京医科 https://admissions-tokyo-med.jp/wp-content/uploads/2024/12/2027bosyuyoukou_ippan.pdf （2027年度 8〜9ページ：理科2科目120分・200点、数学60分・100点、英語60分・100点。マークシート方式）
//   関西医科 https://www.kmu.ac.jp/juk/fom/exam/i8fca000000009if-att/R09_admission-requirements.pdf （2027年度 前期 14ページ：理科2科目120分・200点、英語80分・150点、数学90分・150点）
//   大阪医科薬科（医） https://www.ompu.ac.jp/admission/undergraduate/qt931k000000801q-att/afif3u000000fsvj.pdf （2027年度 前期：数学90分・100点、理科2科目120分・200点、英語80分・100点）
//   東京薬科 https://www.toyaku.ac.jp/examinee/admissions/about/info-pharmacy/ （2027年度 B方式：化学70分・150点、英語60分・100点、数学80分・100点。数学は数列・ベクトルをふくみ、数学Ⅲをふくまない）
//   明治薬科 https://www.my-pharm.ac.jp/files/co/shiken/general_s_2027.pdf （2027年度 B方式前期 14ページ：英語・数学・化学 各70分・100点。範囲は東京薬科と同じ）
//   星薬科 https://www.hoshi.ac.jp/admission/wp-content/uploads/sites/7/2026/07/bosyu2027.pdf （2027年度 B方式 10ページ：数学80分、化学70分、英語70分、各100点。マークシート方式）
//   神戸薬科 https://www.kobepharma-u.ac.jp/exam/admissions/ の2027年度 募集要項32ページ （A日程：数学60分・100点、化学100分・200点、英語60分・100点。化学と数学は記述式、英語はマークシート）
//   大阪医科薬科（薬） https://www.ompu.ac.jp/admission/undergraduate/pharm/qt931k0000000uii-att/of2vmg000000pnnt.pdf （2027年度 一般A 23ページ：化学か生物90分・150点、英語75分・100点、数学75分・100点）
//   京都薬科 は、大学のページを自動で読めなかったので作らない
// 部品にない大問（言いかえ・短文の論理把握・英文の中の整序など）は入れず、format に書く。

type Slot =
  | { t: string; k: "fill" | "read" | "mix"; n: number; p: number } // 長文
  | { t: string; k: "talk"; n: number; p: number }
  | { t: string; k: "gram" | "vocab" | "idiom" | "seijo"; n: number; p: number }
  | { t: string; k: "para"; n: number; p: number };

const qsOf = (xs: ExamPoolSection[]) => xs.flatMap((x) => x.section.questions as Question[]);
const chunk = <T,>(xs: T[], n: number) => Array.from({ length: Math.floor(xs.length / n) }, (_, i) => xs.slice(i * n, i * n + n));
/** 新しい問いと前の問いを、交互にまぜる */
const zip = <T,>(a: T[], b: T[]) => { const out: T[] = []; for (let i = 0; i < Math.max(a.length, b.length); i++) { if (a[i]) out.push(a[i]); if (b[i]) out.push(b[i]); } return out; };
// 2027-01-02：新しい文法の問い（TASU_GRAM）は、最後に足す（前からの節の組み合わせを変えないため）
const GRAM_ALL = [...zip(C_GRAM, [...qsOf(GRAM_KWANSEI), ...qsOf(GRAM_RITSUMEI.slice(0, 2))]), ...TASU_GRAM];
const VOCAB_ALL = zip(C_VOCAB, qsOf(GRAM_RITSUMEI.slice(2)));
const SEIJO_ALL = [...zip(C_SEIJO, qsOf(SEIJO_KWANSEI)), ...TASU_SEIJO];
// 新しい英文は、かならず最後に足す（並び順で大問に分けているので、途中に入れると、これまでの回の組み合わせが変わる）
const ALL_READ = [...CHUKEN_READ, ...READ, ...CHUKEN_READ_2, ...READ_2];
const ALL_TALK = [...CHUKEN_TALK, ...TALK];
const count = (t: Text, c: string) => t.qs.filter((q) => q.id.startsWith(c)).length;

function ask(t: Text, k: "fill" | "read" | "mix", n: number): string[] | null {
  const ids = (c: string) => t.qs.filter((q) => q.id.startsWith(c)).map((q) => q.id);
  const [b, u, c] = [ids("b"), ids("u"), ids("c")];
  if (k === "fill") return b.length >= n ? b.slice(0, n) : null;
  if (k === "read") { const xs = [...u, ...c]; return xs.length >= n ? [...u.slice(0, Math.max(0, n - Math.min(c.length, n))), ...c.slice(0, n)].slice(0, n) : null; }
  const nc = Math.min(c.length, Math.ceil(n * 0.45));
  const nu = Math.min(u.length, Math.floor(n * 0.2));
  const nb = n - nc - nu;
  return b.length >= nb ? [...b.slice(0, nb), ...u.slice(0, nu), ...c.slice(0, nc)] : null;
}

const LEAD: Record<Slot["k"], string> = {
  fill: "次の英文を読み、空所に入る最も適切なものを選べ。",
  read: "次の英文を読み、問いに答えよ。",
  mix: "次の英文を読み、空所に入る最も適切なものを選べ。また、内容などに関する問いに答えよ。",
  talk: "次の対話文を読み、空所に入る最も適切なものを選べ。",
  gram: "次の各問いに答えよ。", vocab: "次の各問いに答えよ。", idiom: "次の各問いに答えよ。",
  seijo: "次の各日本文に合うように、語句を並べかえて英文を完成させよ。",
  para: "次の段落A〜Fは、Aを最初として正しい順に並べると、1つのまとまった文章になる。問いに答えよ。",
};

interface Spec { slug: string; univ: string; tier: UnivTier; order: number; minutes: number; basis: string; format: string; d: Slot[] }

function make(s: Spec): UnivExam {
  const key = `${s.slug}-eigo`;
  const pool: ExamPoolSection[] = [];
  const sections: DaimonSpec[] = [];
  const longs = s.d.filter((x) => x.k === "fill" || x.k === "read" || x.k === "mix");
  s.d.forEach((d, i) => {
    const tag = `${key}:${i + 1}`;
    const n = i + 1;
    let xs: ExamPoolSection[] = [];
    if (d.k === "fill" || d.k === "read" || d.k === "mix") {
      // 長文の大問が2つ以上ある型では、同じ回に同じ英文が出ないように、英文を大問ごとに分ける
      const all = ALL_READ.filter((t) => ask(t, d.k as "fill", d.n));
      const at = longs.indexOf(d);
      const mine = longs.length === 1 ? all : all.filter((t) => ALL_READ.indexOf(t) % longs.length === at);
      xs = mine.flatMap((t) => build({ ...t, uses: [{ univ: key, n, ask: ask(t, d.k as "fill", d.n)!, lead: LEAD[d.k] }] }).map((x) => x.entry));
    } else if (d.k === "talk") {
      xs = ALL_TALK.filter((t) => count(t, "b") >= d.n).flatMap((t) => build({ ...t, uses: [{ univ: key, n, unit: KAIWA, lead: LEAD.talk, ask: t.qs.filter((q) => q.id.startsWith("b")).slice(0, d.n).map((q) => q.id) }] }).map((x) => x.entry));
    } else if (d.k === "para") {
      xs = NARABE.map((p) => ({ ...p, tag, section: { ...p.section, id: `${key}-${p.section.id}`, pick: d.n } }));
    } else {
      const src = { gram: GRAM_ALL, vocab: VOCAB_ALL, idiom: C_IDIOM, seijo: SEIJO_ALL }[d.k];
      const unit = { gram: G("domeishi"), vocab: V2000, idiom: JUKU, seijo: G("bunkei") }[d.k];
      xs = chunk(src, d.n).map((qs, j) => ({ unit, tag, section: { id: `${key}-${d.k}-${j + 1}`, title: `${d.t}（${j + 1}）`, lead: LEAD[d.k], style: "mix", examOnly: true, questions: qs.map((q, m) => ({ ...q, id: `${key}-${d.k}-${j + 1}-${m + 1}` })) } }) as ExamPoolSection);
    }
    if (xs.length < 2) throw new Error(`${key} 第${n}問の題が足りない`);
    pool.push(...xs);
    sections.push({ title: `第${n}問　${d.t}`, lead: LEAD[d.k], count: [d.n, d.n], mix: [0.35, 0.5, 0.15], points: d.p, prefer: ["gram", "vocab", "idiom", "seijo"].includes(d.k) ? "single" : "material", poolTag: tag });
  });
  return { key, univ: s.univ, kamoku: "英語", tier: s.tier, order: s.order, basis: s.basis, format: s.format, minutes: s.minutes, groups: ["語彙", "文法", "技能"], sections, pool };
}

const T: UnivTier = "産近甲龍・日東駒専など";
const MED: UnivTier = "私立の医・薬系";
export const CHUKEN_EIGO: UnivExam[] = [
  make({
    slug: "kyosan", univ: "京都産業大学", tier: T, order: 300, minutes: 80,
    basis: "一般選抜［前期日程］の傾向を参考（80分・100点・全問マーク式・大問8題は、大学の対策資料で確認。この模試は大問6題にまとめた）",
    format: "大問6題・80分・100点。語句補充の長文、内容把握の長文、会話文、段落の並べかえ、文法・語法、語彙（言いかえ・短文の論理把握の大問はふくまない）。",
    d: [{ t: "長文読解（語句補充）", k: "fill", n: 6, p: 16 }, { t: "長文読解（内容把握）", k: "read", n: 7, p: 27 }, { t: "会話文（空所補充）", k: "talk", n: 6, p: 18 }, { t: "段落の並べかえ", k: "para", n: 5, p: 14 }, { t: "文法・語法", k: "gram", n: 15, p: 18 }, { t: "語彙", k: "vocab", n: 6, p: 7 }],
  }),
  make({
    slug: "kindai", univ: "近畿大学", tier: T, order: 301, minutes: 60,
    basis: "一般入試（医学部をのぞく）の傾向を参考（60分・100点は2027年度の入学試験要項で、全問マーク式は受験情報サイトで確認。大問の数・大問ごとの配点は目安。本番の形式は、大学の入試要項と過去問で確かめてください）",
    format: "大問6題・60分・100点（目安）・すべて選択と並べかえ。会話文、空所補充の長文、文法・語法、語彙、語句整序、内容理解の長文。",
    d: [{ t: "会話文（空所補充）", k: "talk", n: 6, p: 18 }, { t: "長文読解（空所補充）", k: "fill", n: 6, p: 18 }, { t: "文法・語法", k: "gram", n: 8, p: 16 }, { t: "語彙", k: "vocab", n: 5, p: 10 }, { t: "語句整序", k: "seijo", n: 4, p: 16 }, { t: "長文読解（内容理解）", k: "read", n: 7, p: 22 }],
  }),
  make({
    slug: "ryukoku", univ: "龍谷大学", tier: T, order: 302, minutes: 70,
    basis: "一般選抜の傾向を参考（大問4題・全問マーク式は、予備校の2026年度の分析による。前期日程 文系型の70分・100点は2027年度の入試ガイドで確認。大問ごとの配点は目安。本番の形式は、大学の入試要項と過去問で確かめてください）",
    format: "大問4題・70分・100点。長文読解2題、会話文、語句整序。",
    d: [{ t: "長文読解（総合）", k: "mix", n: 11, p: 42 }, { t: "長文読解（内容理解）", k: "read", n: 5, p: 20 }, { t: "会話文（空所補充）", k: "talk", n: 6, p: 18 }, { t: "語句整序", k: "seijo", n: 5, p: 20 }],
  }),
  make({
    slug: "konan", univ: "甲南大学", tier: T, order: 303, minutes: 70,
    basis: "一般選抜（前期日程）の傾向を参考（70分・大問4題と、その内容は、大学の入試対策の資料で確認。配点・小問の数は目安）",
    format: "大問4題・70分・100点（目安）・すべて選択式。長文読解2題、文法・語法の空所補充、会話文の空所補充。",
    d: [{ t: "長文読解（総合）", k: "mix", n: 11, p: 42 }, { t: "長文読解（総合）", k: "mix", n: 8, p: 28 }, { t: "文法・語法（空所補充）", k: "gram", n: 8, p: 14 }, { t: "会話文（空所補充）", k: "talk", n: 6, p: 16 }],
  }),
  make({
    slug: "kokugakuin", univ: "國學院大学", tier: T, order: 305, minutes: 60,
    basis: "A日程（全学部統一）の傾向を参考（大問4題・すべて選択式・長文の配点が約7割は、予備校の2026年度の分析による。60分・100点・マークセンス方式は2025年度の入学試験要項で確認）",
    format: "大問4題・60分・100点・すべて選択と並べかえ。長文読解2題、文法・語法、語句整序。",
    d: [{ t: "長文読解（総合）", k: "mix", n: 11, p: 36 }, { t: "長文読解（総合）", k: "mix", n: 11, p: 36 }, { t: "文法・語法", k: "gram", n: 7, p: 14 }, { t: "語句整序", k: "seijo", n: 5, p: 14 }],
  }),
  make({
    slug: "nichidai", univ: "日本大学", tier: T, order: 310, minutes: 60,
    basis: "N全学統一方式の傾向を参考（60分・100点は2027年度の入試要項で確認。大問の内容は、予備校の2026年度の分析による。この模試は大問7題にまとめた）",
    format: "大問7題・60分・100点・すべて選択と並べかえ。文法・語法、語彙、熟語、空所補充の英文、内容理解の長文、会話文、語句整序（英文の中の整序はふくまない）。",
    d: [{ t: "文法・語法", k: "gram", n: 6, p: 12 }, { t: "語彙", k: "vocab", n: 6, p: 12 }, { t: "熟語", k: "idiom", n: 6, p: 12 }, { t: "英文の空所補充", k: "fill", n: 5, p: 14 }, { t: "長文読解（内容理解）", k: "read", n: 5, p: 18 }, { t: "会話文", k: "talk", n: 5, p: 14 }, { t: "語句整序", k: "seijo", n: 6, p: 18 }],
  }),
  make({
    slug: "toyo", univ: "東洋大学", tier: T, order: 311, minutes: 60,
    basis: "一般選抜の傾向を参考（60分・100点・大問5題と、その内容は、大学の過去問解説の資料で確認。大問ごとの配点は目安）",
    format: "大問5題・60分・100点・すべて選択と並べかえ。長文読解2題、文法・語彙の空所補充、会話文、語句整序。",
    d: [{ t: "長文読解（総合）", k: "mix", n: 9, p: 30 }, { t: "長文読解（総合）", k: "mix", n: 9, p: 30 }, { t: "語彙・文法（空所補充）", k: "gram", n: 10, p: 14 }, { t: "会話文（空所補充）", k: "talk", n: 6, p: 12 }, { t: "語句整序", k: "seijo", n: 7, p: 14 }],
  }),
  make({
    slug: "komazawa", univ: "駒澤大学", tier: T, order: 312, minutes: 60,
    basis: "全学部統一日程選抜の傾向を参考（60分・大問9題・50問・全問マーク式は、予備校の2026年度の分析による。大問ごとの配点は目安。この模試は大問7題にまとめた）",
    format: "大問7題・60分・100点（目安）・すべて選択と並べかえ。長文読解2題、会話文、語義、文法、熟語、語句整序（グラフの読み取りとアクセントはふくまない）。",
    d: [{ t: "長文読解（内容一致）", k: "read", n: 5, p: 20 }, { t: "長文読解（空所補充）", k: "fill", n: 5, p: 18 }, { t: "会話文", k: "talk", n: 5, p: 14 }, { t: "語彙", k: "vocab", n: 5, p: 10 }, { t: "文法", k: "gram", n: 8, p: 14 }, { t: "熟語・慣用表現", k: "idiom", n: 6, p: 10 }, { t: "語句整序", k: "seijo", n: 5, p: 14 }],
  }),
  make({
    slug: "seikei", univ: "成蹊大学", tier: T, order: 306, minutes: 90,
    basis: "E方式（2教科型・全学部統一）の傾向を参考（90分・全問マークシートは2027年度の入学試験要項で確認。大問の数・小問の数・大問ごとの配点は目安。配点は学部によって換算がある）",
    format: "大問5題・90分・100点（目安）・すべて選択式。空所補充の長文、会話文、文法・語法、長文読解2題。",
    d: [{ t: "長文読解（空所補充）", k: "fill", n: 6, p: 16 }, { t: "会話文（空所補充）", k: "talk", n: 6, p: 14 }, { t: "文法・語法", k: "gram", n: 8, p: 14 }, { t: "長文読解（総合）", k: "mix", n: 9, p: 28 }, { t: "長文読解（内容理解）", k: "read", n: 7, p: 28 }],
  }),
  make({
    slug: "seijo", univ: "成城大学", tier: T, order: 307, minutes: 80,
    basis: "S方式（全学部統一選抜）の傾向を参考（80分・全問マーク式は2027年度の学生募集要項で確認。大問の数・小問の数・大問ごとの配点は目安。配点は学部によってちがう。A方式は記述もある90分の試験）",
    format: "大問5題・80分・100点（目安）・すべて選択と並べかえ。長文読解2題、会話文、文法・語法、語句整序。",
    d: [{ t: "長文読解（総合）", k: "mix", n: 11, p: 34 }, { t: "長文読解（総合）", k: "mix", n: 8, p: 26 }, { t: "会話文（空所補充）", k: "talk", n: 6, p: 15 }, { t: "文法・語法", k: "gram", n: 8, p: 13 }, { t: "語句整序", k: "seijo", n: 4, p: 12 }],
  }),
  make({
    slug: "meigaku", univ: "明治学院大学", tier: T, order: 308, minutes: 70,
    basis: "一般入学試験（A日程・全学部日程）の傾向を参考（70分は2027年度の入学試験要項の時間割で確認。大問の数・小問の数・配点・解答方式は目安。本番の形式は、大学の過去問題で確かめてください）",
    format: "大問5題・70分・100点（目安）・すべて選択と並べかえ。長文読解2題、会話文、文法・語法、語句整序。",
    d: [{ t: "長文読解（総合）", k: "mix", n: 9, p: 32 }, { t: "長文読解（内容理解）", k: "read", n: 6, p: 24 }, { t: "会話文（空所補充）", k: "talk", n: 5, p: 14 }, { t: "文法・語法", k: "gram", n: 10, p: 16 }, { t: "語句整序", k: "seijo", n: 5, p: 14 }],
  }),
  make({
    slug: "musashi", univ: "武蔵大学", tier: T, order: 309, minutes: 60,
    basis: "一般方式の傾向を参考（60分・マークシート方式は2027年度の入学試験要項で確認。大問の数・小問の数・配点は目安）",
    format: "大問5題・60分・100点（目安）・すべて選択と並べかえ。長文読解、空所補充の長文、会話文、文法・語法、語句整序。",
    d: [{ t: "長文読解（内容理解）", k: "read", n: 7, p: 32 }, { t: "長文読解（空所補充）", k: "fill", n: 6, p: 20 }, { t: "会話文（空所補充）", k: "talk", n: 5, p: 15 }, { t: "文法・語法", k: "gram", n: 10, p: 19 }, { t: "語句整序", k: "seijo", n: 4, p: 14 }],
  }),
  make({
    slug: "senshu", univ: "専修大学", tier: T, order: 313, minutes: 60,
    basis: "一般選抜（前期入学試験）の傾向を参考（マーク式は大学のQ&Aで確認。試験時間・大問の数・小問の数・配点は目安。本番の形式は、大学の入学試験要項と過去問で確かめてください）",
    format: "大問6題・60分（目安）・100点・すべて選択と並べかえ。長文読解、空所補充の長文、会話文、文法・語法、熟語、語句整序。",
    d: [{ t: "長文読解（総合）", k: "mix", n: 9, p: 34 }, { t: "英文の空所補充", k: "fill", n: 5, p: 16 }, { t: "会話文", k: "talk", n: 5, p: 14 }, { t: "文法・語法", k: "gram", n: 7, p: 13 }, { t: "熟語・慣用表現", k: "idiom", n: 5, p: 9 }, { t: "語句整序", k: "seijo", n: 5, p: 14 }],
  }),
  make({
    slug: "nanzan", univ: "南山大学", tier: T, order: 314, minutes: 90,
    basis: "一般入試の傾向を参考（90分は2027年度の入学試験要項の時間割で確認。配点は学科によってちがうので、ここでは100点にした。大問の数・解答方式は目安。英米学科のリスニングはふくまない。本番の形式は、大学の入試要項と過去問で確かめてください）",
    format: "大問6題・90分・100点（換算）・すべて選択と並べかえ。長文読解2題、空所補充の長文、会話文、文法・語法、語句整序。",
    d: [{ t: "長文読解（総合）", k: "mix", n: 11, p: 30 }, { t: "長文読解（内容理解）", k: "read", n: 7, p: 24 }, { t: "長文読解（空所補充）", k: "fill", n: 6, p: 14 }, { t: "会話文（空所補充）", k: "talk", n: 6, p: 12 }, { t: "文法・語法", k: "gram", n: 8, p: 10 }, { t: "語句整序", k: "seijo", n: 4, p: 10 }],
  }),
  make({
    slug: "meijo", univ: "名城大学", tier: T, order: 315, minutes: 60,
    basis: "一般選抜A方式（3教科型）の傾向を参考（60分・100点・マーク式は2027年度の要項で確認。大問の数・大問ごとの配点は目安。本番の形式は、大学の入試要項と過去問で確かめてください）",
    format: "大問5題・60分・100点・すべて選択と並べかえ。長文読解、空所補充の長文、会話文、文法・語法、語句整序。",
    d: [{ t: "長文読解（内容理解）", k: "read", n: 7, p: 35 }, { t: "長文読解（空所補充）", k: "fill", n: 6, p: 18 }, { t: "会話文（空所補充）", k: "talk", n: 5, p: 15 }, { t: "文法・語法", k: "gram", n: 8, p: 16 }, { t: "語句整序", k: "seijo", n: 4, p: 16 }],
  }),
  make({
    slug: "chukyo", univ: "中京大学", tier: T, order: 316, minutes: 60,
    basis: "一般選抜 前期日程A方式の傾向を参考（60分・100点は2027年度の入試ガイドで、全問マーク式は大学の2026年度の実績で確認。大問の数・大問ごとの配点は目安。本番の形式は、大学の入試要項と過去問で確かめてください）",
    format: "大問5題・60分・100点・すべて選択式。長文読解、会話文、段落の並べかえ、文法・語法、語彙。",
    d: [{ t: "長文読解（総合）", k: "mix", n: 10, p: 40 }, { t: "会話文（空所補充）", k: "talk", n: 6, p: 18 }, { t: "段落の並べかえ", k: "para", n: 5, p: 15 }, { t: "文法・語法", k: "gram", n: 9, p: 18 }, { t: "語彙", k: "vocab", n: 5, p: 9 }],
  }),
  make({
    slug: "hokkaigakuen", univ: "北海学園大学", tier: T, order: 317, minutes: 60,
    basis: "一般選抜（1部・A日程／B日程）の傾向を参考（60分・マークシート方式は2027年度の要項で確認。配点は学科によって100点か150点。大問の数・大問ごとの配点は目安。本番の形式は、大学の入試要項と過去問で確かめてください）",
    format: "大問5題・60分・100点・すべて選択と並べかえ。長文読解、空所補充の長文、会話文、文法・語法、語句整序。",
    d: [{ t: "長文読解（内容理解）", k: "read", n: 8, p: 38 }, { t: "長文読解（空所補充）", k: "fill", n: 5, p: 15 }, { t: "会話文（空所補充）", k: "talk", n: 6, p: 18 }, { t: "文法・語法", k: "gram", n: 8, p: 15 }, { t: "語句整序", k: "seijo", n: 4, p: 14 }],
  }),
  make({
    slug: "fukudai", univ: "福岡大学", tier: T, order: 318, minutes: 70,
    basis: "前期日程の傾向を参考（70分・100点は令和9年度の入学試験要項で確認。大問の数・大問ごとの配点・解答方式は目安。本番の形式は、大学の入試要項と過去問で確かめてください）",
    format: "大問5題・70分・100点・すべて選択と並べかえ。長文読解、空所補充の長文、文法・語法、会話文、語句整序。",
    d: [{ t: "長文読解（総合）", k: "mix", n: 10, p: 38 }, { t: "長文読解（空所補充）", k: "fill", n: 6, p: 16 }, { t: "文法・語法", k: "gram", n: 10, p: 18 }, { t: "会話文（空所補充）", k: "talk", n: 5, p: 14 }, { t: "語句整序", k: "seijo", n: 4, p: 14 }],
  }),
  make({
    slug: "dokkyo", univ: "獨協大学", tier: T, order: 319, minutes: 60,
    basis: "一般入試（学科別）の傾向を参考（60分は2027年度の受験の手引きで確認。配点は学科によって換算がある。大問の数・大問ごとの配点・解答方式は目安。本番の形式は、大学の入試要項と過去問で確かめてください）",
    format: "大問4題・60分・100点（換算）・すべて選択と並べかえ。長文読解2題、会話文、語句整序。",
    d: [{ t: "長文読解（総合）", k: "mix", n: 10, p: 40 }, { t: "長文読解（内容理解）", k: "read", n: 6, p: 30 }, { t: "会話文（空所補充）", k: "talk", n: 5, p: 15 }, { t: "語句整序", k: "seijo", n: 5, p: 15 }],
  }),
  make({
    slug: "kanagawa", univ: "神奈川大学", tier: T, order: 320, minutes: 70,
    basis: "一般入試（全学統一型）の傾向を参考（70分・100点は2026年度の入学試験要項で確認。大問の数・大問ごとの配点・解答方式は目安。本番の形式は、大学の入試要項と過去問で確かめてください）",
    format: "大問6題・70分・100点・すべて選択と並べかえ。長文読解、空所補充の長文、会話文、文法・語法、熟語、語句整序。",
    d: [{ t: "長文読解（内容理解）", k: "read", n: 7, p: 32 }, { t: "長文読解（空所補充）", k: "fill", n: 6, p: 18 }, { t: "会話文（空所補充）", k: "talk", n: 6, p: 16 }, { t: "文法・語法", k: "gram", n: 8, p: 14 }, { t: "熟語・慣用表現", k: "idiom", n: 5, p: 8 }, { t: "語句整序", k: "seijo", n: 4, p: 12 }],
  }),
  make({
    slug: "kyotojoshi", univ: "京都女子大学", tier: T, order: 321, minutes: 60,
    basis: "一般選抜前期（3科目型）の傾向を参考（60分・100点は2027年度の学生募集要項で確認。大問の数・大問ごとの配点・解答方式は目安。本番の形式は、大学の入試要項と過去問で確かめてください）",
    format: "大問5題・60分・100点・すべて選択と並べかえ。長文読解、会話文、文法・語法、語彙、語句整序。",
    d: [{ t: "長文読解（総合）", k: "mix", n: 9, p: 40 }, { t: "会話文（空所補充）", k: "talk", n: 6, p: 20 }, { t: "文法・語法", k: "gram", n: 7, p: 16 }, { t: "語彙", k: "vocab", n: 5, p: 10 }, { t: "語句整序", k: "seijo", n: 4, p: 14 }],
  }),
  make({
    slug: "setsunan", univ: "摂南大学", tier: T, order: 322, minutes: 60,
    basis: "一般選抜の傾向を参考（60分・全問マークセンス方式は2027年度の入試ガイドで確認。大問の数・大問ごとの配点は目安。本番の形式は、大学の入試要項と過去問で確かめてください）",
    format: "大問5題・60分・100点（目安）・すべて選択と並べかえ。長文読解、会話文、文法・語法、語彙、語句整序。",
    d: [{ t: "長文読解（内容理解）", k: "read", n: 7, p: 35 }, { t: "会話文（空所補充）", k: "talk", n: 6, p: 20 }, { t: "文法・語法", k: "gram", n: 10, p: 20 }, { t: "語彙", k: "vocab", n: 5, p: 10 }, { t: "語句整序", k: "seijo", n: 4, p: 15 }],
  }),
  make({
    slug: "aichidai", univ: "愛知大学", tier: T, order: 323, minutes: 80,
    basis: "一般選抜 スタンダード方式の傾向を参考（80分・100点・全問マークシートは2027年度の一般選抜募集要項で確認。大問の数・大問ごとの配点は目安。本番の形式は、大学の入試要項と過去問で確かめてください）",
    format: "大問6題・80分・100点・すべて選択と並べかえ。長文読解2題、段落の並べかえ、会話文、文法・語法、語句整序。",
    d: [{ t: "長文読解（総合）", k: "mix", n: 10, p: 34 }, { t: "長文読解（内容理解）", k: "read", n: 6, p: 24 }, { t: "段落の並べかえ", k: "para", n: 5, p: 12 }, { t: "会話文（空所補充）", k: "talk", n: 5, p: 10 }, { t: "文法・語法", k: "gram", n: 8, p: 10 }, { t: "語句整序", k: "seijo", n: 4, p: 10 }],
  }),
  make({
    slug: "tohokugakuin", univ: "東北学院大学", tier: T, order: 324, minutes: 60,
    basis: "一般選抜（前期日程）の傾向を参考（60分・100点・全問マークシートは2027年度の学生募集要項で確認。大問の数・大問ごとの配点は目安。本番の形式は、大学の入試要項と過去問で確かめてください）",
    format: "大問5題・60分・100点・すべて選択と並べかえ。長文読解、空所補充の長文、会話文、文法・語法、語句整序。",
    d: [{ t: "長文読解（内容理解）", k: "read", n: 7, p: 36 }, { t: "長文読解（空所補充）", k: "fill", n: 5, p: 15 }, { t: "会話文（空所補充）", k: "talk", n: 6, p: 18 }, { t: "文法・語法", k: "gram", n: 8, p: 16 }, { t: "語句整序", k: "seijo", n: 4, p: 15 }],
  }),
  make({
    slug: "tokai", univ: "東海大学", tier: T, order: 325, minutes: 70,
    basis: "全学部統一選抜・一般選抜の傾向を参考（70分・100点は2027年度の入学試験要項で確認。全学部統一選抜は全科目マークシート。大問の数・大問ごとの配点は目安。本番の形式は、大学の入試要項と過去問で確かめてください）",
    format: "大問6題・70分・100点・すべて選択と並べかえ。長文読解、空所補充の長文、会話文、文法・語法、語彙、語句整序。",
    d: [{ t: "長文読解（総合）", k: "mix", n: 9, p: 36 }, { t: "長文読解（空所補充）", k: "fill", n: 6, p: 15 }, { t: "会話文（空所補充）", k: "talk", n: 6, p: 15 }, { t: "文法・語法", k: "gram", n: 8, p: 14 }, { t: "語彙", k: "vocab", n: 5, p: 8 }, { t: "語句整序", k: "seijo", n: 4, p: 12 }],
  }),
  make({
    slug: "teikyo", univ: "帝京大学", tier: T, order: 326, minutes: 60,
    basis: "一般選抜（医学部をのぞく）の傾向を参考（60分・100点は2026年度の入学試験要項で確認。本番は、マークシートのほかに記述式もある。大問の数・大問ごとの配点は目安。本番の形式は、大学の入試要項と過去問で確かめてください）",
    format: "大問5題・60分・100点・すべて選択と並べかえ。長文読解2題、文法・語法、語彙、語句整序。",
    d: [{ t: "長文読解（総合）", k: "mix", n: 9, p: 38 }, { t: "長文読解（内容理解）", k: "read", n: 5, p: 22 }, { t: "文法・語法", k: "gram", n: 8, p: 16 }, { t: "語彙", k: "vocab", n: 5, p: 10 }, { t: "語句整序", k: "seijo", n: 4, p: 14 }],
  }),
  make({
    slug: "kogakuin", univ: "工学院大学", tier: T, order: 350, minutes: 70,
    basis: "S日程・A日程の傾向を参考（70分・100点は2027年度の入試ガイドで確認。解答方式・大問の数・大問ごとの配点は目安。本番の形式は、大学の入試要項と過去問で確かめてください）",
    format: "大問5題・70分・100点・すべて選択と並べかえ。長文読解2題、会話文、文法・語法、語句整序。",
    d: [{ t: "長文読解（総合）", k: "mix", n: 9, p: 38 }, { t: "長文読解（内容理解）", k: "read", n: 5, p: 22 }, { t: "会話文（空所補充）", k: "talk", n: 5, p: 14 }, { t: "文法・語法", k: "gram", n: 7, p: 14 }, { t: "語句整序", k: "seijo", n: 4, p: 12 }],
  }),
  make({
    slug: "tcu", univ: "東京都市大学", tier: T, order: 352, minutes: 80,
    basis: "一般選抜（前期）の傾向を参考（80分・100点は大学の入試情報サイトで2026年12月に確認。本番はマーク式と記述式の両方がある。大問の数・大問ごとの配点は目安。本番の形式は、大学の入試要項と過去問で確かめてください）",
    format: "大問6題・80分・100点・すべて選択と並べかえ。長文読解2題、会話文、文法・語法、語彙、語句整序。",
    d: [{ t: "長文読解（総合）", k: "mix", n: 9, p: 34 }, { t: "長文読解（内容理解）", k: "read", n: 5, p: 20 }, { t: "会話文（空所補充）", k: "talk", n: 5, p: 12 }, { t: "文法・語法", k: "gram", n: 8, p: 14 }, { t: "語彙", k: "vocab", n: 5, p: 8 }, { t: "語句整序", k: "seijo", n: 4, p: 12 }],
  }),
  make({
    slug: "dendai", univ: "東京電機大学", tier: T, order: 354, minutes: 60,
    basis: "一般選抜（前期）の傾向を参考（60分・100点は2027年度の入学者選抜要項で確認。本番には記述式の問題もある。大問の数・大問ごとの配点は目安。本番の形式は、大学の入試要項と過去問で確かめてください）",
    format: "大問5題・60分・100点・すべて選択と並べかえ。長文読解、会話文、文法・語法、語彙、語句整序。",
    d: [{ t: "長文読解（総合）", k: "mix", n: 9, p: 40 }, { t: "会話文（空所補充）", k: "talk", n: 6, p: 18 }, { t: "文法・語法", k: "gram", n: 8, p: 16 }, { t: "語彙", k: "vocab", n: 5, p: 10 }, { t: "語句整序", k: "seijo", n: 4, p: 16 }],
  }),
  make({
    slug: "osakakogyo", univ: "大阪工業大学", tier: T, order: 356, minutes: 70,
    basis: "一般入試 前期A日程の傾向を参考（70分・150点・マーク式は2027年度の募集要項で確認。大問の数・大問ごとの配点は目安。本番の形式は、大学の入試要項と過去問で確かめてください）",
    format: "大問6題・70分・150点・すべて選択と並べかえ。長文読解、空所補充の長文、会話文、文法・語法、語句整序、段落整序。",
    d: [{ t: "長文読解（総合）", k: "mix", n: 9, p: 54 }, { t: "長文読解（空所補充）", k: "fill", n: 6, p: 24 }, { t: "会話文（空所補充）", k: "talk", n: 6, p: 24 }, { t: "文法・語法", k: "gram", n: 8, p: 24 }, { t: "語句整序", k: "seijo", n: 4, p: 16 }, { t: "段落整序", k: "para", n: 2, p: 8 }],
  }),
  make({
    slug: "tsuda", univ: "津田塾大学", tier: T, order: 360, minutes: 100,
    basis: "一般選抜A方式（英語英文・国際関係・多文化・国際協力学科）の傾向を参考（100分・200点は2027年度の一般選抜要項で確認。ほかの学科は80分か90分。本番には記述式の問題もある。大問の数・大問ごとの配点は目安。本番の形式は、大学の入試要項と過去問で確かめてください）",
    format: "大問6題・100分・200点・すべて選択と並べかえ。長文読解2題、文法・語法、語彙、語句整序、段落整序。",
    d: [{ t: "長文読解（総合）", k: "mix", n: 9, p: 70 }, { t: "長文読解（内容理解）", k: "read", n: 6, p: 50 }, { t: "文法・語法", k: "gram", n: 8, p: 26 }, { t: "語彙", k: "vocab", n: 5, p: 16 }, { t: "語句整序", k: "seijo", n: 5, p: 26 }, { t: "段落整序", k: "para", n: 2, p: 12 }],
  }),
  make({
    slug: "twcu", univ: "東京女子大学", tier: T, order: 362, minutes: 90,
    basis: "一般選抜（個別学力試験型 前期日程）の傾向を参考（90分・150点は2027年度の入学試験要項で確認。情報数理科学科は60分・100点。本番は記述式とマークシートの両方がある。大問の数・大問ごとの配点は目安。本番の形式は、大学の入試要項と過去問で確かめてください）",
    format: "大問5題・90分・150点・すべて選択と並べかえ。長文読解2題、会話文、文法・語法、語句整序。",
    d: [{ t: "長文読解（総合）", k: "mix", n: 9, p: 54 }, { t: "長文読解（内容理解）", k: "read", n: 6, p: 38 }, { t: "会話文（空所補充）", k: "talk", n: 6, p: 20 }, { t: "文法・語法", k: "gram", n: 8, p: 20 }, { t: "語句整序", k: "seijo", n: 4, p: 18 }],
  }),
  make({
    slug: "jwu", univ: "日本女子大学", tier: T, order: 364, minutes: 70,
    basis: "一般選抜（個別選抜型）の傾向を参考（70分・100点は2027年度の募集要項で確認。学科により換算がある。本番は記述式の問題があり、一部の科目はマーク式も使う。大問の数・大問ごとの配点は目安。本番の形式は、大学の入試要項と過去問で確かめてください）",
    format: "大問6題・70分・100点・すべて選択と並べかえ。長文読解2題、会話文、文法・語法、語彙、語句整序。",
    d: [{ t: "長文読解（総合）", k: "mix", n: 9, p: 36 }, { t: "長文読解（内容理解）", k: "read", n: 5, p: 20 }, { t: "会話文（空所補充）", k: "talk", n: 5, p: 12 }, { t: "文法・語法", k: "gram", n: 7, p: 12 }, { t: "語彙", k: "vocab", n: 5, p: 8 }, { t: "語句整序", k: "seijo", n: 4, p: 12 }],
  }),
  make({
    slug: "doshishajoshi", univ: "同志社女子大学", tier: T, order: 366, minutes: 60,
    basis: "一般入学試験（前期日程）の傾向を参考（60分・100点は2027年度の大学の入試ページで確認。国際教養学科と英語英文学科は200点。解答方式・大問の数・大問ごとの配点は目安。本番の形式は、大学の入試要項と過去問で確かめてください）",
    format: "大問5題・60分・100点・すべて選択と並べかえ。長文読解、会話文、文法・語法、語彙、語句整序。",
    d: [{ t: "長文読解（総合）", k: "mix", n: 9, p: 42 }, { t: "会話文（空所補充）", k: "talk", n: 5, p: 15 }, { t: "文法・語法", k: "gram", n: 8, p: 17 }, { t: "語彙", k: "vocab", n: 5, p: 10 }, { t: "語句整序", k: "seijo", n: 4, p: 16 }],
  }),
  make({
    slug: "kobegakuin", univ: "神戸学院大学", tier: T, order: 368, minutes: 70,
    basis: "一般選抜（前期日程 スタンダード型）の傾向を参考（70分・150点・マークセンス方式は2027年度の入学試験要項で確認。大問の数・大問ごとの配点は目安。本番の形式は、大学の入試要項と過去問で確かめてください）",
    format: "大問6題・70分・150点・すべて選択と並べかえ。長文読解2題、会話文、文法・語法、語彙、語句整序。",
    d: [{ t: "長文読解（総合）", k: "mix", n: 9, p: 54 }, { t: "長文読解（内容理解）", k: "read", n: 5, p: 28 }, { t: "会話文（空所補充）", k: "talk", n: 5, p: 18 }, { t: "文法・語法", k: "gram", n: 8, p: 20 }, { t: "語彙", k: "vocab", n: 5, p: 12 }, { t: "語句整序", k: "seijo", n: 4, p: 18 }],
  }),
  make({
    slug: "otemon", univ: "追手門学院大学", tier: T, order: 370, minutes: 60,
    basis: "一般入試 前期日程（3教科型）の傾向を参考（60分・100点・マーク式は2027年度の入試ページで確認。大問の数・大問ごとの配点は目安。本番の形式は、大学の入試要項と過去問で確かめてください）",
    format: "大問5題・60分・100点・すべて選択と並べかえ。長文読解2題、会話文、文法・語法、語句整序。",
    d: [{ t: "長文読解（総合）", k: "mix", n: 9, p: 38 }, { t: "長文読解（内容理解）", k: "read", n: 5, p: 20 }, { t: "会話文（空所補充）", k: "talk", n: 5, p: 14 }, { t: "文法・語法", k: "gram", n: 8, p: 16 }, { t: "語句整序", k: "seijo", n: 4, p: 12 }],
  }),
  make({
    slug: "juntendo", univ: "順天堂大学", tier: MED, order: 400, minutes: 80,
    basis: "医学部 一般選抜A方式の傾向を参考（80分・200点は2027年度の入学試験要項で確認。英文は標準的な難しさなので、本番ではもっとむずかしい英文が出ることがある。大問の数・大問ごとの配点は目安。本番の形式は、大学の入試要項と過去問で確かめてください）",
    format: "大問5題・80分・200点・すべて選択と並べかえ。長文読解2題、会話文、文法・語法、段落整序。",
    d: [{ t: "長文読解（総合）", k: "mix", n: 9, p: 80 }, { t: "長文読解（内容理解）", k: "read", n: 6, p: 54 }, { t: "会話文（空所補充）", k: "talk", n: 5, p: 24 }, { t: "文法・語法", k: "gram", n: 8, p: 30 }, { t: "段落整序", k: "para", n: 2, p: 12 }],
  }),
  make({
    slug: "nichii", univ: "日本医科大学", tier: MED, order: 402, minutes: 90,
    basis: "医学部 一般選抜（前期）の傾向を参考（90分・300点は令和9年度の実施要項で確認。本番には記述式の問題もある。英文は標準的な難しさなので、本番ではもっとむずかしい英文が出ることがある。大問の数・大問ごとの配点は目安。本番の形式は、大学の入試要項と過去問で確かめてください）",
    format: "大問6題・90分・300点・すべて選択と並べかえ。長文読解2題、文法・語法、語彙、語句整序、段落整序。",
    d: [{ t: "長文読解（総合）", k: "mix", n: 9, p: 110 }, { t: "長文読解（内容理解）", k: "read", n: 6, p: 80 }, { t: "文法・語法", k: "gram", n: 8, p: 40 }, { t: "語彙", k: "vocab", n: 5, p: 20 }, { t: "語句整序", k: "seijo", n: 4, p: 32 }, { t: "段落整序", k: "para", n: 2, p: 18 }],
  }),
  make({
    slug: "jikei", univ: "東京慈恵会医科大学", tier: MED, order: 404, minutes: 60,
    basis: "医学科 一般選抜の傾向を参考（60分・100点は2027年度の学生募集要項で確認。本番は全科目が記述式。英文は標準的な難しさなので、本番ではもっとむずかしい英文が出ることがある。大問の数・大問ごとの配点は目安。本番の形式は、大学の入試要項と過去問で確かめてください）",
    format: "大問4題・60分・100点・すべて選択と並べかえ。長文読解2題、文法・語法、語句整序。",
    d: [{ t: "長文読解（総合）", k: "mix", n: 9, p: 42 }, { t: "長文読解（内容理解）", k: "read", n: 6, p: 30 }, { t: "文法・語法", k: "gram", n: 6, p: 14 }, { t: "語句整序", k: "seijo", n: 3, p: 14 }],
  }),
  make({
    slug: "showaika", univ: "昭和医科大学", tier: MED, order: 406, minutes: 70,
    basis: "医学部 一般選抜Ⅰ期の傾向を参考（100点は令和9年度の入学試験要項で確認。70分は、数学か国語とあわせて140分の半分。本番には記述式の問題もある。英文は標準的な難しさなので、本番ではもっとむずかしい英文が出ることがある。大問の数・大問ごとの配点は目安。本番の形式は、大学の入試要項と過去問で確かめてください）",
    format: "大問6題・70分・100点・すべて選択と並べかえ。長文読解、会話文、文法・語法、語彙、語句整序、段落整序。",
    d: [{ t: "長文読解（総合）", k: "mix", n: 9, p: 40 }, { t: "会話文（空所補充）", k: "talk", n: 5, p: 14 }, { t: "文法・語法", k: "gram", n: 8, p: 16 }, { t: "語彙", k: "vocab", n: 5, p: 8 }, { t: "語句整序", k: "seijo", n: 4, p: 14 }, { t: "段落整序", k: "para", n: 2, p: 8 }],
  }),
  make({
    slug: "tokyoika", univ: "東京医科大学", tier: MED, order: 408, minutes: 60,
    basis: "医学科 一般選抜の傾向を参考（60分・100点は2027年度の学生募集要項で確認。本番はマークシート方式が中心。英文は標準的な難しさなので、本番ではもっとむずかしい英文が出ることがある。大問の数・大問ごとの配点は目安。本番の形式は、大学の入試要項と過去問で確かめてください）",
    format: "大問5題・60分・100点・すべて選択と並べかえ。長文読解2題、文法・語法、語彙、語句整序。",
    d: [{ t: "長文読解（総合）", k: "mix", n: 9, p: 40 }, { t: "長文読解（内容理解）", k: "read", n: 5, p: 24 }, { t: "文法・語法", k: "gram", n: 7, p: 14 }, { t: "語彙", k: "vocab", n: 5, p: 10 }, { t: "語句整序", k: "seijo", n: 3, p: 12 }],
  }),
  make({
    slug: "kansaiika", univ: "関西医科大学", tier: MED, order: 410, minutes: 80,
    basis: "医学部 一般選抜（前期）の傾向を参考（80分・150点は令和9年度の学生募集要項で確認。本番の英語は一部がマークシートで、記述式もある。英文は標準的な難しさなので、本番ではもっとむずかしい英文が出ることがある。大問の数・大問ごとの配点は目安。本番の形式は、大学の入試要項と過去問で確かめてください）",
    format: "大問5題・80分・150点・すべて選択と並べかえ。長文読解2題、会話文、文法・語法、語句整序。",
    d: [{ t: "長文読解（総合）", k: "mix", n: 9, p: 58 }, { t: "長文読解（内容理解）", k: "read", n: 6, p: 42 }, { t: "会話文（空所補充）", k: "talk", n: 5, p: 18 }, { t: "文法・語法", k: "gram", n: 7, p: 18 }, { t: "語句整序", k: "seijo", n: 3, p: 14 }],
  }),
  make({
    slug: "ompu", univ: "大阪医科薬科大学", tier: MED, order: 412, minutes: 80,
    basis: "医学部 一般選抜（前期）の傾向を参考（80分・100点は2027年度の医学部入試概要で確認。解答方式は確かめていない。英文は標準的な難しさなので、本番ではもっとむずかしい英文が出ることがある。大問の数・大問ごとの配点は目安。本番の形式は、大学の入試要項と過去問で確かめてください）",
    format: "大問5題・80分・100点・すべて選択と並べかえ。長文読解2題、文法・語法、語句整序、段落整序。",
    d: [{ t: "長文読解（総合）", k: "mix", n: 9, p: 40 }, { t: "長文読解（内容理解）", k: "read", n: 6, p: 28 }, { t: "文法・語法", k: "gram", n: 6, p: 12 }, { t: "語句整序", k: "seijo", n: 3, p: 12 }, { t: "段落整序", k: "para", n: 2, p: 8 }],
  }),
  make({
    slug: "toyaku", univ: "東京薬科大学", tier: MED, order: 420, minutes: 60,
    basis: "薬学部 一般選抜B方式の傾向を参考（60分・100点は2027年度の大学の入試ページで確認。解答方式・大問の数・大問ごとの配点は目安。本番の形式は、大学の入試要項と過去問で確かめてください）",
    format: "大問5題・60分・100点・すべて選択と並べかえ。長文読解、会話文、文法・語法、語彙、語句整序。",
    d: [{ t: "長文読解（総合）", k: "mix", n: 9, p: 42 }, { t: "会話文（空所補充）", k: "talk", n: 6, p: 18 }, { t: "文法・語法", k: "gram", n: 8, p: 16 }, { t: "語彙", k: "vocab", n: 5, p: 10 }, { t: "語句整序", k: "seijo", n: 4, p: 14 }],
  }),
  make({
    slug: "meiyaku", univ: "明治薬科大学", tier: MED, order: 422, minutes: 70,
    basis: "一般選抜B方式前期の傾向を参考（70分・100点は2027年度の試験要項で確認。本番には記述式の問題もふくまれる。大問の数・大問ごとの配点は目安。本番の形式は、大学の入試要項と過去問で確かめてください）",
    format: "大問5題・70分・100点・すべて選択と並べかえ。長文読解2題、文法・語法、語彙、語句整序。",
    d: [{ t: "長文読解（総合）", k: "mix", n: 9, p: 40 }, { t: "長文読解（内容理解）", k: "read", n: 5, p: 24 }, { t: "文法・語法", k: "gram", n: 8, p: 14 }, { t: "語彙", k: "vocab", n: 5, p: 8 }, { t: "語句整序", k: "seijo", n: 4, p: 14 }],
  }),
  make({
    slug: "hoshi", univ: "星薬科大学", tier: MED, order: 424, minutes: 70,
    basis: "一般選抜B方式の傾向を参考（70分・100点・マークシート方式は2027年度の学生募集要項で確認。大問の数・大問ごとの配点は目安。本番の形式は、大学の入試要項と過去問で確かめてください）",
    format: "大問5題・70分・100点・すべて選択と並べかえ。長文読解2題、会話文、文法・語法、語句整序。",
    d: [{ t: "長文読解（総合）", k: "mix", n: 9, p: 38 }, { t: "長文読解（内容理解）", k: "read", n: 5, p: 22 }, { t: "会話文（空所補充）", k: "talk", n: 5, p: 12 }, { t: "文法・語法", k: "gram", n: 8, p: 14 }, { t: "語句整序", k: "seijo", n: 4, p: 14 }],
  }),
  make({
    slug: "kobeyaku", univ: "神戸薬科大学", tier: MED, order: 426, minutes: 60,
    basis: "一般選抜A日程の傾向を参考（60分・100点は2027年度の募集要項で、マークシート方式は大学の入試ページで確認。大問の数・大問ごとの配点は目安。本番の形式は、大学の入試要項と過去問で確かめてください）",
    format: "大問5題・60分・100点・すべて選択と並べかえ。長文読解、会話文、文法・語法、語句整序、段落整序。",
    d: [{ t: "長文読解（総合）", k: "mix", n: 9, p: 44 }, { t: "会話文（空所補充）", k: "talk", n: 6, p: 18 }, { t: "文法・語法", k: "gram", n: 8, p: 16 }, { t: "語句整序", k: "seijo", n: 4, p: 14 }, { t: "段落整序", k: "para", n: 2, p: 8 }],
  }),
  make({
    slug: "ompuyaku", univ: "大阪医科薬科大学（薬学部）", tier: MED, order: 428, minutes: 75,
    basis: "薬学部 一般入学試験Aの傾向を参考（75分・100点は2027年度の入学試験要項で確認。本番には記述式の問題もある。大問の数・大問ごとの配点は目安。本番の形式は、大学の入試要項と過去問で確かめてください）",
    format: "大問5題・75分・100点・すべて選択と並べかえ。長文読解2題、文法・語法、語句整序、段落整序。",
    d: [{ t: "長文読解（総合）", k: "mix", n: 9, p: 40 }, { t: "長文読解（内容理解）", k: "read", n: 6, p: 28 }, { t: "文法・語法", k: "gram", n: 6, p: 12 }, { t: "語句整序", k: "seijo", n: 3, p: 12 }, { t: "段落整序", k: "para", n: 2, p: 8 }],
  }),
];
