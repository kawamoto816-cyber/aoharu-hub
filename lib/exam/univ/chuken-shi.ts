import type { ExamPoolSection } from "../pool/types";
import type { UnivExam, UnivTier } from "./types";
import { U_AOYAMA_NIHONSHI } from "./aoyama-nihonshi";
import { U_AOYAMA_SEKAISHI } from "./aoyama-sekaishi";
import { U_KANSAI_NIHONSHI } from "./kansai-nihonshi";
import { U_KANSAI_SEKAISHI } from "./kansai-sekaishi";
import { U_KWANSEI_NIHONSHI } from "./kwansei-nihonshi";
import { U_KWANSEI_SEKAISHI } from "./kwansei-sekaishi";

// 産近甲龍・日東駒専・成成明学などの 日本史・世界史の型 (2026-12-29)。青山学院・関西・関西学院の型のために書き下ろした、選択式だけの題を組み合わせる。
// 確かめたこと（公式）:
//   明治学院 https://www.meijigakuin.ac.jp/admission/guidelines/guide_ippan/book.pdf （2027年度 A日程：地歴・公民・数学 11:40〜12:40＝60分）
//   武蔵 https://www.musashi.ac.jp/admissions/ahdlv30000000p0g-att/2027_yoko.pdf （2027年度 一般方式：選択科目60分・マークシート）
//   専修 https://www.senshu-u.ac.jp/admission/faq.html （地歴・公民はマーク式）
//   近畿 https://kindai.jp/assets/pdf/exam/2027_nyushiyoko_a4.pdf 、甲南 https://ch.konan-u.ac.jp/themes/konan/admission/assets/pdf/2027/2027_ippan.pdf
//   京都産業 https://www.kyoto-su.ac.jp/admissions/exam/pdf/adm-yoko.pdf 、東洋 https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/requirements-general/general_entry-exam_2027.pdf
//   日本 https://www.nihon-u.ac.jp/assets/ippan_i_260519.pdf 、成蹊・成城は chuken-eigo.ts の要項
//   國學院 https://www.kokugakuin.ac.jp/assets/uploads/2024/10/2b3f35ad7e154b13b419a8b87c268fe2.pdf （2025年度版）、駒澤 https://www.komazawa-u.ac.jp/exam/files/all_sub.pdf （年度の表記なし）
// 確かめられなかったこと（目安として書く）: 専修の試験時間、どの大学も大問の数・時代の分け方・配点。

type K = "nihonshi" | "sekaishi";
const from = (e: UnivExam, ...ns: number[]) => ns.flatMap((n) => e.pool.filter((p) => p.tag === `${e.key}:${n}`));
const SRC: Record<K, { t: string; xs: ExamPoolSection[] }[]> = {
  nihonshi: [
    { t: "古代・中世", xs: [...from(U_AOYAMA_NIHONSHI, 1), ...from(U_KANSAI_NIHONSHI, 1), ...from(U_KWANSEI_NIHONSHI, 1)] },
    { t: "近世・幕末", xs: [...from(U_AOYAMA_NIHONSHI, 2), ...from(U_KANSAI_NIHONSHI, 2), ...from(U_KWANSEI_NIHONSHI, 2)] },
    { t: "近現代", xs: [...from(U_AOYAMA_NIHONSHI, 3), ...from(U_KANSAI_NIHONSHI, 3), ...from(U_KWANSEI_NIHONSHI, 3)] },
  ],
  sekaishi: [
    { t: "アジアの前近代", xs: [...from(U_AOYAMA_SEKAISHI, 1), ...from(U_KANSAI_SEKAISHI, 1), ...from(U_KWANSEI_SEKAISHI, 1)] },
    { t: "ヨーロッパ・西アジアの前近代", xs: [...from(U_AOYAMA_SEKAISHI, 2), ...from(U_KANSAI_SEKAISHI, 2), ...from(U_KWANSEI_SEKAISHI, 2)] },
    { t: "近現代の世界", xs: [...from(U_AOYAMA_SEKAISHI, 3), ...from(U_KANSAI_SEKAISHI, 3, 4), ...from(U_KWANSEI_SEKAISHI, 3, 4)] },
  ],
};
const bare = (s?: string) => (s ?? "").replace(/^第\d+問　/, "");

interface U { slug: string; univ: string; how: string; order: number; /** 試験時間（省略＝60分） */ min?: number; /** 数学に数学B・C（数列・ベクトル）をふくまない */ noB?: boolean; /** 数学（文系）を作らない（出題の範囲が部品と合わないため） */ noMath?: boolean; /** 数学（文系）だけを作る（地歴を出さない薬学部など） */ mathOnly?: boolean; /** 一覧の見出し（省略＝産近甲龍・日東駒専など） */ tier?: UnivTier; checked?: string }
export const CHUKEN_U: U[] = [
  { slug: "kyosan", univ: "京都産業大学", how: "一般選抜［前期日程］", order: 300, checked: "60分は2027年度の入学試験要項の時間割から、マーク式は大学の対策資料で確認" },
  { slug: "kindai", univ: "近畿大学", how: "一般入試（医学部をのぞく）", order: 301, checked: "60分・100点は2027年度の入学試験要項で確認" },
  { slug: "ryukoku", univ: "龍谷大学", how: "一般選抜前期日程（文系型）", order: 302, checked: "60分・100点は2027年度の入試ガイドで確認。地歴はマーク式、数学は記述式" },
  { slug: "konan", univ: "甲南大学", how: "一般選抜（前期日程）", order: 303, checked: "60分・100点は2027年度の入学試験要項で確認" },
  { slug: "kokugakuin", univ: "國學院大学", how: "A日程（全学部統一）", order: 305, checked: "60分・マークセンス方式は2025年度の入学試験要項で確認" },
  { slug: "seikei", univ: "成蹊大学", how: "A方式（3教科型・学部個別）", order: 306, checked: "60分は2027年度の入学試験要項で確認。経済・経営・法学部は全科目マークシート" },
  { slug: "seijo", univ: "成城大学", how: "A方式（学部別選抜）", order: 307, checked: "60分・100点は2027年度の学生募集要項で確認。本番は、選択式のほかに記述式もある" },
  { slug: "meigaku", univ: "明治学院大学", how: "一般入学試験（A日程）", order: 308, checked: "60分は2027年度の入学試験要項の時間割で確認" },
  { slug: "musashi", univ: "武蔵大学", how: "一般方式", order: 309, checked: "60分・マークシート方式は2027年度の入学試験要項で確認" },
  { slug: "nichidai", univ: "日本大学", how: "N全学統一方式", order: 310, checked: "60分・100点は2027年度の入試要項で確認" },
  { slug: "toyo", univ: "東洋大学", how: "一般選抜", order: 311, checked: "60分・全問マークシート方式は2027年度の入学試験要項で確認" },
  { slug: "komazawa", univ: "駒澤大学", how: "全学部統一日程選抜", order: 312, checked: "60分・100点・マークセンス方式は大学の科目一覧で確認" },
  { slug: "senshu", univ: "専修大学", how: "一般選抜（前期入学試験）", order: 313, checked: "マーク式は大学のQ&Aで確認" },
  { slug: "nanzan", univ: "南山大学", how: "一般入試", order: 314, checked: "60分は2027年度の入学試験要項の時間割で、100点は同じ要項で確認" },
  { slug: "meijo", univ: "名城大学", how: "一般選抜A方式（3教科型）", order: 315, checked: "60分・100点・マーク式は2027年度の要項で確認" },
  { slug: "chukyo", univ: "中京大学", how: "一般選抜 前期日程A方式", order: 316, checked: "60分・100点は2027年度の入試ガイドで確認。本番は、選択式のほかに記述式もある" },
  { slug: "hokkaigakuen", univ: "北海学園大学", how: "一般選抜（1部）", order: 317, checked: "60分は2027年度の要項で確認。配点は学科によって100点か150点。数学は計算の過程も書く問題がある" },
  { slug: "fukudai", univ: "福岡大学", how: "前期日程", order: 318, min: 70, checked: "70分・100点は令和9年度の入学試験要項で確認" },
  { slug: "dokkyo", univ: "獨協大学", how: "一般入試（学科別）", order: 319, checked: "60分は2027年度の受験の手引きで確認" },
  { slug: "kanagawa", univ: "神奈川大学", how: "一般入試（全学統一型）", order: 320, min: 70, checked: "70分・100点は2026年度の入学試験要項で確認" },
  { slug: "kyotojoshi", univ: "京都女子大学", how: "一般選抜前期（3科目型）", order: 321, checked: "60分は、2科目で120分（2027年度の学生募集要項で確認）の半分" },
  { slug: "setsunan", univ: "摂南大学", how: "一般選抜", order: 322, checked: "60分・マークセンス方式は2027年度の入試ガイドで確認" },
  { slug: "aichidai", univ: "愛知大学", how: "一般選抜 スタンダード方式", order: 323, noB: true, checked: "60分・100点は2027年度の一般選抜募集要項で確認。本番は、選択式のほかに記述式も多い" },
  { slug: "tohokugakuin", univ: "東北学院大学", how: "一般選抜（前期日程）", order: 324, checked: "60分は、選択2科目で120分（2027年度の学生募集要項の時間割で確認）の半分。100点は同じ要項で確認。本番には記述式もある" },
  { slug: "tokai", univ: "東海大学", how: "全学部統一選抜・一般選抜", order: 325, min: 70, noB: true, checked: "70分・100点は2027年度の入学試験要項で確認" },
  { slug: "teikyo", univ: "帝京大学", how: "一般選抜", order: 326, noMath: true, checked: "60分は、選択2科目で120分（2026年度の入学試験要項で確認）の半分。100点は同じ要項で確認。本番には記述式もある" },
  { slug: "tcu", univ: "東京都市大学", how: "一般選抜（前期。環境学部など、数学Ⅲをふくまない学部）", order: 352, min: 90, checked: "90分・100点は大学の入試情報サイトで2026年12月に確認" },
  { slug: "tsuda", univ: "津田塾大学", how: "一般選抜A方式", order: 360, checked: "60分・100点は2027年度の一般選抜要項で確認。本番には記述式の問題もある" },
  { slug: "twcu", univ: "東京女子大学", how: "一般選抜（個別学力試験型 前期日程）", order: 362, checked: "60分・100点は2027年度の入学試験要項で確認。本番は記述式" },
  { slug: "jwu", univ: "日本女子大学", how: "一般選抜（個別選抜型）", order: 364, min: 70, checked: "70分・100点は2027年度の募集要項で確認。本番は記述式の問題があり、一部の科目はマーク式も使う" },
  { slug: "doshishajoshi", univ: "同志社女子大学", how: "一般入学試験（前期日程）", order: 366, noMath: true, checked: "60分・100点は2027年度の大学の入試ページで確認" },
  { slug: "kobegakuin", univ: "神戸学院大学", how: "一般選抜（前期日程）", order: 368, min: 70, noB: true, checked: "70分・マークセンス方式は2027年度の入学試験要項で確認。本番は150点満点" },
  { slug: "otemon", univ: "追手門学院大学", how: "一般入試 前期日程（3教科型）", order: 370, checked: "60分・100点・マーク式は2027年度の入試ページで確認" },
  { slug: "toyaku", univ: "東京薬科大学", how: "薬学部 一般選抜B方式", order: 420, min: 80, mathOnly: true, tier: "私立の医・薬系", checked: "80分・100点は2027年度の大学の入試ページで確認" },
  { slug: "meiyaku", univ: "明治薬科大学", how: "一般選抜B方式前期", order: 422, min: 70, mathOnly: true, tier: "私立の医・薬系", checked: "70分・100点は2027年度の試験要項で確認" },
  { slug: "hoshi", univ: "星薬科大学", how: "一般選抜B方式", order: 424, min: 80, mathOnly: true, tier: "私立の医・薬系", checked: "80分・100点・マークシート方式は2027年度の学生募集要項で確認" },
  { slug: "kobeyaku", univ: "神戸薬科大学", how: "一般選抜A日程", order: 426, min: 60, mathOnly: true, tier: "私立の医・薬系", checked: "60分・100点は2027年度の募集要項で、記述式は大学の入試ページで確認" },
  { slug: "ompuyaku", univ: "大阪医科薬科大学（薬学部）", how: "薬学部 一般入学試験A", order: 428, min: 75, mathOnly: true, tier: "私立の医・薬系", checked: "75分・100点は2027年度の入学試験要項で確認。本番には記述式の問題もある" },
];

function make(u: U, k: K, ui: number): UnivExam {
  const key = `${u.slug}-${k}`;
  const name = k === "nihonshi" ? "日本史" : "世界史";
  const src = SRC[k];
  const pool = src.flatMap((d, i) => {
    const seen = new Set<string>();
    const xs = d.xs.filter((p) => !seen.has(bare(p.section.title)) && seen.add(bare(p.section.title)));
    // 大学ごとに、少しずつちがう題の組にする（全部で8つ）
    const at = (ui * 3) % xs.length;
    return [...xs.slice(at), ...xs.slice(0, at)].slice(0, 8).map((p) => ({ ...p, tag: `${key}:${i + 1}`, section: { ...p.section, id: `${key}-${p.section.id}`, title: bare(p.section.title) } }));
  });
  return {
    key, univ: u.univ, kamoku: name, tier: "産近甲龍・日東駒専など", order: u.order,
    basis: `${u.how}の選択科目 ${name}の傾向を参考（${u.checked ? `${u.checked}。` : "試験時間は目安。"}大問の数・時代の分け方・配点は目安。本番の形式は、大学の入試要項と過去問で確かめてください）`,
    format: `大問3題・${u.min ?? 60}分${/^\d+分/.test(u.checked ?? "") ? "" : "（目安）"}・100点（目安）・すべて選択式。${src.map((d) => d.t).join("、")}。`,
    minutes: u.min ?? 60,
    groups: [`${name}探究`],
    sections: src.map((d, i) => ({ title: `第${i + 1}問　${d.t}`, lead: "次の文章を読み、空欄・下線部などに関する問いに答えよ。", count: [8, 8], mix: [0.4, 0.4, 0.2], points: i === 0 ? 34 : 33, prefer: "material", poolTag: `${key}:${i + 1}` })),
    pool,
  };
}
export const CHUKEN_SHI: UnivExam[] = CHUKEN_U.flatMap((u, i) => u.mathOnly ? [] : [make(u, "nihonshi", i), make(u, "sekaishi", i)]);
