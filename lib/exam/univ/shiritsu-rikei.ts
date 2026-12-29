import type { UnivExam, UnivTier } from "./types";
import { PARTS, fromParts, type PartDaimon } from "./parts";

// 同志社・立命館・関西学院・関西・中央・早稲田・慶應の 理系 (数学・物理・化学・生物) の型 (2026-12-29)。「型の部品」方式 (parts.ts)。
// 確かめたこと（公式。試験時間と配点）:
//   同志社 https://www.doshisha.ac.jp/files/nyugk/page/p4_7_2027.pdf （2027年度 全学部日程（理系）：数学100分・200点、理科75分・150点。学部により換算）
//   立命館 https://admission.ritsumei.ac.jp/assets/file/2027/admission/general/guidelines/guidelines-02.pdf （2027年度 全学統一方式（理系）：数学100分・100点、理科80分・100点）
//   関西学院 https://www.kwansei.ac.jp/admissions/assets/2027_guidebook.pdf （2027年度 全学部日程（理系）の時限：理科13:00〜14:15＝75分、数学15:00〜16:30＝90分。配点は未確認）
//   中央 https://www.chuo-u.ac.jp/common_d/connect/admission/2027/overview/ippan_guidelines.pdf （2027年度 理工系3学部 一般方式：数学100分・100点、理科90分・100点）
//   明治 https://www.meiji.ac.jp/koho/guidebook/univ/guide2027_11admission.pdf （2027年度 全学部統一入試：数学②60分・100点、理科60分・100点）
//   早稲田 https://www.waseda.jp/inst/admission/assets/uploads/2025/06/271d31482b459e12ea15d0fccc5cb225.pdf （2026年度 理工3学部：理科2科目で120分・各60点）
//   慶應 https://www.keio.ac.jp/files/d76245e2bdc5e5a3f397c40b2ae40047b4d41cd3ea399c3b4dbf969c3ad989a7 （2027年度 試験教科・科目・配点：理工学部 物理100点・化学100点）
//   法政・立教 は、理系の時間と配点を大学の資料で確かめられなかったので、目安と書いた
//   上智 https://adm.sophia.ac.jp/assets/uploads/sites/2/2026/10/2027_ippan_youkou1028.pdf 、青山学院 https://www.aoyama.ac.jp/wp-content/uploads/2026/11/ad_2027_ippan_kyotsutest_20261111_nD71t.pdf
//   学習院 https://www.univ.gakushuin.ac.jp/admissions/docs/general_guide.pdf 、慶應の時間 https://www.keio.ac.jp/fixed-files/2027_ippan_youkou.pdf
//   関西 https://www.nyusi.kansai-u.ac.jp/request/img/e_guide.pdf （2023年度の資料に、理系の数学100分とある。2027年度は未確認）
//   芝浦工業 https://www.shibaura-it.ac.jp/assets/admissions_guideboook_2027_v2.pdf 、名城・福岡は chuken-eigo.ts に書いた要項
//   工学院・東京都市・東京電機・大阪工業 は chuken-eigo.ts に書いた資料
// 確かめられなかったこと（目安として書く）: 大問の数・分野の並び・解答方式。本番には、マーク式や空所補充がふくまれる大学もある。

type M = "diff" | "int" | "limit" | "prob" | "seq" | "complex" | "vector";
const RI: Record<M, readonly string[]> = { diff: PARTS.riDiff, int: PARTS.riInt, limit: PARTS.riLimit, prob: PARTS.riProb, seq: PARTS.riSeq, complex: PARTS.riComplex, vector: PARTS.riVector };
const NAME: Record<M, string> = { diff: "微分法とその応用", int: "積分法とその応用", limit: "極限", prob: "場合の数と確率", seq: "数列", complex: "複素数平面", vector: "ベクトル" };

interface U { slug: string; univ: string; tier: UnivTier; order: number; how: string; math?: { min: number; pt: number; d: M[]; note: string }; sci?: { min: number; pt: number; note: string; bio?: boolean; /** 物理を出さない大学 */ noPhy?: boolean } }
const U: U[] = [
  { slug: "doshisha", univ: "同志社大学", tier: "関関同立", order: 220, how: "全学部日程（理系）", math: { min: 100, pt: 200, d: ["prob", "vector", "diff", "int"], note: "100分・200点は2027年度の入試概要で確認" }, sci: { min: 75, pt: 150, note: "75分・150点は2027年度の入試概要で確認。学部により換算がある", bio: true } },
  { slug: "ritsumei", univ: "立命館大学", tier: "関関同立", order: 222, how: "全学統一方式（理系）", math: { min: 100, pt: 100, d: ["diff", "seq", "complex", "int"], note: "100分・100点は2027年度の入学試験要項で確認" }, sci: { min: 80, pt: 100, note: "80分・100点は2027年度の入学試験要項で確認", bio: true } },
  { slug: "kwansei", univ: "関西学院大学", tier: "関関同立", order: 226, how: "全学部日程（理系）", math: { min: 90, pt: 100, d: ["prob", "seq", "vector", "int"], note: "90分は2027年度の入学試験要項の時間割で確認。配点は目安" }, sci: { min: 75, pt: 100, note: "75分は2027年度の入学試験要項の時間割で確認。配点は目安", bio: true } },
  { slug: "kansai", univ: "関西大学", tier: "関関同立", order: 224, how: "一般入試（全学日程・理系）", math: { min: 100, pt: 200, d: ["limit", "vector", "complex", "int"], note: "100分・200点は2027年度の入学試験要項で確認" }, sci: { min: 75, pt: 150, note: "理科1科目選択方式の75分・150点は2027年度の入学試験要項で確認", bio: true } },
  { slug: "chuo", univ: "中央大学", tier: "MARCH", order: 230, how: "理工系3学部（一般方式）", math: { min: 100, pt: 100, d: ["prob", "complex", "diff", "int"], note: "100分・100点は2027年度の入学試験要項で確認。学科により換算がある" }, sci: { min: 90, pt: 100, note: "90分・100点は2027年度の入学試験要項で確認", bio: true } },
  { slug: "meiji", univ: "明治大学", tier: "MARCH", order: 231, how: "全学部統一入試（理工・農・総合数理学部）", math: { min: 60, pt: 100, d: ["prob", "diff", "int"], note: "数学②の60分・100点は2027年度の入試ガイドで確認。学科により換算がある" }, sci: { min: 60, pt: 100, note: "60分・100点（物理・化学・生物から1科目）は2027年度の入試ガイドで確認。学科により換算がある", bio: true } },
  { slug: "aoyama", univ: "青山学院大学", tier: "MARCH", order: 232, how: "理工学部（個別学部日程 A方式）", math: { min: 100, pt: 150, d: ["prob", "vector", "diff", "int"], note: "100分・150点は2027年度の入学者選抜要項で確認" }, sci: { min: 80, pt: 150, note: "80分・150点は2027年度の入学者選抜要項で確認" } },
  { slug: "hosei", univ: "法政大学", tier: "MARCH", order: 233, how: "理系の学部", math: { min: 90, pt: 150, d: ["seq", "complex", "diff", "int"], note: "試験時間・配点は目安。本番の形式は、大学の入試要項で確かめてください" }, sci: { min: 75, pt: 100, note: "試験時間・配点は目安", bio: true } },
  { slug: "rikkyo", univ: "立教大学", tier: "MARCH", order: 234, how: "理学部", math: { min: 90, pt: 100, d: ["seq", "vector", "diff", "int"], note: "試験時間・配点は目安。本番の形式は、大学の入試要項で確かめてください" }, sci: { min: 75, pt: 100, note: "試験時間・配点は目安", bio: true } },
  { slug: "gakushuin", univ: "学習院大学", tier: "学習院・東京理科", order: 235, how: "理学部（コア試験）", math: { min: 90, pt: 150, d: ["prob", "complex", "diff", "int"], note: "90分・150点は2027年度の一般選抜募集要項で確認" }, sci: { min: 90, pt: 150, note: "90分・150点は2027年度の一般選抜募集要項で確認", bio: true } },
  { slug: "sophia", univ: "上智大学", tier: "早慶上智", order: 239, how: "理工学部（学部学科試験・共通テスト併用方式）", math: { min: 90, pt: 100, d: ["prob", "vector", "limit", "int"], note: "90分・100点、マーク式と記述式の併用は2027年度の入学試験要項で確認" }, sci: { min: 90, pt: 100, note: "90分・100点、マーク式と記述式の併用（1科目を選ぶ）は2027年度の入学試験要項で確認", bio: true } },
  { slug: "waseda", univ: "早稲田大学", tier: "早慶上智", order: 240, how: "基幹・創造・先進理工学部", sci: { min: 60, pt: 60, note: "2科目で120分・各60点は2026年度の入試概要で確認。ここでは1科目を60分とした。生物は、受けられる学部・学科がかぎられる", bio: true } },
  { slug: "keio", univ: "慶應義塾大学", tier: "早慶上智", order: 242, how: "理工学部", sci: { min: 60, pt: 100, note: "物理と化学の2科目で120分・各100点は2027年度の一般選抜要項で確認。ここでは1科目を60分とした" } },
  { slug: "shibaura", univ: "芝浦工業大学", tier: "産近甲龍・日東駒専など", order: 330, how: "一般入学者選抜 前期日程", math: { min: 90, pt: 100, d: ["prob", "vector", "diff", "int"], note: "90分・100点は入試ガイド2027で確認（B方式は200点）" }, sci: { min: 90, pt: 100, note: "90分・100点は入試ガイド2027で確認。本番は、物理4題・化学4題（生命科学課程は生物も）の中から4題を選ぶ" } },
  { slug: "meijo", univ: "名城大学", tier: "産近甲龍・日東駒専など", order: 331, how: "一般選抜A方式（情報工・理工学部）", math: { min: 90, pt: 100, d: ["seq", "vector", "diff", "int"], note: "90分・100点・記述式は2027年度の要項で確認" }, sci: { min: 90, pt: 100, note: "90分・100点は2027年度の要項で確認。物理は記述式、化学はマーク式" } },
  { slug: "fukudai", univ: "福岡大学", tier: "産近甲龍・日東駒専など", order: 332, how: "前期日程（理・工学部）", math: { min: 90, pt: 100, d: ["prob", "complex", "diff", "int"], note: "90分・100点は令和9年度の入学試験要項で確認" }, sci: { min: 70, pt: 100, note: "70分・100点は令和9年度の入学試験要項で確認", bio: true } },
  { slug: "tokai", univ: "東海大学", tier: "産近甲龍・日東駒専など", order: 334, how: "一般選抜（理・工学部など、数学Ⅲをふくむグループ）", math: { min: 70, pt: 100, d: ["prob", "diff", "int"], note: "70分・100点は2027年度の入学試験要項で確認" }, sci: { min: 70, pt: 100, note: "70分・100点は2027年度の入学試験要項で確認。全学部統一選抜はマークシート", bio: true } },
  { slug: "tohokugakuin", univ: "東北学院大学", tier: "産近甲龍・日東駒専など", order: 336, how: "一般選抜 前期日程（工学部）", math: { min: 60, pt: 100, d: ["prob", "seq", "diff"], note: "100点と大問3題（2題必答・1題選択）は2027年度の学生募集要項で確認。60分は、選択2科目で120分の半分" }, sci: { min: 60, pt: 100, note: "100点は2027年度の学生募集要項で確認。60分は、選択2科目で120分の半分", bio: true } },
  { slug: "teikyo", univ: "帝京大学", tier: "産近甲龍・日東駒専など", order: 338, how: "一般選抜（理工学部・薬学部）", sci: { min: 60, pt: 100, note: "100点は2026年度の入学試験要項で確認。60分は、選択2科目で120分の半分。薬学部の理科は化学だけ", bio: true } },
  { slug: "kogakuin", univ: "工学院大学", tier: "産近甲龍・日東駒専など", order: 350, how: "S日程・A日程", math: { min: 90, pt: 100, d: ["prob", "vector", "diff", "int"], note: "90分・100点は2027年度の入試ガイドで確認。学部によって、数学Ⅲをふくまない問題も選べる" }, sci: { min: 80, pt: 100, note: "80分・100点は2027年度の入試ガイドで確認。受けられる科目は学部によってちがう", bio: true } },
  { slug: "tcu", univ: "東京都市大学", tier: "産近甲龍・日東駒専など", order: 352, how: "一般選抜（前期。理工学部など、数学Ⅲをふくむ学部）", math: { min: 90, pt: 100, d: ["seq", "complex", "diff", "int"], note: "90分・100点・記述式は大学の入試情報サイトで2026年12月に確認" }, sci: { min: 90, pt: 100, note: "90分・100点は大学の入試情報サイトで2026年12月に確認。本番はマーク式と記述式の両方があり、物理・化学・生物の各3題、合わせて9題から3題を選ぶ", bio: true } },
  { slug: "dendai", univ: "東京電機大学", tier: "産近甲龍・日東駒専など", order: 354, how: "一般選抜（前期）", math: { min: 90, pt: 100, d: ["prob", "seq", "diff", "int"], note: "90分・100点は2027年度の入学者選抜要項で確認。理工学部は、数学Ⅲをふくまない問題も選べる" }, sci: { min: 70, pt: 100, note: "70分・100点は2027年度の入学者選抜要項で確認。受けられる科目は学部・学科によってちがう", bio: true } },
  { slug: "osakakogyo", univ: "大阪工業大学", tier: "産近甲龍・日東駒専など", order: 356, how: "一般入試 前期A日程", math: { min: 70, pt: 150, d: ["vector", "complex", "diff"], note: "70分・150点・記述式は2027年度の募集要項で確認。大学の入試制度一覧に「積分法を除く」とあるので、数学Ⅲの積分は入れていない" }, sci: { min: 70, pt: 150, note: "70分・150点は2027年度の募集要項で確認。物理と化学は記述式、生物はマーク式", bio: true } },
  { slug: "tsuda", univ: "津田塾大学", tier: "産近甲龍・日東駒専など", order: 360, how: "一般選抜A方式（数学科・情報科学科）", math: { min: 90, pt: 200, d: ["prob", "complex", "diff", "int"], note: "90分・200点は2027年度の一般選抜要項で確認。情報科学科は180点" } },
  { slug: "twcu", univ: "東京女子大学", tier: "産近甲龍・日東駒専など", order: 362, how: "一般選抜（個別学力試験型 前期日程。情報数理科学科）", math: { min: 60, pt: 100, d: ["complex", "diff", "int"], note: "選択科目「数学イ」の60分・100点・記述式は2027年度の入学試験要項で確認" }, sci: { min: 60, pt: 100, note: "60分・100点・記述式は2027年度の入学試験要項で確認", bio: true } },
  { slug: "jwu", univ: "日本女子大学", tier: "産近甲龍・日東駒専など", order: 364, how: "一般選抜（個別選抜型。理学部など）", math: { min: 70, pt: 100, d: ["prob", "diff", "int"], note: "70分・100点は2027年度の募集要項で確認。学科・試験日によって、数学Ⅲをふくまない問題もある" }, sci: { min: 70, pt: 100, note: "70分・100点は2027年度の募集要項で確認。受けられる科目は学科によってちがう", bio: true } },
  { slug: "doshishajoshi", univ: "同志社女子大学", tier: "産近甲龍・日東駒専など", order: 366, how: "一般入学試験（前期日程。薬・看護・生活科学部）", sci: { min: 60, pt: 100, note: "60分・100点と、化学か生物を選ぶことは2027年度の大学の入試ページで確認", bio: true, noPhy: true } },
  { slug: "kobegakuin", univ: "神戸学院大学", tier: "産近甲龍・日東駒専など", order: 368, how: "一般選抜（前期日程。薬・栄養学部）", sci: { min: 70, pt: 150, note: "70分・150点・マークセンス方式は2027年度の入学試験要項で確認。栄養学部は、化学の範囲に「高分子化合物の性質と合成」をふくまない", noPhy: true } },
  { slug: "otemon", univ: "追手門学院大学", tier: "産近甲龍・日東駒専など", order: 370, how: "一般入試 前期日程（理工学部）", math: { min: 60, pt: 100, d: ["prob", "diff", "int"], note: "60分・100点・マーク式は2027年度の入試ページで確認。数学Ⅲをふくまない問題も選べる" }, sci: { min: 60, pt: 100, note: "60分・100点・マーク式は2027年度の入試ページで確認", bio: true } },
  { slug: "juntendo", univ: "順天堂大学", tier: "私立の医・薬系", order: 400, how: "医学部 一般選抜A方式", math: { min: 70, pt: 100, d: ["prob", "complex", "diff", "int"], note: "70分・100点は2027年度の入学試験要項で確認" }, sci: { min: 60, pt: 100, note: "100点は2027年度の入学試験要項で確認。60分は、2科目で120分の半分。本番はマーク式と記述式の両方がある", bio: true } },
  { slug: "nichii", univ: "日本医科大学", tier: "私立の医・薬系", order: 402, how: "医学部 一般選抜（前期）", math: { min: 90, pt: 300, d: ["prob", "vector", "limit", "int"], note: "90分・300点は令和9年度の実施要項で確認" }, sci: { min: 60, pt: 200, note: "200点は令和9年度の実施要項で確認。60分は、2科目で120分の半分", bio: true } },
  { slug: "jikei", univ: "東京慈恵会医科大学", tier: "私立の医・薬系", order: 404, how: "医学科 一般選抜", math: { min: 100, pt: 100, d: ["prob", "complex", "limit", "int"], note: "100分・100点・記述式は2027年度の学生募集要項で確認" }, sci: { min: 65, pt: 100, note: "2科目で130分・200点・記述式は2027年度の学生募集要項で確認。ここでは1科目を65分・100点とした", bio: true } },
  { slug: "showaika", univ: "昭和医科大学", tier: "私立の医・薬系", order: 406, how: "医学部 一般選抜Ⅰ期", math: { min: 70, pt: 100, d: ["prob", "vector", "diff", "int"], note: "100点は令和9年度の入学試験要項で確認。70分は、英語とあわせて140分の半分" }, sci: { min: 70, pt: 100, note: "2科目で140分・200点は令和9年度の入学試験要項で確認。ここでは1科目を70分・100点とした", bio: true } },
  { slug: "tokyoika", univ: "東京医科大学", tier: "私立の医・薬系", order: 408, how: "医学科 一般選抜", math: { min: 60, pt: 100, d: ["prob", "diff", "int"], note: "60分・100点は2027年度の学生募集要項で確認。本番はマークシート方式が中心" }, sci: { min: 60, pt: 100, note: "2科目で120分・200点は2027年度の学生募集要項で確認。ここでは1科目を60分・100点とした。本番はマークシート方式が中心", bio: true } },
  { slug: "kansaiika", univ: "関西医科大学", tier: "私立の医・薬系", order: 410, how: "医学部 一般選抜（前期）", math: { min: 90, pt: 150, d: ["seq", "complex", "diff", "int"], note: "90分・150点は令和9年度の学生募集要項で確認" }, sci: { min: 60, pt: 100, note: "100点は令和9年度の学生募集要項で確認。60分は、2科目で120分の半分", bio: true } },
  { slug: "ompu", univ: "大阪医科薬科大学", tier: "私立の医・薬系", order: 412, how: "医学部 一般選抜（前期）", math: { min: 90, pt: 100, d: ["prob", "seq", "limit", "int"], note: "90分・100点は2027年度の医学部入試概要で確認" }, sci: { min: 60, pt: 100, note: "2科目で120分・200点は2027年度の医学部入試概要で確認。ここでは1科目を60分・100点とした", bio: true } },
  { slug: "toyaku", univ: "東京薬科大学", tier: "私立の医・薬系", order: 420, how: "薬学部 一般選抜B方式", sci: { min: 70, pt: 150, note: "70分・150点は2027年度の大学の入試ページで確認", noPhy: true } },
  { slug: "meiyaku", univ: "明治薬科大学", tier: "私立の医・薬系", order: 422, how: "一般選抜B方式前期", sci: { min: 70, pt: 100, note: "70分・100点は2027年度の試験要項で確認", noPhy: true } },
  { slug: "hoshi", univ: "星薬科大学", tier: "私立の医・薬系", order: 424, how: "一般選抜B方式", sci: { min: 70, pt: 100, note: "70分・100点・マークシート方式は2027年度の学生募集要項で確認", noPhy: true } },
  { slug: "kobeyaku", univ: "神戸薬科大学", tier: "私立の医・薬系", order: 426, how: "一般選抜A日程", sci: { min: 100, pt: 200, note: "100分・200点は2027年度の募集要項で、記述式は大学の入試ページで確認", noPhy: true } },
  { slug: "ompuyaku", univ: "大阪医科薬科大学（薬学部）", tier: "私立の医・薬系", order: 428, how: "薬学部 一般入学試験A", sci: { min: 90, pt: 150, note: "90分・150点と、化学か生物を選ぶことは2027年度の入学試験要項で確認", bio: true, noPhy: true } },
];

const even = (total: number, n: number) => { const x = Math.floor(total / n); return Array.from({ length: n }, (_, i) => (i === 0 ? total - x * (n - 1) : x)); };
const WHY = "大問の数・分野の並び・解答方式は目安。問題は、途中の考え方も書く記述の練習にそろえた";

function make(u: U, kind: "sugaku-ri" | "butsuri" | "kagaku" | "seibutsu"): UnivExam {
  const math = kind === "sugaku-ri";
  const t = math ? u.math! : u.sci!;
  const list: [string, readonly string[]][] = math
    ? u.math!.d.map((m) => [NAME[m], RI[m]])
    : kind === "butsuri" ? [["力学", PARTS.phyMech], ["電磁気", PARTS.phyEM], ["熱・波動", PARTS.phyWaveHeat]]
    : kind === "kagaku" ? [["理論", PARTS.chemTheory], ["無機", PARTS.chemInorg], ["有機", PARTS.chemOrg]]
    : [["細胞と代謝", PARTS.bioCell], ["遺伝情報と発生", PARTS.bioGene], ["体のはたらき・生態", PARTS.bioBodyEco]];
  const pts = even(t.pt, list.length);
  const daimon: PartDaimon[] = list.map(([title, parts], i) => ({ title: `第${i + 1}問　${title}`, points: pts[i], parts }));
  const kamoku = ({ "sugaku-ri": "数学（理系）", butsuri: "物理", kagaku: "化学", seibutsu: "生物" } as const)[kind];
  return fromParts({
    key: `${u.slug}-${kind}`, univ: u.univ, kamoku, tier: u.tier, order: u.order + { "sugaku-ri": 0, butsuri: 1, kagaku: 1, seibutsu: 1 }[kind],
    basis: `${u.how}の${math ? "数学" : "理科"}を参考（${t.note}。${WHY}）`,
    format: `大問${list.length}題・${t.min}分・${t.pt}点。${list.map(([x]) => x).join("、")}。途中の考え方も書く記述式の練習。`,
    minutes: t.min,
    groups: math ? ["数学Ⅰ", "数学A", "数学Ⅱ", "数学B", "数学Ⅲ", "数学C"] : [`${kamoku}基礎`, kamoku],
    daimon,
  });
}

export const SHIRITSU_RIKEI: UnivExam[] = U.flatMap((u) => [...(u.math ? [make(u, "sugaku-ri")] : []), ...(u.sci ? [...(u.sci.noPhy ? [] : [make(u, "butsuri")]), make(u, "kagaku"), ...(u.sci.bio ? [make(u, "seibutsu")] : [])] : [])]);

/** 学習院大学の 数学（文系）。途中の考え方を書く記述の練習 */
export const GAKUSHUIN_SUGAKU_BUN: UnivExam = fromParts({
  key: "gakushuin-sugaku-bun", univ: "学習院大学", kamoku: "数学（文系）", tier: "学習院・東京理科", order: 153,
  basis: "文学部（コア試験）の選択科目 数学を想定した型（90分・100点は2027年度の一般選抜募集要項で確認。法・経済学部は60分。大問の数・分野は目安）",
  format: "大問4題・90分・100点。確率、数列、ベクトル・図形、微分積分。途中の考え方も書く記述式の練習。",
  minutes: 90, groups: ["数学Ⅰ", "数学A", "数学Ⅱ", "数学B", "数学C"],
  daimon: [["確率", PARTS.bunProb], ["数列・整数", PARTS.bunSeq], ["ベクトル・図形", PARTS.bunVector], ["微分積分", PARTS.bunCalc]].map(([t, parts], i) => ({ title: `第${i + 1}問　${t}`, points: 25, parts: parts as readonly string[] })),
});
