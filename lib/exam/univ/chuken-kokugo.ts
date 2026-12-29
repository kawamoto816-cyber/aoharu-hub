import type { ExamPoolSection } from "../pool/types";
import type { UnivExam } from "./types";
import { BUN, HYO, HYOGEN, KANJI, KDOK, kj, kokugoPool, type Bun } from "./kankan-kokugo-tasu";
import { CHUKEN_BUN } from "./chuken-kokugo-bun";

// 産近甲龍・日東駒専などの 国語の型 (2026-12-29)。標準的な難しさで新しく書いた文章と、関関同立の型のために書いた文章を使う。
// 形式を確かめたもの:
//   京都産業 https://www.kyoto-su.ac.jp/admissions/assets/pdf/general_japanese_lecture_2026_ksu.pdf （大学の対策資料：80分・100点・全問マーク式・大問3題。評論 8〜9問40点、小説・随筆 9問35点、古文 6〜7問25点）
//   日本 https://www.nihon-u.ac.jp/assets/ippan_i_260519.pdf （2027年度：国語60分・100点、漢文をのぞく）、大問3題 (現代文2・古文1) は https://search.keinet.ne.jp/topics/33/2267 の現代文の分析
//   龍谷 https://search.keinet.ne.jp/2505sp/topics/33_sp の現代文の分析（大問2題：評論9問・随筆か小説8問、全問マーク式）。時間は目安
//   東洋 https://search.keinet.ne.jp/2265/topics/33 の現代文の分析（大問3題：漢字・評論・古文、全問マーク式）。時間は目安
//   駒澤 https://search.keinet.ne.jp/topics/33_sp/2216 の現代文の分析（漢字・現代文・古文の3題で60分、マーク式）
//   近畿 https://jyuke-labo.com/daigakujyukentaisaku/kinkidaigaku/kamokubetsu/ （受験情報サイト：60分・100点・全問マーク式、現代文と古文）。大問の数は目安

const KJ = (i: number, w: string, syl: string, full: string, k: string, opts: [string, string][]) => ({ ...kj(`k${i}`, 1, w, syl, full, k, opts) });
/** 漢字だけの大問（傍線部の番号は使わない） */
const KANJI_Q = [
  KJ(1, "カイケツする", "ケツ", "解決", "決", [["ケツ意をかためる", "決意"], ["ケツ果を待つ", "結果"], ["ケツ席する", "欠席"], ["ケツ液をしらべる", "血液"]]),
  KJ(2, "ホショウする（責任をもつ）", "ショウ", "保証", "証", [["ショウ明する", "証明"], ["ショウ害物をよける", "障害"], ["ショウ待する", "招待"], ["ショウ品を売る", "商品"]]),
  KJ(3, "イガイな結果", "ガイ", "意外", "外", [["ガイ見で決める", "外見"], ["ガイ算を出す", "概算"], ["被ガイを受ける", "被害"], ["市ガイ地を歩く", "市街"]]),
  KJ(4, "シュウカンを変える", "カン", "習慣", "慣", [["カン例にしたがう", "慣例"], ["カン心する", "感心"], ["カン成する", "完成"], ["カン光に行く", "観光"]]),
  KJ(5, "ソンチョウする", "ソン", "尊重", "尊", [["ソン敬する", "尊敬"], ["ソン害が出る", "損害"], ["ソン在する", "存在"], ["農ソンに住む", "農村"]]),
  KJ(6, "フクザツな話", "フク", "複雑", "複", [["フク数の人", "複数"], ["フク習する", "復習"], ["フク作用がある", "副作用"], ["幸フクになる", "幸福"]]),
  KJ(7, "エイキョウを受ける", "エイ", "影響", "影", [["撮エイする", "撮影"], ["エイ画を見る", "映画"], ["エイ業する", "営業"], ["エイ遠につづく", "永遠"]]),
  KJ(8, "ツイキュウする（真理を）", "キュウ", "追究", "究", [["研キュウする", "研究"], ["要キュウする", "要求"], ["キュウ急車を呼ぶ", "救急"], ["野キュウをする", "野球"]]),
  KJ(9, "キョヒする", "ヒ", "拒否", "否", [["ヒ定する", "否定"], ["ヒ難する", "非難"], ["ヒ密を守る", "秘密"], ["ヒ用をはらう", "費用"]]),
  KJ(10, "コウケンする", "ケン", "貢献", "献", [["文ケンを調べる", "文献"], ["ケン康に気をつける", "健康"], ["ケン利を守る", "権利"], ["ケン設する", "建設"]]),
  KJ(11, "ジュウナンに考える", "ジュウ", "柔軟", "柔", [["ジュウ道を習う", "柔道"], ["ジュウ大な問題", "重大"], ["ジュウ実する", "充実"], ["ジュウ業員", "従業員"]]),
  KJ(12, "カンキョウを守る", "カン", "環境", "環", [["循カンする", "循環"], ["交カンする", "交換"], ["カン理する", "管理"], ["カン単に言う", "簡単"]]),
  KJ(13, "タイショウ的な二人（ちがいがきわだつ）", "ショウ", "対照", "照", [["ショウ明をつける", "照明"], ["ショウ状を受け取る", "賞状"], ["印ショウに残る", "印象"], ["ショウ来の夢", "将来"]]),
  KJ(14, "ケイコウがある", "ケイ", "傾向", "傾", [["ケイ斜がきつい", "傾斜"], ["ケイ験する", "経験"], ["ケイ画する", "計画"], ["風ケイを見る", "風景"]]),
  KJ(15, "ヨウイに解ける", "イ", "容易", "易", [["難イ度が高い", "難易"], ["イ見を言う", "意見"], ["イ住する", "移住"], ["イ大な人", "偉大"]]),
  KJ(16, "ギャクセツ的に言う（一見、矛盾する）", "セツ", "逆説", "説", [["セツ明する", "説明"], ["セツ約する", "節約"], ["親セツな人", "親切"], ["直セツ会う", "直接"]]),
].map((q) => ({ ...q, prompt: q.prompt.replace("傍線部（§）", "") }));

const kanjiPool = (key: string, n: number, size: number): ExamPoolSection[] => Array.from({ length: Math.floor(KANJI_Q.length / size) }, (_, i) => ({
  unit: KANJI, tag: `${key}:${n}`,
  section: { id: `${key}-kanji-${i + 1}`, title: `漢字（${i + 1}）`, lead: "次の各語について、問いに答えよ。", style: "mix", examOnly: true, questions: KANJI_Q.slice(i * size, i * size + size).map((q) => ({ ...q, id: `${key}-kanji-${q.id}` })) },
}) as ExamPoolSection);

type Kind = "評論" | "小説・随筆" | "古文" | "漢字";
const LIST: Record<Exclude<Kind, "漢字">, Bun[]> = {
  "評論": [...CHUKEN_BUN, ...BUN].filter((b) => b.unit === HYO),
  "小説・随筆": [...CHUKEN_BUN, ...BUN].filter((b) => b.unit === HYOGEN),
  "古文": [...CHUKEN_BUN, ...BUN].filter((b) => b.unit === KDOK),
};
/** 記述 (w) をのぞき、むずかしい問い (difficulty 3) をうしろにして n 問えらぶ。順は文章の中の順にもどす */
const ids = (b: Bun, n: number) => {
  const xs = b.qs.filter((q) => q.id !== "w");
  const pick = new Set([...xs].sort((p, q) => Number(p.difficulty === 3) - Number(q.difficulty === 3)).slice(0, n).map((q) => q.id));
  return xs.filter((q) => pick.has(q.id)).map((q) => q.id);
};

interface Spec { slug: string; univ: string; order: number; minutes: number; basis: string; format: string; d: { t: string; k: Kind; n: number; p: number }[] }
function make(s: Spec): UnivExam {
  const key = `${s.slug}-kokugo`;
  const hyo = s.d.filter((x) => x.k === "評論");
  const pool: ExamPoolSection[] = [];
  const sections: UnivExam["sections"] = [];
  s.d.forEach((d, i) => {
    const n = i + 1;
    if (d.k === "漢字") pool.push(...kanjiPool(key, n, d.n));
    else {
      let list = LIST[d.k];
      if (d.k === "評論" && hyo.length > 1) list = list.filter((_, j) => j % hyo.length === hyo.indexOf(d));
      pool.push(...kokugoPool(key, list.map((b) => ({ ...b, uses: [{ univ: key, n, ask: ids(b, d.n) }] }))));
    }
    sections.push({ title: `第${n}問　${d.t}`, lead: d.k === "漢字" ? "次の各語について、問いに答えよ。" : "次の文章を読み、後の問いに答えよ。", count: [d.n, d.n], mix: [0.35, 0.5, 0.15], points: d.p, prefer: d.k === "漢字" ? "single" : "material", poolTag: `${key}:${n}` });
  });
  return { key, univ: s.univ, kamoku: "国語", tier: "産近甲龍・日東駒専など", order: s.order, basis: s.basis, format: s.format, minutes: s.minutes, groups: ["現代の国語", "言語文化", "論理国語", "文学国語", "古典探究"], sections, pool };
}

export const CHUKEN_KOKUGO: UnivExam[] = [
  make({
    slug: "kyosan", univ: "京都産業大学", order: 300, minutes: 80,
    basis: "一般選抜［前期日程］3科目型の傾向を参考（80分・100点・全問マーク式・大問3題と、大問ごとの配点は、大学の対策資料で確認）",
    format: "大問3題・80分・100点・すべて選択式。評論、小説・随筆、古文。",
    d: [{ t: "評論", k: "評論", n: 9, p: 40 }, { t: "小説・随筆", k: "小説・随筆", n: 7, p: 35 }, { t: "古文", k: "古文", n: 7, p: 25 }],
  }),
  make({
    slug: "kindai", univ: "近畿大学", order: 301, minutes: 60,
    basis: "一般入試の傾向を参考（60分・100点・全問マーク式は受験情報サイトの説明による。大問の数・大問ごとの配点は目安。本番の形式は、大学の入試要項と過去問で確かめてください）",
    format: "大問3題・60分・100点（目安）・すべて選択式。評論、古文、小説・随筆。",
    d: [{ t: "評論", k: "評論", n: 8, p: 40 }, { t: "古文", k: "古文", n: 7, p: 30 }, { t: "小説・随筆", k: "小説・随筆", n: 6, p: 30 }],
  }),
  make({
    slug: "ryukoku", univ: "龍谷大学", order: 302, minutes: 60,
    basis: "一般選抜の傾向を参考（現代文2題・全問マーク式は、予備校の2026年度の分析による。試験時間・配点は目安。古文を選ぶ日程・学部もあるので、大学の入試要項で確かめてください）",
    format: "大問2題・60分（目安）・100点・すべて選択式。評論と、小説・随筆。",
    d: [{ t: "評論", k: "評論", n: 9, p: 55 }, { t: "小説・随筆", k: "小説・随筆", n: 7, p: 45 }],
  }),
  make({
    slug: "kokugakuin", univ: "國學院大学", order: 305, minutes: 60,
    basis: "A日程（全学部統一）の傾向を参考（現代文と古文などを合わせて60分・マーク式は、予備校の2026年度の分析による。学部・学科によって解く大問がちがう。配点は目安）",
    format: "大問3題・60分・100点（目安）・すべて選択式。評論2題と古文。",
    d: [{ t: "評論", k: "評論", n: 9, p: 42 }, { t: "評論", k: "評論", n: 6, p: 28 }, { t: "古文", k: "古文", n: 7, p: 30 }],
  }),
  make({
    slug: "nichidai", univ: "日本大学", order: 310, minutes: 60,
    basis: "N全学統一方式の傾向を参考（60分・100点・漢文をのぞくことは2027年度の入試要項で確認。現代文2題と古文1題は、予備校の2026年度の分析による。大問ごとの配点は目安）",
    format: "大問3題・60分・100点・すべて選択式。現代文2題と古文。",
    d: [{ t: "現代文（評論）", k: "評論", n: 7, p: 35 }, { t: "現代文（評論）", k: "評論", n: 7, p: 35 }, { t: "古文", k: "古文", n: 7, p: 30 }],
  }),
  make({
    slug: "toyo", univ: "東洋大学", order: 311, minutes: 60,
    basis: "一般選抜の傾向を参考（漢字・評論・古文の大問3題と全問マーク式は、予備校の2026年度の分析による。試験時間・配点は目安）",
    format: "大問3題・60分（目安）・100点・すべて選択式。漢字、評論、古文。",
    d: [{ t: "漢字", k: "漢字", n: 4, p: 12 }, { t: "評論", k: "評論", n: 9, p: 54 }, { t: "古文", k: "古文", n: 7, p: 34 }],
  }),
  make({
    slug: "komazawa", univ: "駒澤大学", order: 312, minutes: 60,
    basis: "全学部統一日程選抜の傾向を参考（漢字・現代文・古文の大問3題・60分・マーク式は、予備校の2026年度の分析による。配点は目安）",
    format: "大問3題・60分・100点（目安）・すべて選択式。漢字、現代文、古文。",
    d: [{ t: "漢字", k: "漢字", n: 5, p: 15 }, { t: "現代文", k: "評論", n: 10, p: 50 }, { t: "古文", k: "古文", n: 7, p: 35 }],
  }),
];
