import type { UnivExam } from "./types";
import { PARTS, fromParts, type PartDaimon } from "./parts";

// 国公立2次の 国語（記述）と、地理歴史（論述）の型 (2026-12-29)。「型の部品」方式 (parts.ts)。いままで旧帝大・神戸・一橋にしかなかった。
// 確かめたこと（公式の2027年度の要項・時間割）:
//   奈良女子 http://www.nara-wu.ac.jp/nyusi/R9ippanbosyuuyoukou.pdf （文学部 国語 12:20〜14:00＝100分・200点。問題Ⅰ現代文・Ⅱ古文・Ⅲ漢文）
//   都立 https://www.tmu.ac.jp/assets/files/download/entrance/guide/2026/2027ippannsennbatsugakuseibosyuuyoukou.pdf （人文社会学部 国語 9:30〜11:00＝90分、地理歴史 12:30〜14:00＝90分）
//   千葉 https://www.chiba-u.ac.jp/admissions/gakubu/R9ippansenbatsuboshuyoko.pdf （国語 10:10〜11:30＝80分、地理歴史 13:50〜15:10＝80分）
//   金沢 https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/07/2027_r9_nyugakusyasenbatsuyoko.pdf （国語 13:00〜14:30＝90分）
//   新潟 https://www.niigata-u.ac.jp/wp-content/uploads/2026/11/eebosyuyoukou.pdf （人文学部など 国語 13:30〜15:00＝90分）
//   岡山 https://www.okayama-u.ac.jp/user/st/nyushika/2027/pdf/bosyuyoko/ippan2027.pdf （国語の範囲に古典探究をふくむ）
//   お茶の水女子 https://www.ao.ocha.ac.jp/application/faculty/body/application_faculty_d/fil/R09senbatsu.pdf （文教育学部 国語は現代文・古文・漢文）
//   筑波 https://ac.tsukuba.ac.jp/wp/wp-content/uploads/2026/10/R9_kobetu_sec-v2.pdf 、広島 https://www.hiroshima-u.ac.jp/system/files/297499/09_senbatsu_youkou.pdf （国語の範囲に古典探究をふくむ区分がある）
//   東京学芸 https://www.u-gakugei.ac.jp/nyushi/upload/2027_tgu_ippan_appguide.pdf （国語コース 国語120分、社会コース 地理歴史120分）
//   三重 https://www.mie-u.ac.jp/exam/R08gakuseiboshuuyoukou.pdf 、愛媛 https://www.ehime-u.ac.jp/wp-content/uploads/2026/10/R9_ippanbosyuyoko.pdf
//   山口 https://www.yamaguchi-u.ac.jp/nyushi/wp-content/uploads/2024/11/r7ippan_boshu_yoko.pdf 、弘前 https://nyushi.hirosaki-u.ac.jp/wp-content/uploads/2025/07/01-R8_sbyk_comm.pdf
//   信州 https://www.shinshu-u.ac.jp/ad_portal/selection/uploads/R09senbatsuyoukou.pdf 、鹿児島 https://www.kagoshima-u.ac.jp/exam/R09-senbatu.pdf
// 確かめられなかったこと（目安として書く）: 上に書いていない時間、配点、大問の数。大阪公立は、要項をまだ読めていないので、全部を目安と書く。

type D = "H" | "B" | "K" | "C";
const J: Record<D, { t: string; parts: readonly string[]; count: [number, number]; p: number }> = {
  H: { t: "現代文（評論）", parts: PARTS.jpHyoron, count: [7, 9], p: 45 },
  B: { t: "現代文（小説・随筆）", parts: PARTS.jpBungaku, count: [6, 8], p: 40 },
  K: { t: "古文", parts: PARTS.jpKobun, count: [6, 8], p: 35 },
  C: { t: "漢文", parts: PARTS.jpKanbun, count: [5, 8], p: 30 },
};
interface U { slug: string; univ: string; order: number; who: string; min: number; note: string; d: D[] }
const NOTE = "配点・大問の数は目安。学部・学科によって、解く大問や範囲がちがうことがあるので、大学の募集要項で確かめてください";
const KOKUGO: U[] = [
  { slug: "tsukuba", univ: "筑波大学", order: 330, who: "人文・文化学群など", min: 120, note: "古文・漢文が範囲に入ることは2027年度の募集要項で確認。120分は目安", d: ["H", "B", "K", "C"] },
  { slug: "chiba", univ: "千葉大学", order: 331, who: "国語を課す学部", min: 80, note: "80分は2027年度の募集要項の時間割で確認", d: ["H", "K", "C"] },
  { slug: "toritsu", univ: "東京都立大学", order: 332, who: "人文社会学部など", min: 90, note: "90分は2027年度の募集要項の時間割で確認", d: ["H", "B", "K"] },
  { slug: "ochanomizu", univ: "お茶の水女子大学", order: 333, who: "文教育学部など", min: 90, note: "現代文・古文・漢文から出ることは2027年度の選抜要項で確認。90分は目安", d: ["H", "K", "C"] },
  { slug: "niigata", univ: "新潟大学", order: 334, who: "人文学部など", min: 90, note: "90分は2027年度の募集要項の時間割で確認", d: ["H", "K", "C"] },
  { slug: "kanadai", univ: "金沢大学", order: 335, who: "人間社会学域など", min: 90, note: "90分は2027年度の選抜要項の時間割で確認", d: ["H", "K", "C"] },
  { slug: "shizuoka", univ: "静岡大学", order: 336, who: "人文社会科学部・教育学部など", min: 80, note: "80分は目安（学科によって時間も範囲もちがう）", d: ["H", "B", "K"] },
  { slug: "narajo", univ: "奈良女子大学", order: 337, who: "文学部", min: 100, note: "100分と、現代文・古文・漢文の大問3題は2027年度の募集要項で確認", d: ["H", "K", "C"] },
  { slug: "omu", univ: "大阪公立大学", order: 338, who: "文学部・法学部など", min: 120, note: "120分は目安", d: ["H", "B", "K", "C"] },
  { slug: "okayama", univ: "岡山大学", order: 339, who: "文学部・法学部など", min: 120, note: "古文・漢文が範囲に入ることは2027年度の募集要項で確認。120分は目安", d: ["H", "B", "K", "C"] },
  { slug: "hirodai", univ: "広島大学", order: 340, who: "文学部・教育学部など", min: 120, note: "古文・漢文をふくむ範囲の区分があることは2027年度の選抜要項で確認。120分は目安", d: ["H", "B", "K", "C"] },
  { slug: "kumamoto", univ: "熊本大学", order: 341, who: "文学部・法学部など", min: 120, note: "国語200点（文学部）と、現代文・古典が範囲に入ることは2027年度の募集要項で確認。120分も要項の時間割から", d: ["H", "B", "K", "C"] },
  { slug: "gakugei", univ: "東京学芸大学", order: 342, who: "国語コース", min: 120, note: "120分と、古典探究が範囲に入ることは2027年度の募集要項で確認", d: ["H", "B", "K", "C"] },
  { slug: "mie", univ: "三重大学", order: 343, who: "人文学部", min: 120, note: "120分と、近現代の文章・古文・漢文から出ることは2026年度の募集要項で確認。教育学部は100分", d: ["H", "B", "K", "C"] },
  { slug: "ehime", univ: "愛媛大学", order: 344, who: "法文学部・教育学部", min: 100, note: "100分と、古典探究が範囲に入ることは2027年度の募集要項で確認", d: ["H", "K", "C"] },
  { slug: "yamaguchi", univ: "山口大学", order: 345, who: "人文学部・教育学部", min: 120, note: "120分と、古典探究が範囲に入ることは2025年度の募集要項で確認", d: ["H", "B", "K", "C"] },
  { slug: "hirosaki", univ: "弘前大学", order: 346, who: "人文社会科学部", min: 100, note: "古文・漢文から出ることは2026年度の選抜要項で確認。100分は目安", d: ["H", "K", "C"] },
  { slug: "kagoshima", univ: "鹿児島大学", order: 347, who: "法文学部・教育学部", min: 120, note: "120分は目安", d: ["H", "B", "K", "C"] },
  { slug: "shinshu", univ: "信州大学", order: 348, who: "サステナブル社会協創学環など", min: 90, note: "90分と、近代以降の文章から出ることは2027年度の選抜要項で確認。人文学部・教育学部の前期は総合問題", d: ["H", "B"] },
];
/** 部品の並びを大学ごとにずらす（第1回に同じ題が並ばないように） */
const rot = <T,>(xs: readonly T[], n: number) => [...xs.slice(n % xs.length), ...xs.slice(0, n % xs.length)];

const kokugo = (u: U, i: number): UnivExam => fromParts({
  key: `${u.slug}-kokugo`, univ: u.univ, kamoku: "国語", tier: "国公立", order: u.order,
  basis: `前期日程の個別学力検査「国語」（${u.who}）を想定した型（${u.note}。${NOTE}）。大問の中身は旧帝大・神戸大の型と同じ部品なので、もとの大学より難しめになることがある`,
  format: `大問${u.d.length}題・${u.min}分・${u.d.reduce((a, k) => a + J[k].p, 0)}点（目安）。${u.d.map((k) => J[k].t).join("、")}。語句や文法の小問と、字数を決めた説明・現代語訳の記述。`,
  minutes: u.min, groups: ["現代の国語", "言語文化", "論理国語", "文学国語", "古典探究"],
  daimon: u.d.map((k, n): PartDaimon => ({ title: `第${n + 1}問　${J[k].t}`, points: J[k].p, parts: rot(J[k].parts, i), count: J[k].count })),
});

const CHIREKI: { k: "nihonshi" | "sekaishi" | "chiri"; name: "日本史" | "世界史" | "地理"; groups: string[]; d: [string, readonly string[]][] }[] = [
  { k: "nihonshi", name: "日本史", groups: ["歴史総合", "日本史探究"], d: [["古代・中世", PARTS.nihonKochu], ["近世", PARTS.nihonKinsei], ["近現代", PARTS.nihonKingen]] },
  { k: "sekaishi", name: "世界史", groups: ["歴史総合", "世界史探究"], d: [["ヨーロッパ", PARTS.sekaiOushu], ["アジア", PARTS.sekaiAsia], ["近現代の世界", PARTS.sekaiGendai]] },
  { k: "chiri", name: "地理", groups: ["地理総合", "地理探究"], d: [["自然環境", PARTS.geoShizen], ["産業・資源・農業", PARTS.geoSangyo], ["人口・都市・交通", PARTS.geoJinko], ["地誌", PARTS.geoChishi]] },
];
const CU = [
  { slug: "toritsu", univ: "東京都立大学", order: 332, who: "人文社会学部（地理歴史か数学を選ぶ）", min: 90 },
  { slug: "chiba", univ: "千葉大学", order: 331, who: "国際教養学部など（地理歴史か数学を選ぶ）", min: 80 },
  { slug: "gakugei", univ: "東京学芸大学", order: 342, who: "社会コース（1科目を選ぶ）", min: 120 },
];
const chireki = CU.flatMap((u, i) => CHIREKI.map((c): UnivExam => {
  const p = c.d.length === 4 ? [25, 25, 25, 25] : [34, 33, 33];
  return fromParts({
    key: `${u.slug}-${c.k}`, univ: u.univ, kamoku: c.name, tier: "国公立", order: u.order,
    basis: `前期日程の個別学力検査「地理歴史」（${u.who}）を想定した型（${u.min}分は2027年度の募集要項の時間割で確認。配点・大問の数・分野の分け方は目安。選べる科目は、大学の募集要項で確かめてください）。大問の中身は旧帝大の型と同じ部品`,
    format: `大問${c.d.length}題・${u.min}分・100点（目安）。${c.d.map((x) => x[0]).join("、")}。資料を読んで、字数を決めて書く論述が中心。`,
    minutes: u.min, groups: c.groups,
    daimon: c.d.map(([t, parts], n): PartDaimon => ({ title: `第${n + 1}問　${t}`, points: p[n], parts: rot(parts, i) })),
  });
}));

export const KOKURITSU_BUNKEI: UnivExam[] = [...KOKUGO.map(kokugo), ...chireki];
