import type { UnivExam } from "./types";
import { PARTS, fromParts, type PartDaimon } from "./parts";

// 47都道府県の国立大学へ広げる分の大学別型（2026-11-23）。「型の部品」方式 (parts.ts)。
// 大問の中身は旧帝大・神戸大の型と共通の部品で、大学ごとに 時間・大問の数・大問の並び だけを合わせている。
//
// 形式の調べ方：受験情報サイト「じゅけラボ予備校」の各大学の「入試科目別受験対策」ページ
//   https://jyuke-labo.com/daigakujyukentaisaku/<大学>/kamokubetsu/ （2026-11-23 に1校ずつ読んだ）
// に書かれている 試験時間・大問数・大問の分野 をそのまま使った。大学の公式の募集要項とは照合していないので、
// 画面の basis に「正確な時間・配点は募集要項で確かめること」と書く。
//   - 時間と大問数の両方が書かれていた科目だけを型にした（どちらかが無い大学・科目は作っていない。下の「まだ作っていないもの」）
//   - guess: true は、大問ごとの分野がページに無く、一般的な構成（長文2＋英作文、よく出る分野）で並べたもの
//   - 文法・語法の大問、整序英作文は部品が無いので入れていない（omit に書いて、画面の format に出す）。小問集合は近い分野の大問に置きかえた
//   - 満点は、大問ごとの目安（長文60・英作文/和文英訳/会話文40・数学は1題50）を足したもの。実際の配点ではない
//
// 大学公式での確認（2026-11-23 夜〜。記録は /home/claude/work/univ/official.md → docs/univ-official-check.md）：
//   各大学の一般選抜「学生募集要項」の PDF を全文読み、個別学力検査の時間割と照らす。official をつけた科目が確認ずみ。
//   募集要項に書いてあるのは試験時間と配点まで。大問数は募集要項には無く、過去の問題・出題意図で確かめる必要がある（まだしていない）。
//   弘前・秋田・群馬・滋賀・愛媛は、じゅけラボのページに時間が無かったが、募集要項で時間が確かめられたので型にした。
//
// まだ作っていないもの：
//   福島の数学・小論文、愛媛の英語、筑波の数学、千葉の数学（理系）、金沢の英語、
//   岡山・徳島・高知・長崎・香川・山口の数学（理系）の一部、岐阜の英語（全50問の選択式で、記述の部品では組めない）など。

type E = "R" | "E" | "T" | "K";
type B = "calc" | "prob" | "seq" | "vector" | "coord";
type S = "phyMech" | "phyEM" | "phyWaveHeat" | "chemTheory" | "chemInorg" | "chemOrg" | "bioCell" | "bioGene" | "bioBodyEco";
type R = "diff" | "int" | "limit" | "prob" | "seq" | "complex" | "vector";

const E_PARTS: Record<E, readonly string[]> = { R: PARTS.eigoRead, E: PARTS.eigoEssay, T: PARTS.eigoTranslate, K: PARTS.eigoTalk };
const E_POINTS: Record<E, number> = { R: 60, E: 40, T: 40, K: 40 };
const B_PARTS: Record<B, readonly string[]> = { calc: PARTS.bunCalc, prob: PARTS.bunProb, seq: PARTS.bunSeq, vector: PARTS.bunVector, coord: PARTS.bunCoord };
const R_PARTS: Record<R, readonly string[]> = { diff: PARTS.riDiff, int: PARTS.riInt, limit: PARTS.riLimit, prob: PARTS.riProb, seq: PARTS.riSeq, complex: PARTS.riComplex, vector: PARTS.riVector };

/** 同じ種類の大問が何題かあるとき、部品を重ならないように分ける（1つの型の中で同じ部品は2回使えない） */
function split<K extends string>(kinds: K[], parts: Record<K, readonly string[]>): string[][] {
  const total: Partial<Record<K, number>> = {};
  for (const k of kinds) total[k] = (total[k] ?? 0) + 1;
  const seen: Partial<Record<K, number>> = {};
  return kinds.map((k) => {
    const n = total[k]!;
    const i = (seen[k] = (seen[k] ?? 0) + 1) - 1;
    const out = parts[k].filter((_, j) => j % n === i);
    if (!out.length) throw new Error(`部品が足りない: ${k} を ${n} 題`);
    return out;
  });
}

interface Sub<K> {
  minutes: number;
  /** [種類, 題] を大問の順に */
  d: [K, string][];
  /** どの学部の問題を参考にしたか */
  who: string;
  guess?: boolean;
  /** 部品が無くて入れていない大問 */
  omit?: string;
  /** 出していない大問の数 (省略＝1) */
  omitN?: number;
  /** 本番の試験時間 (一部の大問だけを取り出した型で、minutes とちがうとき) */
  realMinutes?: number;
  /** 大問の数も公開情報で確かめられず、目安で置いたもの（guess とあわせて使う） */
  countGuess?: boolean;
  /** 日程（省略＝前期日程） */
  nittei?: string;
  /** 形式の参考にした資料（省略＝受験情報サイトの公開情報） */
  src?: string;
  /** 試験時間の確かめ方が official で書けないとき、その説明の文 */
  timeNote?: string;
  /** 試験時間を大学公式の学生募集要項で確かめた（その資料の年度。「令和8年度」） */
  official?: string;
}
interface Univ {
  slug: string;
  univ: string;
  order: number;
  eigo?: Sub<E>;
  bun?: Sub<B>;
  ri?: Sub<R>;
  butsuri?: Sub<S>;
  kagaku?: Sub<S>;
  seibutsu?: Sub<S>;
}

const S_PARTS: Record<S, readonly string[]> = { phyMech: PARTS.phyMech, phyEM: PARTS.phyEM, phyWaveHeat: PARTS.phyWaveHeat, chemTheory: PARTS.chemTheory, chemInorg: PARTS.chemInorg, chemOrg: PARTS.chemOrg, bioCell: PARTS.bioCell, bioGene: PARTS.bioGene, bioBodyEco: PARTS.bioBodyEco };

const U: Univ[] = [
  {
    slug: "hirosaki", univ: "弘前大学", order: 300,
    eigo: { minutes: 90, official: "令和8年度", who: "人文社会科学部・教育学部・医学部", d: [["K", "会話文の読解"], ["R", "長文読解（説明文）"], ["E", "自由英作文（実際は会話を踏まえた英語表現と、日本文化の説明）"], ["E", "メール形式の英作文（約100語）"]] },
    bun: { minutes: 90, official: "令和8年度", who: "人文社会科学部・教育学部・農学生命科学部（数学①）", d: [["vector", "図形と計量"], ["seq", "データと自然数の和"], ["coord", "不等式の表す領域"]] },
    ri: { minutes: 90, official: "令和8年度", who: "教育学部・理工学部（数学②）", d: [["int", "積分法"], ["diff", "関数の増減・極値・グラフ"], ["vector", "空間ベクトル"]] },
    butsuri: { minutes: 90, official: "令和8年度", src: "受験情報サイトの公開情報（令和8年度の記述）", who: "理工学部・教育学部・医学部保健学科", d: [["phyMech", "力学（実際は斜面と力のモーメント）"], ["phyWaveHeat", "波動・熱（実際はドップラー効果と干渉）"], ["phyEM", "電磁気（実際は電磁誘導と交流）"]] },
    kagaku: { minutes: 90, official: "令和8年度", src: "受験情報サイトの公開情報（令和8年度の記述）", who: "理工学部・農学生命科学部・教育学部・医学部保健学科", d: [["chemOrg", "有機（実際は芳香族化合物）"], ["chemInorg", "無機（実際は周期表と金属）"], ["chemInorg", "無機（実際は硫酸銅）"], ["chemTheory", "理論（実際は気体）"]] },
    seibutsu: { minutes: 90, official: "令和8年度", src: "受験情報サイトの公開情報（令和8年度の記述）", who: "農学生命科学部・教育学部・医学部保健学科", d: [["bioBodyEco", "体のはたらき・生態（実際は分類と進化）"], ["bioGene", "遺伝と発生（実際は受精と初期発生）"], ["bioBodyEco", "体のはたらき・生態（実際は視覚と自律神経）"], ["bioBodyEco", "体のはたらき・生態（実際は植生と生態系）"]] },
  },
  {
    slug: "akita", univ: "秋田大学", order: 300,
    eigo: { minutes: 60, official: "令和8年度", who: "国際資源学部・教育文化学部・医学部保健学科・情報データ科学部", d: [["R", "長文読解"], ["R", "長文読解"], ["E", "英作文（具体例を挙げて一段落）"]] },
    bun: { minutes: 90, official: "令和8年度", who: "教育文化学部・情報データ科学部（文系）", d: [["coord", "2次関数の最大・最小"], ["calc", "3次関数の微分・積分"], ["vector", "三角形と外接円のベクトル"]] },
    ri: { minutes: 90, official: "令和8年度", who: "国際資源学部・総合環境理工学部・情報データ科学部（理系）", d: [["vector", "三角形と外接円のベクトル"], ["diff", "円の位置関係・図形"], ["int", "曲線と接線・回転体の体積"]] },
    butsuri: { minutes: 60, timeNote: "試験時間は、大学の令和8年度一般選抜の学生募集要項の時間割から読み取った目安（学部・科目との対応は確かめきれていない）。", who: "総合環境理工学部・国際資源学部", guess: true, countGuess: true, d: [["phyMech", "力学"], ["phyEM", "電磁気"]] },
    kagaku: { minutes: 60, timeNote: "試験時間は、大学の令和8年度一般選抜の学生募集要項の時間割から読み取った目安（学部・科目との対応は確かめきれていない）。", src: "受験情報サイトの公開情報（令和8年度の記述）", who: "総合環境理工学部・国際資源学部", d: [["chemInorg", "無機（実際はカルシウム化合物など）"], ["chemTheory", "理論（実際は電池と酸化還元）"], ["chemOrg", "有機・高分子（実際は高分子）"]] },
    seibutsu: { minutes: 60, timeNote: "試験時間は、大学の令和8年度一般選抜の学生募集要項の時間割から読み取った目安（学部・科目との対応は確かめきれていない）。", src: "受験情報サイトの公開情報（令和8年度の記述）", who: "国際資源学部・総合環境理工学部 応用化学生物学科", d: [["bioCell", "細胞（実際は分類と細胞小器官）"], ["bioBodyEco", "体のはたらき・生態（実際は免疫）"]] },
  },
  {
    slug: "gunma", univ: "群馬大学", order: 302,
    eigo: { minutes: 120, official: "令和8年度", who: "情報学部", d: [["R", "長文読解"], ["R", "長文読解（和訳・日本語説明）"], ["T", "和文英訳"]] },
    bun: { minutes: 120, official: "令和8年度", who: "情報学部（数学Ⅲをふくまない選択）", d: [["seq", "式の処理・数列の和・整数"], ["prob", "確率"], ["coord", "数列・三角関数と数学的帰納法"], ["vector", "空間ベクトル"], ["calc", "関数のグラフ・面積・最大値"]] },
    ri: { minutes: 120, official: "令和8年度", who: "情報学部（数学Ⅲをふくむ選択）", d: [["seq", "式の処理・数列の和・整数"], ["prob", "確率"], ["limit", "数列・三角関数と数学的帰納法"], ["vector", "空間ベクトル"], ["int", "指数関数・三角関数の微分積分と極限"]] },
    butsuri: { minutes: 120, timeNote: "試験時間は、大学の2026年度一般選抜の学生募集要項の時間割から読み取った目安（科目との対応は確かめきれていない）。", who: "理工学部（理科1科目）", guess: true, countGuess: true, d: [["phyMech", "力学"], ["phyMech", "力学"], ["phyEM", "電磁気"], ["phyWaveHeat", "波動・熱力学"]] },
    kagaku: { minutes: 120, timeNote: "試験時間は、大学の2026年度一般選抜の学生募集要項の時間割から読み取った目安（科目との対応は確かめきれていない）。", who: "理工学部（理科1科目）", guess: true, countGuess: true, d: [["chemTheory", "理論"], ["chemTheory", "理論"], ["chemInorg", "無機"], ["chemOrg", "有機"]] },
    seibutsu: { minutes: 120, timeNote: "試験時間は、大学の2026年度一般選抜の学生募集要項の時間割から読み取った目安（科目との対応は確かめきれていない）。", who: "理工学部 物質・環境類（理科1科目）", guess: true, countGuess: true, d: [["bioCell", "細胞と代謝"], ["bioGene", "遺伝と発生"], ["bioBodyEco", "体のはたらきと生態"], ["bioBodyEco", "体のはたらきと生態"]] },
  },
  {
    slug: "iwate", univ: "岩手大学", order: 301,
    eigo: { minutes: 90, official: "令和8年度", who: "人文社会科学部", d: [["R", "長文読解（文化・社会）"], ["R", "長文読解（人生観・随想）"], ["E", "資料を踏まえた英語エッセイ"]] },
    ri: { minutes: 120, official: "令和8年度", who: "理工学部", d: [["complex", "複素数"], ["prob", "場合の数・確率"], ["vector", "ベクトル"], ["seq", "数列"], ["int", "積分と極限"]] },
    butsuri: { minutes: 120, official: "令和8年度", src: "受験情報サイトの公開情報（令和8年度の記述）", who: "農学部・獣医学部（理科1科目）", d: [["phyMech", "力学（実際は人工衛星と万有引力）"], ["phyMech", "力学（実際は振り子と衝突）"], ["phyWaveHeat", "熱・波動（実際は気体の状態変化）"], ["phyWaveHeat", "熱・波動（実際は光の速さの測定）"], ["phyEM", "電磁気"]] },
    kagaku: { minutes: 120, official: "令和8年度", src: "受験情報サイトの公開情報（令和8年度の記述）", who: "農学部・獣医学部（理科1科目）", d: [["chemTheory", "理論（実際は溶解度と結晶水）"], ["chemTheory", "理論（実際は化学平衡）"], ["chemTheory", "理論（実際は電池）"], ["chemOrg", "有機（実際は構造決定）"], ["chemOrg", "有機・高分子（実際は糖類など）"]] },
    seibutsu: { minutes: 120, official: "令和8年度", src: "受験情報サイトの公開情報（令和8年度の記述）", who: "農学部・獣医学部（理科1科目）", guess: true, d: [["bioGene", "遺伝と発生（実際は集団遺伝と進化）"], ["bioGene", "遺伝と発生（実際は遺伝情報）"], ["bioCell", "細胞と代謝"], ["bioBodyEco", "体のはたらき・生態（実際は神経）"], ["bioBodyEco", "体のはたらき・生態（実際は感覚器）"]] },
  },
  {
    slug: "yamagata", univ: "山形大学", order: 302,
    eigo: { minutes: 90, official: "令和8年度", who: "人文社会科学部・教育学部・医学部", d: [["R", "意見記事の読解（1本目）"], ["R", "意見記事の読解（2本目）と自分の意見"]] },
    bun: { minutes: 90, official: "令和8年度", who: "人文社会科学部", d: [["prob", "確率"], ["calc", "放物線と接線・面積"], ["vector", "ベクトル"]] },
    ri: { minutes: 120, official: "令和8年度", who: "理学部・医学部医学科", d: [["prob", "確率"], ["vector", "ベクトル"], ["seq", "数列"], ["int", "数学Ⅲの極限・微分・積分"]] },
    butsuri: { minutes: 120, official: "令和8年度", src: "受験情報サイトの公開情報（2026年度の記述）", who: "理学部・工学部", d: [["phyMech", "力学（実際は半円形のレールと台の運動）"], ["phyEM", "電磁気（実際はコイルと自己誘導）"], ["phyWaveHeat", "熱・波動（実際は海中のピストンと気体）"]] },
    kagaku: { minutes: 120, official: "令和8年度", src: "受験情報サイトの公開情報（2026年度の記述）", who: "理学部・工学部など", d: [["chemTheory", "理論（実際は電気化学・滴定・反応熱）"], ["chemTheory", "理論（実際は結合と気体）"], ["chemInorg", "無機（実際はカルシウムと硫化物の沈殿）"], ["chemOrg", "有機（実際はエステルと異性体）"], ["chemOrg", "有機・高分子（実際は芳香族化合物と高分子）"]] },
    seibutsu: { minutes: 120, official: "令和8年度", src: "受験情報サイトの公開情報（2026年度の記述）", who: "理学部・農学部など", d: [["bioGene", "遺伝と発生（実際は発生と誘導）"], ["bioCell", "細胞（実際は生体膜と物質の輸送）"], ["bioBodyEco", "体のはたらき・生態（実際は植物ホルモン）"], ["bioBodyEco", "体のはたらき・生態（実際は個体数の推定）"]] },
  },
  // 福島・埼玉・新潟（2026-12-22）：試験時間は募集要項で確かめた。大問の数と分野は公開情報で確かめられなかったので目安
  {
    slug: "fukushima", univ: "福島大学", order: 303,
    eigo: { minutes: 70, official: "令和8年度", who: "経済経営学類", guess: true, countGuess: true, d: [["R", "長文読解"], ["R", "長文読解"], ["E", "英作文"]] },
    ri: { minutes: 120, official: "令和8年度", who: "共生システム理工学類・人間発達文化学類 数理自然科学コース", guess: true, countGuess: true, d: [["prob", "場合の数・確率"], ["seq", "数列"], ["vector", "ベクトル"], ["int", "微分・積分"]] },
    butsuri: { minutes: 120, official: "令和8年度", who: "共生システム理工学類", guess: true, countGuess: true, d: [["phyMech", "力学"], ["phyMech", "力学"], ["phyEM", "電磁気"], ["phyWaveHeat", "波動・熱力学"]] },
    kagaku: { minutes: 120, official: "令和8年度", who: "共生システム理工学類", guess: true, countGuess: true, d: [["chemTheory", "理論"], ["chemTheory", "理論"], ["chemInorg", "無機"], ["chemOrg", "有機"]] },
    seibutsu: { minutes: 120, official: "令和8年度", who: "共生システム理工学類", guess: true, countGuess: true, d: [["bioCell", "細胞と代謝"], ["bioGene", "遺伝と発生"], ["bioBodyEco", "体のはたらきと生態"], ["bioBodyEco", "体のはたらきと生態"]] },
  },
  {
    slug: "saitama", univ: "埼玉大学", order: 303,
    eigo: { minutes: 90, official: "令和8年度", who: "教養学部・経済学部・教育学部", guess: true, countGuess: true, d: [["R", "長文読解"], ["R", "長文読解"], ["E", "英作文"]] },
    bun: { minutes: 90, official: "令和8年度", who: "経済学部・教育学部など", guess: true, countGuess: true, d: [["calc", "微分・積分"], ["prob", "場合の数・確率"], ["seq", "数列"], ["vector", "ベクトル"]] },
    ri: { minutes: 120, timeNote: "試験時間は、理学部数学科の120分を大学の令和8年度一般選抜の学生募集要項で確かめた。工学部の120分は受験情報サイトの記載。", who: "工学部・理学部数学科", guess: true, countGuess: true, d: [["diff", "微分法"], ["int", "積分法"], ["prob", "場合の数・確率"], ["vector", "ベクトル"]] },
    seibutsu: { minutes: 120, official: "令和8年度", who: "理学部 分子生物学科", guess: true, countGuess: true, d: [["bioCell", "細胞と代謝"], ["bioCell", "細胞と代謝"], ["bioGene", "遺伝と発生"], ["bioBodyEco", "体のはたらきと生態"]] },
  },
  {
    slug: "niigata", univ: "新潟大学", order: 303,
    eigo: { minutes: 90, official: "令和8年度", who: "人文学部・教育学部・法学部・理学部・医学部・歯学部・工学部・農学部", guess: true, countGuess: true, d: [["R", "長文読解"], ["R", "長文読解"], ["E", "英作文"]] },
    bun: { minutes: 90, official: "令和8年度", who: "人文学部・経済科学部・教育学部など", guess: true, countGuess: true, d: [["calc", "微分・積分"], ["prob", "場合の数・確率"], ["vector", "ベクトル"]] },
    ri: { minutes: 120, official: "令和8年度", who: "理学部（理数重点選抜）・工学部", guess: true, countGuess: true, d: [["vector", "ベクトル"], ["prob", "場合の数・確率"], ["limit", "極限"], ["int", "積分法と面積"]] },
    butsuri: { minutes: 90, official: "令和8年度", who: "工学部・理学部・農学部など（理科1科目）", guess: true, countGuess: true, d: [["phyMech", "力学"], ["phyEM", "電磁気"], ["phyWaveHeat", "波動・熱力学"]] },
    kagaku: { minutes: 90, official: "令和8年度", who: "工学部・理学部・農学部など（理科1科目）", guess: true, countGuess: true, d: [["chemTheory", "理論"], ["chemInorg", "無機"], ["chemOrg", "有機"], ["chemOrg", "有機・高分子"]] },
    seibutsu: { minutes: 90, official: "令和8年度", who: "理学部・農学部など（理科1科目）", guess: true, countGuess: true, d: [["bioCell", "細胞と代謝"], ["bioGene", "遺伝と発生"], ["bioBodyEco", "体のはたらきと生態"]] },
  },
  {
    slug: "utsunomiya", univ: "宇都宮大学", order: 303,
    eigo: { minutes: 120, official: "令和8年度", who: "国際学部", d: [["R", "長文読解（論説文）"], ["R", "長文読解（物語文）"], ["E", "英作文（意見と理由）"], ["K", "会話文"]] },
    ri: { minutes: 90, official: "令和8年度", who: "地域デザイン科学部・工学部・農学部", d: [["prob", "確率と数列"], ["diff", "三角関数・接線・面積"], ["int", "曲線と面積・積分"]] },
    butsuri: { minutes: 120, official: "令和8年度", src: "受験情報サイトの公開情報（令和8年度の記述）", who: "工学部", omit: "単位と次元の大問", d: [["phyMech", "力学（実際は斜面と摩擦）"], ["phyWaveHeat", "熱・波動（実際は気体と熱機関）"], ["phyEM", "電磁気（実際はコンデンサーの回路）"], ["phyWaveHeat", "波動・熱（実際はX線回折と電子の波）"]] },
    kagaku: { minutes: 120, official: "令和8年度", src: "受験情報サイトの公開情報（令和8年度の記述）", who: "工学部", d: [["chemTheory", "理論（実際は電離平衡と滴定）"], ["chemOrg", "有機・高分子（実際は油脂と芳香族化合物）"], ["chemTheory", "理論（実際は気体と反応の速さ）"]] },
    seibutsu: { minutes: 90, official: "令和8年度", src: "受験情報サイトの公開情報（令和8年度の記述）", who: "農学部", d: [["bioCell", "細胞と代謝（実際は光合成と呼吸）"], ["bioGene", "遺伝と発生（実際は細胞周期と生殖）"], ["bioBodyEco", "体のはたらき・生態（実際は昆虫の社会と血縁）"]] },
  },
  {
    slug: "toyama", univ: "富山大学", order: 304,
    eigo: { minutes: 90, official: "令和8年度", who: "人文学部・経済学部・教育学部", guess: true, d: [["R", "長文読解"], ["R", "長文読解"], ["E", "英作文"]] },
    bun: { minutes: 90, official: "令和8年度", who: "文系", guess: true, d: [["calc", "微分・積分"], ["prob", "場合の数・確率"], ["vector", "ベクトル"]] },
    ri: { minutes: 120, official: "令和8年度", who: "理系", guess: true, d: [["diff", "微分法"], ["int", "積分法"], ["prob", "場合の数・確率"]] },
    butsuri: { minutes: 90, official: "令和8年度", who: "理学部・工学部・都市デザイン学部（理科1科目）", guess: true, countGuess: true, d: [["phyMech", "力学"], ["phyEM", "電磁気"], ["phyWaveHeat", "波動・熱力学"]] },
    kagaku: { minutes: 90, official: "令和8年度", who: "理学部・工学部・都市デザイン学部（理科1科目）", guess: true, countGuess: true, d: [["chemTheory", "理論"], ["chemInorg", "無機"], ["chemOrg", "有機"], ["chemOrg", "有機・高分子"]] },
    seibutsu: { minutes: 90, official: "令和8年度", who: "理学部・都市デザイン学部 地球システム科学科（理科1科目）", guess: true, countGuess: true, d: [["bioCell", "細胞と代謝"], ["bioGene", "遺伝と発生"], ["bioBodyEco", "体のはたらきと生態"]] },
  },
  {
    slug: "fukui", univ: "福井大学", order: 305,
    eigo: { minutes: 100, official: "令和8年度", src: "受験情報サイトの公開情報（令和8年度の記述）", who: "教育学部", d: [["R", "長文読解"], ["R", "長文読解（実際は英語の問いに英語で答える問題もふくむ）"], ["E", "自由英作文"]] },
    bun: { minutes: 110, official: "令和8年度", who: "教育学部・国際地域学部", guess: true, d: [["calc", "微分・積分"], ["prob", "場合の数・確率"], ["seq", "数列"], ["vector", "ベクトル"], ["coord", "図形と方程式"]] },
    ri: { minutes: 110, official: "令和8年度", src: "受験情報サイトの公開情報（令和8年度の記述）", who: "工学部", d: [["vector", "ベクトル（実際は関数の極限もふくむ）"], ["prob", "確率"], ["int", "微分・積分"], ["seq", "数列"]] },
    butsuri: { minutes: 110, official: "令和7年度", src: "受験情報サイトの公開情報（令和8年度の記述）", who: "工学部", d: [["phyMech", "力学（実際は摩擦と力のモーメント）"], ["phyEM", "電磁気（実際は電流がつくる磁場）"], ["phyWaveHeat", "波動・熱（実際は音とドップラー効果）"], ["phyWaveHeat", "熱・波動（実際は気体の状態変化）"]] },
    kagaku: { minutes: 110, official: "令和7年度", src: "受験情報サイトの公開情報（令和8年度の記述）", who: "工学部 建築・都市環境工学科、物質・生命化学科", d: [["chemTheory", "理論（実際は電気分解）"], ["chemTheory", "理論（実際はイオン結晶と溶解エンタルピー）"], ["chemOrg", "有機"], ["chemOrg", "有機・高分子（実際は生体高分子）"]] },
    seibutsu: { minutes: 60, timeNote: "試験時間は理科2科目で120分（大学の令和7年度一般選抜の学生募集要項で確かめた）なので、1科目分として60分にした。", src: "受験情報サイトの公開情報（令和8年度の記述）", who: "医学部医学科", d: [["bioGene", "遺伝と発生（実際は動物の形態形成）"], ["bioBodyEco", "体のはたらき・生態（実際は植物の環境応答）"], ["bioGene", "遺伝と発生（実際は被子植物の生殖と遺伝）"]] },
  },
  {
    slug: "yamanashi", univ: "山梨大学", order: 306,
    eigo: { minutes: 90, official: "令和8年度", src: "受験情報サイトの公開情報（2026年度の記述）", who: "教育学部・生命環境学部", d: [["R", "長文読解"], ["R", "長文読解"], ["E", "自由英作文（実際は約150語）"]] },
    bun: { minutes: 90, official: "令和8年度", who: "教育学部・生命環境学部", guess: true, d: [["prob", "場合の数・確率（実際は小問集合）"], ["calc", "微分・積分"], ["vector", "ベクトル"]] },
    ri: { minutes: 120, official: "令和8年度", src: "受験情報サイトの公開情報（2026年度の記述）", who: "工学部・生命環境学部 生命工学科", d: [["complex", "複素数平面（実際は数列や不等式もふくむ小問集合）"], ["vector", "ベクトル"], ["diff", "微分法（実際は線分の通過領域）"], ["int", "積分法（面積と曲線の長さ）"]] },
    butsuri: { minutes: 90, official: "令和8年度", who: "工学部・教育学部 科学教育コース（理科1科目）", guess: true, countGuess: true, d: [["phyMech", "力学"], ["phyEM", "電磁気"], ["phyWaveHeat", "波動・熱力学"]] },
    kagaku: { minutes: 90, official: "令和8年度", src: "受験情報サイトの公開情報（2026年度の記述）", who: "工学部・生命環境学部・教育学部（理科1科目）", omit: "電気分解・沈殿の定量・組成式の大問（3題）", omitN: 3, d: [["chemTheory", "理論（実際は結晶と気体）"], ["chemInorg", "無機"], ["chemOrg", "有機（実際は環状炭化水素）"], ["chemOrg", "有機・高分子（実際はアミノ酸とペプチド）"]] },
    seibutsu: { minutes: 90, official: "令和8年度", src: "受験情報サイトの公開情報（2026年度の記述）", who: "生命環境学部・教育学部（理科1科目）", d: [["bioCell", "細胞と代謝（実際は光合成）"], ["bioBodyEco", "体のはたらき・生態（実際は植物ホルモン）"], ["bioBodyEco", "体のはたらき・生態（実際は個体群）"]] },
  },
  {
    slug: "shinshu", univ: "信州大学", order: 307,
    eigo: { minutes: 90, official: "令和8年度", src: "受験情報サイトの公開情報（2026年度の記述）", who: "経法学部・医学部", d: [["R", "長文読解"], ["R", "長文読解"], ["R", "長文読解"], ["R", "長文読解"]] },
    ri: { minutes: 120, official: "令和8年度", src: "受験情報サイトの公開情報（2026年度の記述）", who: "工学部・繊維学部", omit: "常用対数と三角関数の大問（2題）", omitN: 2, d: [["vector", "ベクトルと空間図形"], ["diff", "微分法（実際は3次関数のグラフと不等式）"], ["prob", "組合せ・確率"], ["diff", "微分法の応用"], ["int", "微分・積分"]] },
    butsuri: { minutes: 90, official: "令和8年度", src: "受験情報サイトの公開情報（2026年度の記述）", who: "工学部・理学部・農学部・繊維学部（理科1科目）", d: [["phyMech", "力学（実際は剛体と摩擦）"], ["phyWaveHeat", "波動・熱（実際は光の干渉）"], ["phyEM", "電磁気（実際はコンデンサーの回路）"], ["phyWaveHeat", "熱・波動（実際はピストンと気体）"]] },
    kagaku: { minutes: 90, official: "令和8年度", src: "受験情報サイトの公開情報（2026年度の記述）", who: "工学部・理学部・農学部・繊維学部（理科1科目）", d: [["chemInorg", "無機（実際は金属と結晶構造）"], ["chemTheory", "理論（実際は電気分解と工業）"], ["chemOrg", "有機（実際はエステルと油脂）"], ["chemOrg", "有機・高分子（実際は合成高分子）"]] },
    seibutsu: { minutes: 90, official: "令和8年度", src: "受験情報サイトの公開情報（2026年度の記述）", who: "理学部・農学部・繊維学部（理科1科目）", d: [["bioGene", "遺伝と発生（実際は突然変異と進化）"], ["bioCell", "細胞と代謝（実際は酵素と膜タンパク質）"], ["bioCell", "細胞と代謝（実際は光合成）"], ["bioBodyEco", "体のはたらき・生態（実際は個体群）"]] },
  },
  {
    slug: "gifu", univ: "岐阜大学", order: 308,
    eigo: { minutes: 80, official: "令和8年度", src: "受験情報サイトの公開情報（令和7年度の記述）", who: "教育学部・社会システム経営学環など", omit: "語句の補充・語順の整序の大問", omitN: 3, d: [["R", "長文読解"], ["R", "長文読解"]] },
    bun: { minutes: 120, official: "令和8年度", who: "教育学部・地域科学部・応用生物科学部ほか（数学イ）", d: [["prob", "場合の数・確率"], ["vector", "空間ベクトル"], ["seq", "数列・漸化式"], ["calc", "放物線の接線と定積分"], ["coord", "指数・対数と式"]] },
    ri: { minutes: 120, official: "令和8年度", who: "医学部医学科・工学部ほか（数学ロ）", d: [["prob", "場合の数・確率"], ["vector", "空間ベクトル"], ["seq", "数列"], ["int", "三角関数と定積分"], ["diff", "曲線と微分法"]] },
    butsuri: { minutes: 120, official: "令和8年度", who: "工学部・教育学部（理科1科目）", guess: true, countGuess: true, d: [["phyMech", "力学"], ["phyMech", "力学"], ["phyEM", "電磁気"], ["phyWaveHeat", "波動・熱力学"]] },
    kagaku: { minutes: 120, official: "令和8年度", who: "工学部・教育学部など（理科1科目）", guess: true, d: [["chemTheory", "理論"], ["chemTheory", "理論"], ["chemInorg", "無機"], ["chemOrg", "有機"], ["chemOrg", "有機・高分子"]] },
    seibutsu: { minutes: 120, official: "令和8年度", who: "教育学部など（理科1科目）", guess: true, countGuess: true, d: [["bioCell", "細胞と代謝"], ["bioGene", "遺伝と発生"], ["bioBodyEco", "体のはたらきと生態"], ["bioBodyEco", "体のはたらきと生態"]] },
  },
  {
    slug: "shizuoka", univ: "静岡大学", order: 309,
    eigo: { minutes: 80, official: "令和8年度", who: "人文社会科学部・教育学部ほか（英語G1）", omit: "文法・語法の大問", d: [["R", "長文読解（物語文）"], ["R", "長文読解（現代社会の課題）"], ["K", "コミュニケーション表現（会話文）"], ["E", "英作文"]] },
    bun: { minutes: 80, official: "令和8年度", who: "教育学部・農学部ほか（数学M1）", d: [["prob", "確率"], ["calc", "対数・二次関数"], ["seq", "漸化式・数列"]] },
    ri: { minutes: 120, official: "令和8年度", who: "工学部・情報学部・理学部（数学M2）", d: [["prob", "確率"], ["int", "三角関数と定積分・面積"], ["vector", "ベクトルと平面図形"], ["limit", "関数・数列の極限"]] },
    butsuri: { minutes: 80, timeNote: "試験時間は受験情報サイトの記載（2026年度）で、大学の令和8年度の学生募集要項の時間割にも80分の枠がある（学科との対応は確かめきれていない）。", src: "受験情報サイトの公開情報（2026年度の記述）", who: "理学部・工学部・農学部（物理R1）", d: [["phyMech", "力学（実際は板の上の物体とばね）"], ["phyEM", "電磁気（実際はコイルとコンデンサーの回路）"], ["phyWaveHeat", "熱・波動（実際は気体分子の運動）"]] },
    kagaku: { minutes: 80, timeNote: "試験時間は受験情報サイトの記載（2026年度）で、大学の令和8年度の学生募集要項の時間割にも80分の枠がある（学科との対応は確かめきれていない）。", src: "受験情報サイトの公開情報（2026年度の記述）", who: "理学部・工学部・農学部（化学R2）", d: [["chemTheory", "理論（実際は気体と化学平衡）"], ["chemTheory", "理論（実際は溶解度と電気分解）"], ["chemInorg", "無機（実際はハロゲン）"], ["chemOrg", "有機・高分子"]] },
    seibutsu: { minutes: 80, timeNote: "試験時間は受験情報サイトの記載（2026年度）で、大学の令和8年度の学生募集要項の時間割にも80分の枠がある（学科との対応は確かめきれていない）。", src: "受験情報サイトの公開情報（2026年度の記述）", who: "理学部・農学部（生物R3）", d: [["bioBodyEco", "体のはたらき・生態（実際は恒常性）"], ["bioBodyEco", "体のはたらき・生態（実際は生態系）"], ["bioGene", "遺伝と発生（実際は遺伝子の技術）"], ["bioGene", "遺伝と発生（実際は集団遺伝と進化）"]] },
  },
  {
    slug: "mie", univ: "三重大学", order: 310,
    eigo: { minutes: 80, official: "令和8年度", who: "人文学部・教育学部・医学部", d: [["R", "長文読解（言い換え・内容真偽）"], ["R", "長文読解（和訳・内容説明）"], ["R", "長文読解（英語による論述）"]] },
    bun: { minutes: 120, official: "令和8年度", who: "人文学部法律経済学科・医学部看護学科（数学④）", d: [["vector", "ベクトル・図形と方程式"], ["prob", "確率と数列"], ["calc", "数学Ⅱの微分・積分"]] },
    ri: { minutes: 120, official: "令和8年度", who: "医学部医学科・工学部", d: [["vector", "ベクトル・小問"], ["prob", "確率と対数"], ["int", "数学Ⅲの微分・積分"]] },
    butsuri: { minutes: 90, official: "令和8年度", who: "工学部・生物資源学部（理科1科目）", guess: true, countGuess: true, d: [["phyMech", "力学"], ["phyWaveHeat", "波動・熱力学"], ["phyEM", "電磁気"]] },
    kagaku: { minutes: 90, official: "令和8年度", who: "工学部・生物資源学部（理科1科目）", guess: true, countGuess: true, d: [["chemTheory", "理論"], ["chemInorg", "無機"], ["chemOrg", "有機"], ["chemOrg", "有機・高分子"]] },
    seibutsu: { minutes: 90, official: "令和8年度", who: "生物資源学部（理科1科目）", guess: true, countGuess: true, d: [["bioCell", "細胞と代謝"], ["bioGene", "遺伝と発生"], ["bioBodyEco", "体のはたらきと生態"]] },
  },
  {
    slug: "shiga", univ: "滋賀大学", order: 310,
    eigo: { minutes: 90, official: "令和8年度", who: "経済学部・データサイエンス学部", guess: true, d: [["R", "長文読解（和訳・内容説明）"], ["E", "自由英作文"]] },
    bun: { minutes: 90, official: "令和8年度", who: "経済学部ほか（6題から4題を解答）", d: [["seq", "数列と数学的帰納法"], ["coord", "式と証明・対数"], ["prob", "場合の数・統計"], ["calc", "3次関数の極値と面積"]] },
    ri: { minutes: 70, realMinutes: 90, official: "令和8年度", src: "受験情報サイトの公開情報（2026年度の記述）", who: "データサイエンス学部（6題から4題を解答）", omit: "必要条件・十分条件の大問", d: [["vector", "空間ベクトル（実際は四面体）"], ["prob", "確率（実際はゲームの勝敗と期待値）"], ["int", "数学Ⅲの微分・積分（実際は極値と面積・体積）"]] },
  },
  {
    slug: "narajo", univ: "奈良女子大学", order: 311,
    eigo: { minutes: 100, official: "令和8年度", who: "全学部共通", d: [["R", "英文和訳をふくむ読解"], ["T", "和文英訳"], ["R", "長文読解と日本語による内容説明"]] },
    bun: { minutes: 75, official: "令和8年度", who: "生活環境学部（数学Ⅲをふくまない）", guess: true, countGuess: true, d: [["vector", "ベクトル"], ["calc", "数学Ⅱの微分・積分"], ["seq", "数列"]] },
    ri: { minutes: 90, official: "令和8年度", who: "理学部・工学部", d: [["vector", "空間図形とベクトル"], ["int", "接線と面積（微分・積分）"], ["diff", "指数関数・対数関数"]] },
    butsuri: { minutes: 50, realMinutes: 75, official: "令和8年度", src: "受験情報サイトの公開情報（令和8年度の記述）", who: "工学部・生活環境学部（理科1科目）", omit: "原子・原子核の大問", d: [["phyMech", "力学（実際は重力とばね）"], ["phyEM", "電磁気（実際はコンデンサーとダイオードの回路）"]] },
    kagaku: { minutes: 75, official: "令和8年度", src: "受験情報サイトの公開情報（令和8年度の記述）", who: "工学部・生活環境学部（理科1科目）", d: [["chemTheory", "理論（実際は酸化還元とヨウ素滴定）"], ["chemTheory", "理論（実際は塩の加水分解と平衡）"], ["chemOrg", "有機（実際は構造決定）"]] },
    seibutsu: { minutes: 75, official: "令和8年度", src: "受験情報サイトの公開情報（令和8年度の記述）", who: "工学部・生活環境学部（理科1科目）", d: [["bioGene", "遺伝と発生（実際は形質転換の実験）"], ["bioBodyEco", "体のはたらき・生態（実際は視覚）"], ["bioBodyEco", "体のはたらき・生態（実際は植生の遷移）"]] },
  },
  {
    slug: "wakayama", univ: "和歌山大学", order: 312,
    eigo: { minutes: 90, official: "令和9年度", who: "教育学部・経済学部・システム工学部・観光学部ほか", guess: true, countGuess: true, d: [["R", "長文読解（日本語による内容説明）"], ["R", "長文読解"], ["E", "英語で意見を書く"]] },
    bun: { minutes: 90, official: "令和9年度", who: "教育学部・観光学部", d: [["seq", "数列"], ["vector", "ベクトル"], ["prob", "確率"], ["calc", "数学Ⅱの微分・積分"]] },
    ri: { minutes: 90, official: "令和9年度", who: "システム工学部", d: [["seq", "数列"], ["vector", "ベクトル"], ["prob", "確率"], ["int", "数学Ⅲの微分・積分"], ["complex", "複素数平面"]] },
  },
  {
    slug: "tottori", univ: "鳥取大学", order: 313,
    eigo: { minutes: 90, official: "令和8年度", who: "地域学部・農学部ほか", d: [["R", "長文読解"], ["R", "長文読解"], ["T", "和文英訳"], ["E", "自由英作文"]] },
    bun: { minutes: 120, official: "令和8年度", who: "地域学部・農学部生命環境農学科ほか", d: [["coord", "三角比と図形"], ["seq", "数列と整数"], ["prob", "条件付き確率"], ["vector", "ベクトル"]] },
    ri: { minutes: 120, official: "令和8年度", who: "工学部・農学部共同獣医学科ほか", d: [["vector", "円と接線・図形"], ["prob", "条件付き確率"], ["seq", "ベクトルと数列"], ["complex", "複素数"]] },
    butsuri: { minutes: 90, official: "令和8年度", src: "受験情報サイトの公開情報（2026年度の記述）", who: "工学部・農学部など", d: [["phyMech", "力学"], ["phyWaveHeat", "熱力学"], ["phyWaveHeat", "波動（実際は光）"], ["phyEM", "電磁気"]] },
    kagaku: { minutes: 90, official: "令和8年度", src: "受験情報サイトの公開情報（2026年度の記述）", who: "工学部化学バイオ系学科・農学部など", d: [["chemTheory", "理論（実際は水と水溶液）"], ["chemTheory", "理論（実際は電池と電気分解）"], ["chemInorg", "無機"], ["chemOrg", "有機（実際は芳香族と高分子）"], ["chemOrg", "有機・高分子（実際はアミノ酸とタンパク質）"]] },
    seibutsu: { minutes: 90, official: "令和8年度", src: "受験情報サイトの公開情報（2026年度の記述）", who: "工学部化学バイオ系学科・農学部など", d: [["bioGene", "遺伝と発生（実際は遺伝子の発現調節と分化）"], ["bioBodyEco", "体のはたらき・生態（実際は免疫）"], ["bioBodyEco", "体のはたらき・生態（実際は水分量の調節）"], ["bioBodyEco", "体のはたらき・生態（実際は植生と植物ホルモン）"], ["bioBodyEco", "体のはたらき・生態（実際は植物の環境応答）"]] },
  },
  {
    slug: "shimane", univ: "島根大学", order: 314,
    eigo: { minutes: 90, official: "令和8年度", who: "法文学部・人間科学部・総合理工学部ほか", d: [["R", "長文読解"], ["R", "長文読解（下線部の解釈・和訳）"], ["E", "図表を読んで英語で書く"]] },
    bun: { minutes: 90, official: "令和8年度", src: "受験情報サイトの公開情報（2026年度の記述）", who: "人間科学部・生物資源科学部", d: [["prob", "場合の数・確率（実際は順列）"], ["vector", "空間ベクトル"], ["seq", "数列（実際は等比数列と階差数列）"]] },
    ri: { minutes: 90, official: "令和8年度", src: "受験情報サイトの公開情報（2026年度の記述）", who: "総合理工学部・材料エネルギー学部", d: [["prob", "場合の数・確率（実際は順列）"], ["vector", "空間座標とベクトル"], ["int", "微分・積分（実際は三角関数の極限をふくむ）"]] },
    butsuri: { minutes: 90, official: "令和8年度", src: "受験情報サイトの公開情報（2026年度の記述）", who: "総合理工学部・材料エネルギー学部・生物資源科学部（理科1科目）", d: [["phyEM", "電磁気（実際は電場と荷電粒子）"], ["phyWaveHeat", "熱（実際は気体と熱力学）"], ["phyMech", "力学"], ["phyWaveHeat", "波動（実際はプリズムと光の屈折）"]] },
    kagaku: { minutes: 90, official: "令和8年度", src: "受験情報サイトの公開情報（2026年度の記述）", who: "総合理工学部・材料エネルギー学部・生物資源科学部（理科1科目）", d: [["chemTheory", "理論（実際は反応速度）"], ["chemInorg", "無機（実際は銀・銅と結晶）"], ["chemInorg", "無機（実際は硫酸）"], ["chemOrg", "有機（実際はアルコールとエーテル）"], ["chemOrg", "有機・高分子（実際はペプチド）"]] },
    seibutsu: { minutes: 90, official: "令和8年度", src: "受験情報サイトの公開情報（2026年度の記述）", who: "総合理工学部・生物資源科学部（理科1科目）", d: [["bioGene", "遺伝と発生（実際は転写・翻訳とPCR）"], ["bioCell", "細胞と代謝（実際は細胞小器官と生体膜）"], ["bioBodyEco", "体のはたらき・生態（実際は生態系の保全）"], ["bioGene", "遺伝と発生（実際は適応と進化）"]] },
  },
  {
    slug: "okayama", univ: "岡山大学", order: 315,
    eigo: { minutes: 120, timeNote: "大学の2027年度の募集要項の時間割には120分の枠があり、それに合わせている（教科と枠の対応は確かめきれていない）。", who: "全学部共通", d: [["R", "長文読解"], ["R", "長文読解（日本語による内容説明）"], ["E", "グラフ・データを英語で説明する"], ["E", "意見を書く英作文"]] },
    bun: { minutes: 120, timeNote: "大学の2027年度の募集要項の時間割には120分の枠があり、それに合わせている（教科と枠の対応は確かめきれていない）。", src: "受験情報サイトの公開情報（2026年度の記述）", who: "経済学部・教育学部（数学5）", d: [["vector", "ベクトル"], ["prob", "確率"], ["seq", "数列"], ["coord", "図形と関数"]] },
    ri: { minutes: 120, timeNote: "大学の2027年度の募集要項の時間割には120分の枠があり、それに合わせている（教科と枠の対応は確かめきれていない）。", src: "受験情報サイトの公開情報（2026年度の記述）", who: "医学部医学科・歯学部・工学部・農学部など（数学6）", d: [["vector", "ベクトル"], ["prob", "確率"], ["complex", "複素数平面"], ["diff", "微分法（実際は指数関数と曲線の共有点）"]] },
    butsuri: { minutes: 60, timeNote: "大学の2027年度の募集要項の時間割には、理科1科目の分とみられる60分の枠があり、それに合わせている（教科と枠の対応は確かめきれていない）。2科目を受ける学部が多い。", src: "受験情報サイトの公開情報（2026年度の記述）", who: "医学部・歯学部・工学部・農学部など", d: [["phyMech", "力学（実際は天体の運動）"], ["phyEM", "電磁気（実際はコンデンサーとコイルの回路）"], ["phyWaveHeat", "熱（実際は気体分子の運動）"], ["phyWaveHeat", "波動（実際はドップラー効果）"]] },
    kagaku: { minutes: 60, timeNote: "大学の2027年度の募集要項の時間割には、理科1科目の分とみられる60分の枠があり、それに合わせている（教科と枠の対応は確かめきれていない）。2科目を受ける学部が多い。", src: "受験情報サイトの公開情報（2026年度の記述）", who: "医学部・歯学部・工学部・農学部など", d: [["chemTheory", "理論（実際は反応エンタルピーと反応速度）"], ["chemInorg", "無機（実際は酸化還元・金属・電気化学）"], ["chemOrg", "有機（実際は芳香族と異性体）"], ["chemOrg", "有機・高分子（実際は糖類・イオン交換樹脂）"]] },
    seibutsu: { minutes: 60, timeNote: "大学の2027年度の募集要項の時間割には、理科1科目の分とみられる60分の枠があり、それに合わせている（教科と枠の対応は確かめきれていない）。2科目を受ける学部が多い。", src: "受験情報サイトの公開情報（2026年度の記述）", who: "医学部・歯学部・工学部・農学部など", d: [["bioCell", "細胞と代謝（実際はタンパク質と酵素）"], ["bioGene", "遺伝と発生（実際は遺伝情報）"], ["bioBodyEco", "体のはたらき・生態（実際は神経と膜電位）"], ["bioBodyEco", "体のはたらき・生態（実際は物質循環）"]] },
  },
  {
    slug: "yamaguchi", univ: "山口大学", order: 316,
    eigo: { minutes: 120, official: "令和8年度", src: "受験情報サイトの公開情報（2026年度の記述）", who: "人文学部・教育学部・経済学部・医学部・国際総合科学部ほか", d: [["R", "長文読解（解説文）"], ["R", "長文読解（エッセイ・日本語による説明）"], ["K", "会話文（実際は記事やメールもふくむ英語表現）"]] },
    bun: { minutes: 120, official: "令和8年度", src: "受験情報サイトの公開情報（2026年度の記述）", who: "経済学部・農学部・共同獣医学部・国際総合科学部ほか（数(文)）", d: [["vector", "ベクトル（実際は小問で関数の最大・最小もふくむ）"], ["coord", "図形と方程式（実際は円と直線）"], ["seq", "数列"], ["coord", "図形と計量（実際は外接円と内接円）"]] },
    ri: { minutes: 150, official: "令和8年度", src: "受験情報サイトの公開情報（2026年度の記述）", who: "工学部・理学部・教育学部の一部（数(α)）", d: [["seq", "数列（実際は小問で三角関数もふくむ）"], ["int", "数学Ⅲの微分・積分（実際は対数をふくむ関数）"], ["int", "面積（実際は不等式の領域と最大・最小）"], ["vector", "空間ベクトル（実際は平行六面体）"]] },
    butsuri: { minutes: 90, official: "令和8年度", src: "受験情報サイトの公開情報（2026年度の記述）", who: "工学部・理学部・農学部・共同獣医学部など（理科1科目）", d: [["phyMech", "力学（実際は放物運動と衝突）"], ["phyEM", "電磁気（実際はホール効果と電磁誘導）"], ["phyWaveHeat", "波動（実際は薄膜の干渉）"], ["phyWaveHeat", "熱（実際は気体分子の運動）"]] },
    kagaku: { minutes: 90, official: "令和8年度", src: "受験情報サイトの公開情報（2026年度の記述）", who: "工学部・理学部・農学部・共同獣医学部など（理科1科目）", d: [["chemTheory", "理論（実際は凝固点降下と浸透圧）"], ["chemTheory", "理論（実際は酢酸と化学量論）"], ["chemInorg", "無機（実際は溶解度積をふくむ）"], ["chemOrg", "有機（実際は構造決定）"], ["chemOrg", "有機・高分子（実際はアミノ酸とタンパク質）"]] },
    seibutsu: { minutes: 90, official: "令和8年度", src: "受験情報サイトの公開情報（2025年度の記述）", who: "理学部・農学部・共同獣医学部など（理科1科目）", d: [["bioGene", "遺伝と発生（実際は分類と進化）"], ["bioCell", "細胞と代謝（実際は光合成）"], ["bioGene", "遺伝と発生（実際は胚発生）"], ["bioBodyEco", "体のはたらき・生態（実際は免疫）"], ["bioBodyEco", "体のはたらき・生態（実際は生態系）"]] },
  },
  {
    slug: "tokushima", univ: "徳島大学", order: 317,
    eigo: { minutes: 70, timeNote: "試験時間は受験情報サイトの記載（2026年度）で、大学の令和8年度の学生募集要項の時間割にも70分の枠がある（学部との対応は確かめきれていない）。", who: "全学部共通", d: [["R", "長文読解（科学の記事）"], ["R", "スピーチ原稿の読解と英問英答"], ["E", "英作文（80〜100語）"]] },
    bun: { minutes: 100, who: "生物資源産業学部・理工学部夜間主", d: [["calc", "関数"], ["coord", "図形"], ["seq", "数列"], ["prob", "場合の数・確率"]] },
    ri: { minutes: 120, timeNote: "大学の令和8年度の学生募集要項の時間割には120分の枠があり、それに合わせている（学部・教科との対応は確かめきれていない）。", src: "受験情報サイトの公開情報（2026年度の記述）", who: "理工学部・医学部保健学科の一部（数学201）", d: [["vector", "図形（実際は円と直線の方程式）"], ["seq", "数列"], ["vector", "三角形とベクトル"], ["int", "数学Ⅲの微分・積分（実際は接線と面積）"]] },
    butsuri: { minutes: 90, timeNote: "試験時間は受験情報サイトの記載（2026年度）で、大学の令和8年度の学生募集要項の時間割にも90分の枠がある（学部・教科との対応は確かめきれていない）。", src: "受験情報サイトの公開情報（2026年度の記述）", who: "歯学部歯学科・理工学部など（物理301）", d: [["phyMech", "力学（実際は斜面のばねと摩擦）"], ["phyEM", "電磁気（実際はコンデンサーと誘電体）"], ["phyWaveHeat", "熱（実際は理想気体）"]] },
    kagaku: { minutes: 90, timeNote: "試験時間は受験情報サイトの記載（2026年度）で、大学の令和8年度の学生募集要項の時間割にも90分の枠がある（学部・教科との対応は確かめきれていない）。", src: "受験情報サイトの公開情報（2026年度の記述）", who: "歯学部歯学科・生物資源産業学部（化学402）", d: [["chemInorg", "無機（実際は結合・結晶と錯イオン）"], ["chemTheory", "理論（実際は中和滴定）"], ["chemTheory", "理論（実際は気体と化学平衡）"], ["chemOrg", "有機（実際はアルケンの構造決定）"]] },
    seibutsu: { minutes: 90, timeNote: "試験時間は受験情報サイトの記載（2026年度）で、大学の令和8年度の学生募集要項の時間割にも90分の枠がある（学部・教科との対応は確かめきれていない）。", src: "受験情報サイトの公開情報（2026年度の記述）", who: "歯学部歯学科・理工学部自然科学コース（生物501）", d: [["bioBodyEco", "体のはたらき・生態（実際は免疫とPCR）"], ["bioGene", "遺伝と発生（実際は連鎖と組換え）"], ["bioBodyEco", "体のはたらき・生態（実際は赤血球と血液凝固）"], ["bioCell", "細胞と代謝（実際は呼吸・光合成・発酵）"]] },
  },
  {
    slug: "kagawa", univ: "香川大学", order: 318,
    eigo: { minutes: 90, official: "令和8年度", who: "全学部共通", d: [["R", "長文読解（英問英答）"], ["R", "長文読解（和訳・内容説明）"], ["E", "自由英作文（100〜120語）"]] },
    bun: { minutes: 90, timeNote: "大学の令和8年度一般選抜の学生募集要項の時間割では、医学科の理科（2科目で3時間）のほかの枠はどれも90分だった。", src: "受験情報サイトの公開情報（2026年度の記述）", who: "法学部・創造工学部Bタイプ", d: [["vector", "平面図形とベクトル"], ["coord", "図形と方程式（実際は2円の位置関係）"], ["seq", "数列（漸化式）"], ["calc", "微分・積分（接線と面積）"]] },
    ri: { minutes: 90, timeNote: "大学の令和8年度一般選抜の学生募集要項の時間割では、医学科の理科（2科目で3時間）のほかの枠はどれも90分だった。", src: "受験情報サイトの公開情報（2026年度の記述）", who: "創造工学部Aタイプ", d: [["vector", "平面図形とベクトル"], ["vector", "図形（実際は2円の位置関係）"], ["seq", "数列（漸化式）"], ["int", "微分・積分（実際は接線・面積・回転体の体積）"]] },
    butsuri: { minutes: 90, timeNote: "大学の令和8年度一般選抜の学生募集要項の時間割では、医学科の理科（2科目で3時間）のほかの枠はどれも90分だった。", src: "受験情報サイトの公開情報（2026年度の記述）", who: "創造工学部・農学部・教育学部（理科1科目）", d: [["phyMech", "力学"], ["phyEM", "電磁気（実際は直流回路）"], ["phyWaveHeat", "波動・熱力学（実際は定常波）"], ["phyWaveHeat", "波動・熱力学（実際は選択問題）"]] },
    kagaku: { minutes: 90, timeNote: "大学の令和8年度一般選抜の学生募集要項の時間割では、医学科の理科（2科目で3時間）のほかの枠はどれも90分だった。", who: "創造工学部・農学部・教育学部（理科1科目）", guess: true, countGuess: true, d: [["chemTheory", "理論"], ["chemTheory", "理論"], ["chemInorg", "無機"], ["chemOrg", "有機"]] },
    seibutsu: { minutes: 90, timeNote: "大学の令和8年度一般選抜の学生募集要項の時間割では、医学科の理科（2科目で3時間）のほかの枠はどれも90分だった。", src: "受験情報サイトの公開情報（2026年度の記述）", who: "農学部・教育学部（理科1科目）", guess: true, d: [["bioCell", "細胞と代謝"], ["bioGene", "遺伝と発生"], ["bioBodyEco", "体のはたらきと生態"], ["bioBodyEco", "体のはたらきと生態（実際は選択問題）"]] },
  },
  {
    slug: "ehime", univ: "愛媛大学", order: 318,
    eigo: { minutes: 100, official: "令和8年度", who: "法文学部・教育学部・工学部文理型", guess: true, countGuess: true, d: [["R", "長文読解"], ["R", "長文読解"], ["E", "英作文"]] },
    ri: { minutes: 120, official: "令和8年度", who: "理学部・医学部医学科・工学部（理型）", guess: true, d: [["seq", "数列"], ["prob", "確率"], ["vector", "ベクトル"], ["diff", "微分法"], ["int", "積分法・平面上の曲線"], ["complex", "複素数平面"]] },
    butsuri: { minutes: 100, official: "令和8年度", who: "理学部・工学部理型・農学部・教育学部（理科1科目）", guess: true, countGuess: true, d: [["phyMech", "力学"], ["phyEM", "電磁気"], ["phyWaveHeat", "波動・熱力学"]] },
    kagaku: { minutes: 100, official: "令和8年度", who: "理学部・工学部理型・農学部・教育学部（理科1科目）", guess: true, countGuess: true, d: [["chemTheory", "理論"], ["chemTheory", "理論"], ["chemInorg", "無機"], ["chemOrg", "有機・高分子"]] },
    seibutsu: { minutes: 100, official: "令和8年度", src: "受験情報サイトの公開情報（2026年度の記述）", who: "理学部・工学部理型・農学部・教育学部（理科1科目）", d: [["bioCell", "細胞と代謝（実際は分子・細胞）"], ["bioBodyEco", "体のはたらき・生態（実際は生理）"], ["bioGene", "遺伝と発生（実際は遺伝）"], ["bioGene", "遺伝と発生（実際は進化）"], ["bioBodyEco", "体のはたらき・生態（実際は生態）"]] },
  },
  {
    slug: "kochi", univ: "高知大学", order: 319,
    eigo: { minutes: 100, timeNote: "試験時間は受験情報サイトの記載（2026年度）で、大学の令和9年度の募集要項の時間割にも100分の枠がある（学部との対応は確かめきれていない）。", who: "人文社会科学部 国際社会コース", omit: "整序英作文の大問", d: [["R", "長文読解"], ["K", "会話文"], ["E", "自由英作文（100語以内）"]] },
    bun: { minutes: 120, official: "令和9年度", who: "教育学部", d: [["coord", "図形と方程式"], ["calc", "三次関数と接線"], ["vector", "三角関数と図形"], ["prob", "確率"]] },
    ri: { minutes: 120, official: "令和9年度", src: "受験情報サイトの公開情報（2026年度の記述）", who: "医学部医学科・理工学部", d: [["vector", "図形（実際は図形と方程式）"], ["seq", "数列（実際は微分・指数対数との融合）"], ["diff", "数学Ⅲの微分法"], ["limit", "極限（実際は図形と計量との融合）"]] },
    butsuri: { minutes: 90, timeNote: "大学の令和9年度の募集要項の時間割には、理科に90分と120分の枠があり、1科目分とみて90分にしている（学部との対応は確かめきれていない）。", src: "受験情報サイトの公開情報（2026年度の記述）", who: "理工学部・農林海洋科学部・医学部医学科", d: [["phyMech", "力学（実際はばねと浮力）"], ["phyWaveHeat", "波動（実際は光の干渉）"], ["phyEM", "電磁気（実際は回路と荷電粒子）"]] },
    kagaku: { minutes: 90, timeNote: "大学の令和9年度の募集要項の時間割には、理科に90分と120分の枠があり、1科目分とみて90分にしている（学部との対応は確かめきれていない）。", src: "受験情報サイトの公開情報（2026年度の記述）", who: "理工学部・農林海洋科学部・医学部医学科", d: [["chemTheory", "理論（実際は周期性と分子の極性）"], ["chemTheory", "理論（実際は酸化還元と酸・塩基）"], ["chemTheory", "理論（実際は熱化学）"], ["chemInorg", "無機（実際は鉄）"], ["chemOrg", "有機（実際はエステルの加水分解）"], ["chemOrg", "有機・高分子（実際は合成高分子）"]] },
    seibutsu: { minutes: 90, timeNote: "大学の令和9年度の募集要項の時間割には、理科に90分と120分の枠があり、1科目分とみて90分にしている（学部との対応は確かめきれていない）。", src: "受験情報サイトの公開情報（2026年度の記述）", who: "理工学部・農林海洋科学部・医学部医学科", d: [["bioCell", "細胞と代謝（実際は生体膜と輸送）"], ["bioGene", "遺伝と発生（実際は動物の発生）"], ["bioGene", "遺伝と発生（実際は植物の系統）"], ["bioBodyEco", "体のはたらき・生態（実際は筋収縮）"]] },
  },
  {
    slug: "saga", univ: "佐賀大学", order: 320,
    eigo: { minutes: 100, official: "令和7年度", src: "受験情報サイトの公開情報（2024年度の記述）", who: "教育学部・経済学部・農学部・医学部医学科", d: [["R", "長文読解（語句の意味の説明）"], ["K", "会話文"], ["R", "長文読解"], ["E", "図表をもとに英語で書く"]] },
    bun: { minutes: 120, official: "令和7年度", src: "受験情報サイトの公開情報（2025年度の記述）", who: "農学部（数学Ⅲをふくまない）", d: [["prob", "確率"], ["vector", "空間ベクトル"], ["coord", "図形と関数（実際は三角関数の最大・最小）"], ["calc", "3次関数の微分・積分"]] },
    ri: { minutes: 120, official: "令和7年度", who: "理工学部", d: [["prob", "確率"], ["vector", "空間ベクトル"], ["int", "対数関数と積分"], ["complex", "複素数平面"]] },
    butsuri: { minutes: 70, realMinutes: 90, official: "令和7年度", src: "受験情報サイトの公開情報（2025年度の記述）", who: "理工学部（理科1科目）", omit: "原子の大問", d: [["phyMech", "力学（実際は台の運動と単振動）"], ["phyWaveHeat", "熱（実際は熱サイクル）"], ["phyEM", "電磁気（実際は荷電粒子の円運動）"]] },
    kagaku: { minutes: 90, official: "令和7年度", src: "受験情報サイトの公開情報（2025年度の記述）", who: "理工学部（理科1科目）", d: [["chemTheory", "理論（実際は溶解度と沸点上昇）"], ["chemInorg", "無機（実際はハロゲン）"], ["chemTheory", "理論（実際は電気分解）"], ["chemOrg", "有機・高分子（実際はデンプンなど）"]] },
  },
  {
    slug: "nagasaki", univ: "長崎大学", order: 321,
    eigo: { minutes: 100, official: "令和9年度", who: "多文化社会学部・経済学部・医学部ほか", d: [["R", "長文読解"], ["R", "長文読解（英問英答）"], ["R", "長文読解（空所補充）"], ["E", "自由英作文"]] },
    bun: { minutes: 80, timeNote: "大学の令和9年度の募集要項の時間割には、数学に80分・110分・130分の枠があり、その中の80分に合わせている（学部との対応は確かめきれていない）。", who: "経済学部・水産学部・環境科学部など", guess: true, countGuess: true, d: [["seq", "数列"], ["coord", "図形と三角比"], ["calc", "3次関数の微分・積分"]] },
    ri: { minutes: 110, timeNote: "大学の令和9年度の募集要項の時間割には、数学に80分・110分・130分の枠があり、その中の110分に合わせている（学部との対応は確かめきれていない）。", who: "工学部・薬学部・歯学部など", guess: true, countGuess: true, d: [["seq", "数列"], ["int", "微分・積分"], ["vector", "空間ベクトル"], ["complex", "複素数平面"]] },
    butsuri: { minutes: 80, official: "令和8年度", who: "理科1科目の学部", guess: true, countGuess: true, d: [["phyMech", "力学"], ["phyEM", "電磁気"], ["phyWaveHeat", "波動・熱力学"]] },
    kagaku: { minutes: 80, official: "令和8年度", who: "理科1科目の学部", guess: true, countGuess: true, d: [["chemTheory", "理論"], ["chemTheory", "理論"], ["chemInorg", "無機"], ["chemOrg", "有機"], ["chemOrg", "有機・高分子"]] },
    seibutsu: { minutes: 80, official: "令和8年度", who: "理科1科目の学部", guess: true, countGuess: true, d: [["bioCell", "細胞と代謝"], ["bioGene", "遺伝と発生"], ["bioBodyEco", "体のはたらきと生態"], ["bioBodyEco", "体のはたらきと生態"]] },
  },
  {
    slug: "kumamoto", univ: "熊本大学", order: 322,
    eigo: { minutes: 120, official: "令和9年度", who: "全学部共通", omit: "語彙・文法の大問", d: [["R", "長文読解と日本語での内容説明"], ["R", "英語の設問に英語で答える読解"], ["E", "自由英作文"]] },
    bun: { minutes: 120, official: "令和9年度", who: "教育学部ほか（数学①）", d: [["prob", "確率と期待値"], ["seq", "数学的帰納法と漸化式"], ["vector", "空間図形"], ["calc", "積分と面積"]] },
    ri: { minutes: 120, official: "令和9年度", who: "理学部・工学部・薬学部ほか（数学②）", d: [["seq", "数列"], ["vector", "空間図形と軌跡"], ["int", "極限・積分"], ["prob", "確率と極限"]] },
    butsuri: { minutes: 60, official: "令和9年度", src: "受験情報サイトの公開情報（2026年度の記述）", who: "医学部保健学科放射線技術科学専攻は1科目60分。理学部・工学部・薬学部・医学部医学科は2科目120分", d: [["phyMech", "力学（実際はつり合いと単振動）"], ["phyEM", "電磁気（実際は電場と荷電粒子）"], ["phyWaveHeat", "熱（実際は気体の状態変化）"]] },
    kagaku: { minutes: 60, official: "令和9年度", src: "受験情報サイトの公開情報（2026年度の記述）", who: "医学部保健学科放射線技術科学専攻は1科目60分。理学部・工学部・薬学部・医学部医学科は2科目120分", d: [["chemInorg", "無機（実際はケイ素）"], ["chemInorg", "無機（実際は鉄とアルミニウム）"], ["chemOrg", "有機・高分子（実際は構造異性体と高分子）"]] },
    seibutsu: { minutes: 60, official: "令和9年度", src: "受験情報サイトの公開情報（2026年度の記述）", who: "医学部保健学科放射線技術科学専攻は1科目60分。理学部・工学部・薬学部・医学部医学科は2科目120分", d: [["bioGene", "遺伝と発生（実際は遺伝子の発現）"], ["bioBodyEco", "体のはたらき・生態（実際は植物ホルモンと気孔）"], ["bioGene", "遺伝と発生（実際はDNAの実験と集団遺伝）"], ["bioGene", "遺伝と発生（実際は進化と分子系統）"]] },
  },
  {
    slug: "oita", univ: "大分大学", order: 323,
    eigo: { minutes: 80, official: "令和8年度", who: "医学部", d: [["R", "長文読解（言語と文化）"], ["R", "長文読解（医療）"], ["E", "英文を書く問題"]] },
    bun: { minutes: 80, official: "令和8年度", who: "経済学部", d: [["vector", "ベクトル"], ["seq", "自然数の個数と数列の和"], ["prob", "確率"]] },
    ri: { minutes: 100, official: "令和8年度", who: "理工学部", d: [["vector", "ベクトル"], ["seq", "自然数の個数と数列の和"], ["prob", "確率"], ["int", "接線・面積・回転体の体積"]] },
    butsuri: { minutes: 90, official: "令和8年度", src: "受験情報サイトの公開情報（2026年度の記述）", who: "医学部先進医療科学科（理科1科目）。医学科は2科目120分", d: [["phyMech", "力学（実際は摩擦のある運動）"], ["phyEM", "電磁気（実際は直流回路）"], ["phyWaveHeat", "波動"], ["phyWaveHeat", "熱（実際は気体分子の運動）"]] },
    kagaku: { minutes: 90, official: "令和8年度", who: "医学部先進医療科学科（理科1科目）。医学科は2科目120分", guess: true, countGuess: true, d: [["chemTheory", "理論"], ["chemTheory", "理論"], ["chemOrg", "有機"], ["chemOrg", "有機・高分子"]] },
    seibutsu: { minutes: 90, official: "令和8年度", src: "受験情報サイトの公開情報（2026年度の記述）", who: "医学部先進医療科学科（理科1科目）。医学科は2科目120分", d: [["bioCell", "細胞と代謝（実際は生体膜と活動電位）"], ["bioCell", "細胞と代謝（実際は解糖系と発酵）"], ["bioBodyEco", "体のはたらき・生態（実際はカルシウムのはたらき）"], ["bioBodyEco", "体のはたらき・生態（実際は個体群と種間競争）"]] },
  },
  {
    slug: "miyazaki", univ: "宮崎大学", order: 324,
    eigo: { minutes: 60, official: "令和9年度", who: "工学部", d: [["R", "研究の概要の読解"], ["K", "会話文"], ["R", "長文読解（出来事の順序）"], ["R", "記事の読解（日本語・英語での説明）"]] },
    bun: { minutes: 90, official: "令和9年度", src: "受験情報サイトの公開情報（2026年度の記述）", who: "農学部", d: [["coord", "図形と式（実際は数式の計算と論証）"], ["prob", "場合の数・確率"], ["calc", "曲線と微分・積分"]] },
    ri: { minutes: 120, official: "令和9年度", who: "工学部", d: [["limit", "極限・微分・積分の基礎"], ["diff", "曲線の極値・接線・面積"], ["prob", "確率"], ["vector", "空間ベクトル"], ["seq", "数列と数学的帰納法"]] },
    butsuri: { minutes: 90, official: "令和9年度", src: "受験情報サイトの公開情報（2026年度の記述）", who: "工学部・農学部", d: [["phyMech", "力学（実際は斜面・円弧の運動と投射）"], ["phyEM", "電磁気（実際は抵抗の回路とコンデンサー）"], ["phyWaveHeat", "波動（実際はドップラー効果）"]] },
    kagaku: { minutes: 90, official: "令和9年度", src: "受験情報サイトの公開情報（2026年度の記述）", who: "工学部・農学部", d: [["chemTheory", "理論（実際は気体の溶解）"], ["chemInorg", "無機（実際はアルミニウム）"], ["chemOrg", "有機（実際は構造決定）"], ["chemOrg", "有機・高分子（実際はアミノ酸とタンパク質）"]] },
    seibutsu: { minutes: 90, official: "令和9年度", who: "農学部", guess: true, countGuess: true, d: [["bioCell", "細胞と代謝"], ["bioGene", "遺伝と発生"], ["bioGene", "遺伝と発生"], ["bioBodyEco", "体のはたらきと生態"]] },
  },
  {
    slug: "kagoshima", univ: "鹿児島大学", order: 325,
    eigo: { minutes: 90, official: "令和9年度", who: "医学部・歯学部・教育学部ほか", omit: "文法・語法の大問", d: [["R", "長文読解"], ["R", "長文読解"], ["T", "和文英訳"], ["E", "自由英作文（100〜120語）"]] },
    bun: { minutes: 90, official: "令和9年度", who: "農学部・水産学部・共同獣医学部ほか", d: [["coord", "図形と式（実際の第1問は小問集合）"], ["prob", "確率・期待値"], ["calc", "関数と図形の最大・最小"]] },
    ri: { minutes: 120, official: "令和9年度", who: "医学部・歯学部・工学部・理学部ほか", d: [["vector", "ベクトル・図形（実際の第1問は小問集合）"], ["prob", "確率・期待値"], ["diff", "曲線と接線・面積"], ["int", "数学Ⅲの定積分・極限"]] },
    butsuri: { minutes: 90, official: "令和9年度", src: "受験情報サイトの公開情報（2026年度の記述）", who: "工学部・理学部・歯学部・共同獣医学部など", d: [["phyMech", "力学（実際は斜面と摩擦）"], ["phyWaveHeat", "熱（実際はばね付きのピストン）"], ["phyWaveHeat", "波動（実際はニュートンリング）"], ["phyEM", "電磁気（実際は半導体とホール効果）"]] },
    kagaku: { minutes: 90, official: "令和9年度", src: "受験情報サイトの公開情報（2026年度の記述）", who: "工学部・理学部・農学部・歯学部・共同獣医学部など", d: [["chemInorg", "無機（実際は亜鉛）"], ["chemTheory", "理論（実際は溶解度積と平衡）"], ["chemOrg", "有機（実際は構造決定）"], ["chemOrg", "有機・高分子（実際はアミノ酸とタンパク質）"]] },
    seibutsu: { minutes: 90, official: "令和9年度", src: "受験情報サイトの公開情報（2026年度の記述）", who: "理学部・農学部・水産学部・共同獣医学部など", d: [["bioCell", "細胞と代謝（実際はシグナル伝達と細胞周期）"], ["bioGene", "遺伝と発生（実際は遺伝子の技術）"], ["bioBodyEco", "体のはたらき・生態（実際は植物ホルモン）"], ["bioBodyEco", "体のはたらき・生態（実際は窒素の循環と代謝）"]] },
  },
  {
    slug: "ryukyu", univ: "琉球大学", order: 326,
    eigo: { minutes: 100, official: "令和8年度", who: "全学部共通", omit: "語彙・表現の大問", d: [["R", "長文読解（日本語でまとめる）"], ["R", "長文読解（英文の配列）"], ["E", "図表を踏まえた英作文"]] },
    bun: { minutes: 60, official: "令和8年度", who: "農学部・国際地域創造学部ほか（数学乙）", d: [["seq", "整数・式の計算"], ["calc", "3次関数の極値と接線"]] },
    ri: { minutes: 120, official: "令和8年度", who: "医学部・工学部・理学部ほか（数学甲）", d: [["seq", "数列"], ["int", "数学Ⅲの積分"], ["vector", "空間ベクトル"], ["prob", "条件付き確率"]] },
    butsuri: { minutes: 100, official: "令和8年度", who: "理学部・工学部・農学部・医学部保健学科", guess: true, countGuess: true, d: [["phyMech", "力学"], ["phyEM", "電磁気"], ["phyWaveHeat", "波動・熱力学"]] },
    kagaku: { minutes: 100, official: "令和8年度", who: "理学部・工学部・農学部・医学部保健学科", guess: true, countGuess: true, d: [["chemTheory", "理論"], ["chemTheory", "理論"], ["chemInorg", "無機"], ["chemOrg", "有機・高分子"]] },
    seibutsu: { minutes: 100, official: "令和8年度", who: "理学部・工学部・農学部・医学部保健学科", guess: true, countGuess: true, d: [["bioCell", "細胞と代謝"], ["bioGene", "遺伝と発生"], ["bioBodyEco", "体のはたらきと生態"], ["bioBodyEco", "体のはたらきと生態"]] },
  },
  // ---- 公立大学（2026-12-22〜） ----
  {
    slug: "toritsu", univ: "東京都立大学", order: 330,
    eigo: { minutes: 60, official: "2026年度", who: "法学部・経済経営学部・理学部・都市環境学部・システムデザイン学部", d: [["R", "長文読解"], ["R", "長文読解"]] },
    bun: { minutes: 90, official: "2026年度", who: "人文社会学部・法学部・経済経営学部（一般区分）・都市環境学部（都市政策科学科の文系区分）", d: [["prob", "確率と数列"], ["coord", "対数関数と方程式"], ["vector", "空間ベクトル"], ["calc", "放物線と微分・積分"]] },
    ri: { minutes: 75, official: "2026年度", who: "理学部・都市環境学部・システムデザイン学部など（理系の共通問題）", d: [["diff", "微分法と極限・方程式"], ["int", "積分法と数列・極限"], ["vector", "空間ベクトルと図形"]] },
    butsuri: { minutes: 75, official: "2026年度", who: "都市環境学部・システムデザイン学部など（理科1科目）", guess: true, d: [["phyMech", "力学"], ["phyEM", "電磁気"], ["phyWaveHeat", "熱力学・波動"]] },
    kagaku: { minutes: 75, official: "2026年度", who: "都市環境学部・システムデザイン学部など（理科1科目）", guess: true, d: [["chemInorg", "無機"], ["chemOrg", "有機"], ["chemTheory", "理論"]] },
    seibutsu: { minutes: 75, official: "2026年度", who: "都市環境学部など（理科1科目）", guess: true, d: [["bioCell", "細胞と代謝"], ["bioGene", "遺伝と発生"], ["bioBodyEco", "体のはたらきと生態"]] },
  },
  {
    slug: "omu", univ: "大阪公立大学", order: 331,
    eigo: { minutes: 100, src: "大学が公表した2026年度の解答例・出題の意図", timeNote: "試験時間は大学の2023年度の募集要項のもので、今年度の要項ではまだ確かめていない。", who: "全学部共通", d: [["R", "英文の読解（内容説明・指示語）"], ["R", "英文の読解（因果関係・並べ替え）"], ["T", "日本語の文章を英語で表す"]] },
    bun: { minutes: 90, src: "大学が公表した2026年度の出題の意図", timeNote: "試験時間は大学の2023年度の募集要項のもので、今年度の要項ではまだ確かめていない。", who: "経済学部・商学部・看護学部・生活科学部など", d: [["prob", "確率"], ["vector", "空間図形（図形と計量・ベクトル）"], ["seq", "数列と不等式の証明"], ["coord", "二次関数と接線"]] },
    ri: { minutes: 120, src: "大学が公表した2026年度の出題の意図", timeNote: "試験時間は大学の2023年度の募集要項のもので、今年度の要項ではまだ確かめていない。", who: "理学部・工学部・農学部・獣医学部・医学部医学科など", d: [["int", "回転体の体積"], ["prob", "条件付き確率"], ["vector", "平面図形とベクトルの内積"], ["limit", "級数とはさみうちの原理"]] },
    butsuri: { minutes: 75, timeNote: "試験時間は理科2科目で150分（受験情報サイトの記載。今年度の要項ではまだ確かめていない）なので、1科目分として75分にした。", src: "受験情報サイトの公開情報（2026年度の記述）", who: "理学部・工学部・農学部・獣医学部・医学部医学科など", d: [["phyMech", "力学（実際は単振動と衝突）"], ["phyEM", "電磁気（実際はコンデンサーをふくむ直流回路）"], ["phyWaveHeat", "熱力学・波動（実際は気体の状態変化と熱効率）"]] },
    kagaku: { minutes: 75, timeNote: "試験時間は理科2科目で150分（受験情報サイトの記載。今年度の要項ではまだ確かめていない）なので、1科目分として75分にした。", src: "受験情報サイトの公開情報（2026年度の記述）", who: "理学部・工学部・農学部・獣医学部・医学部医学科など", d: [["chemOrg", "有機・高分子"], ["chemTheory", "理論（実際は中和滴定と電離平衡）"], ["chemTheory", "理論（実際は溶融塩電解・反応熱・気体の溶解）"]] },
    seibutsu: { minutes: 75, timeNote: "試験時間は理科2科目で150分（受験情報サイトの記載。今年度の要項ではまだ確かめていない）なので、1科目分として75分にした。", src: "受験情報サイトの公開情報（2026年度の記述）", who: "理学部・農学部・獣医学部・医学部医学科など", d: [["bioGene", "遺伝子（実際はプラスミドと遺伝暗号）"], ["bioBodyEco", "体のはたらき・生態（実際は植物の発芽とホルモン）"], ["bioBodyEco", "体のはたらき・生態（実際は神経とホルモン）"], ["bioGene", "遺伝（実際は連鎖と組換え）"]] },
  },
  {
    slug: "yokoichi", univ: "横浜市立大学", order: 332,
    eigo: { minutes: 90, timeNote: "試験時間は大学の2027年度入学者選抜要項で確かめた。大問の数は2025年度の出題による。", who: "国際教養学部・理学部・データサイエンス学部・医学部医学科", d: [["R", "長文読解"], ["R", "長文読解"]] },
    ri: { minutes: 120, timeNote: "試験時間は大学の2027年度入学者選抜要項で確かめた。大問の数は2025年度の理学部の出題による。", who: "理学部・医学部医学科", guess: true, d: [["int", "微分・積分"], ["prob", "場合の数・確率"], ["complex", "複素数平面"], ["vector", "ベクトル"]] },
    butsuri: { minutes: 90, timeNote: "試験時間は理科2科目で180分（大学の2027年度入学者選抜要項で確かめた）なので、1科目分として90分にした。", who: "理学部・医学部医学科", guess: true, d: [["phyMech", "力学"], ["phyEM", "電磁気"], ["phyWaveHeat", "波動・熱力学"]] },
    kagaku: { minutes: 90, timeNote: "試験時間は理科2科目で180分（大学の2027年度入学者選抜要項で確かめた）なので、1科目分として90分にした。", who: "理学部・医学部医学科", guess: true, d: [["chemTheory", "理論"], ["chemInorg", "無機"], ["chemOrg", "有機"]] },
    seibutsu: { minutes: 90, timeNote: "試験時間は理科2科目で180分（大学の2027年度入学者選抜要項で確かめた）なので、1科目分として90分にした。", who: "理学部・医学部医学科", guess: true, d: [["bioCell", "細胞と代謝"], ["bioGene", "遺伝と発生"], ["bioBodyEco", "体のはたらきと生態"]] },
  },
  {
    slug: "nagoyashi", univ: "名古屋市立大学", order: 333,
    eigo: { minutes: 120, official: "令和8年度", who: "医学部・経済学部・人文社会学部・芸術工学部・データサイエンス学部（共通問題）", d: [["R", "長文読解（情報と知識）"], ["R", "長文読解（生命科学）"], ["R", "長文読解（社会科学）"]] },
    bun: { minutes: 120, official: "令和8年度", who: "経済学部・芸術工学部など", d: [["vector", "四面体とベクトル"], ["prob", "場合の数"], ["seq", "漸化式"], ["calc", "放物線と領域"]] },
    ri: { minutes: 120, official: "令和8年度", who: "医学部医学科", d: [["vector", "空間図形とベクトル"], ["prob", "場合の数"], ["seq", "漸化式と整数"], ["int", "三角関数・定積分と極限"]] },
    butsuri: { minutes: 75, timeNote: "試験時間は物理と化学を合わせて150分（大学の令和8年度の募集要項で確かめた）なので、1科目分として75分にした。", who: "医学部医学科", guess: true, omit: "原子・物質波の大問", d: [["phyMech", "力学（ばね・振り子）"], ["phyEM", "磁場中の導体と電磁誘導"], ["phyWaveHeat", "波動・熱力学"]] },
    kagaku: { minutes: 80, nittei: "中期日程", official: "令和8年度", who: "薬学部", d: [["chemInorg", "無機物質"], ["chemInorg", "金属イオンの分離"], ["chemTheory", "電池・電気化学"], ["chemOrg", "有機化合物・高分子"], ["chemOrg", "有機化合物の構造決定"]] },
  },
  {
    slug: "kyotofu", univ: "京都府立大学", order: 334,
    eigo: { minutes: 90, official: "令和8年度", who: "社会科学部・文学部・農学食科学部など", d: [["R", "英文の読解（実際の第1問は英文和訳）"], ["R", "英文の読解（実際の第2問は英文和訳）"], ["R", "長文読解"], ["T", "和文英訳"]] },
    ri: { minutes: 120, official: "令和8年度", who: "生命理工情報学部 理工情報学科", d: [["seq", "整数と数列（実際は図形・整数の小問集合）"], ["vector", "図形とベクトル（実際は円と直線・軌跡）"], ["limit", "数列と極限"], ["int", "方程式の解と面積"]] },
    butsuri: { minutes: 90, official: "令和8年度", who: "環境科学部 環境デザイン学科（理科1科目）など", d: [["phyMech", "力学"], ["phyWaveHeat", "熱力学・波動"], ["phyWaveHeat", "波動・熱力学"], ["phyEM", "電磁気"]] },
    kagaku: { minutes: 90, official: "令和8年度", who: "環境科学部 環境デザイン学科（理科1科目）など", guess: true, d: [["chemTheory", "平衡・電気分解"], ["chemTheory", "熱と反応の速さ"], ["chemInorg", "無機"], ["chemOrg", "有機・高分子"]] },
    seibutsu: { minutes: 90, official: "令和8年度", who: "環境科学部 環境デザイン学科（理科1科目）など", guess: true, countGuess: true, d: [["bioCell", "細胞膜と物質の輸送"], ["bioGene", "遺伝と発生"], ["bioBodyEco", "体のはたらきと生態"]] },
  },
  {
    slug: "hyogokenritsu", univ: "兵庫県立大学", order: 335,
    eigo: { minutes: 120, official: "令和8年度", who: "国際商経学部", guess: true, countGuess: true, d: [["R", "長文読解"], ["R", "長文読解"], ["E", "英作文"]] },
    bun: { minutes: 120, official: "令和8年度", who: "国際商経学部", guess: true, countGuess: true, d: [["calc", "微分・積分"], ["prob", "場合の数・確率"], ["seq", "数列"], ["vector", "ベクトル"]] },
    ri: { minutes: 120, official: "令和8年度", who: "工学部", guess: true, countGuess: true, d: [["diff", "微分法"], ["int", "積分法"], ["prob", "場合の数・確率"], ["complex", "複素数平面"]] },
    butsuri: { minutes: 80, official: "令和8年度", who: "工学部", guess: true, countGuess: true, d: [["phyMech", "力学"], ["phyEM", "電磁気"], ["phyWaveHeat", "波動・熱力学"]] },
    kagaku: { minutes: 80, official: "令和8年度", who: "工学部", guess: true, countGuess: true, d: [["chemTheory", "理論"], ["chemInorg", "無機"], ["chemOrg", "有機"]] },
    seibutsu: { minutes: 100, official: "令和8年度", nittei: "中期日程", who: "理学部 生命科学科", guess: true, countGuess: true, d: [["bioCell", "細胞と代謝"], ["bioGene", "遺伝と発生"], ["bioBodyEco", "体のはたらきと生態"]] },
  },
  {
    slug: "kitakyushu", univ: "北九州市立大学", order: 336,
    eigo: { minutes: 100, official: "令和9年度", who: "外国語学部", d: [["R", "英文の読解と記述"], ["R", "英文資料の読解（実際は日本語での要約）"], ["R", "英文の読解（実際は英文和訳）"], ["E", "英作文（意見を述べる）"]] },
    bun: { minutes: 100, official: "令和9年度", who: "経済学部", d: [["seq", "漸化式と数列の和"], ["calc", "関数の積分"], ["vector", "三角形と外接円"], ["prob", "確率・期待値"]] },
    butsuri: { minutes: 60, timeNote: "大学の令和9年度の募集要項に理科120分の枠があり、2科目とみて1科目分の60分にしている（学科との対応は確かめきれていない）。", who: "国際環境工学部", d: [["phyMech", "力学"], ["phyWaveHeat", "熱力学・波動"], ["phyEM", "電磁気"]] },
    kagaku: { minutes: 60, timeNote: "大学の令和9年度の募集要項に理科120分の枠があり、2科目とみて1科目分の60分にしている（学科との対応は確かめきれていない）。", who: "国際環境工学部", guess: true, d: [["chemInorg", "物質の構成と無機"], ["chemTheory", "平衡・反応の速さ・熱"], ["chemOrg", "有機"]] },
    seibutsu: { minutes: 60, timeNote: "大学の令和9年度の募集要項に理科120分の枠があり、2科目とみて1科目分の60分にしている（学科との対応は確かめきれていない）。", who: "国際環境工学部 生命工学科", d: [["bioBodyEco", "生物の集団と環境"], ["bioCell", "光合成と代謝"]] },
  },
  {
    slug: "shizuokakenritsu", univ: "静岡県立大学", order: 337,
    eigo: { minutes: 120, official: "2026年度", who: "国際関係学部", guess: true, countGuess: true, d: [["R", "長文読解"], ["R", "長文読解"], ["E", "英作文"]] },
    bun: { minutes: 80, official: "2026年度", who: "経営情報学部・文系型", guess: true, d: [["prob", "場合の数・確率"], ["seq", "数列"], ["vector", "ベクトル"]] },
    butsuri: { minutes: 90, official: "2026年度", nittei: "中期日程", who: "薬学部", guess: true, countGuess: true, d: [["phyMech", "力学"], ["phyEM", "電磁気"], ["phyWaveHeat", "波動・熱力学"]] },
    kagaku: { minutes: 120, official: "2026年度", nittei: "中期日程", who: "薬学部", guess: true, countGuess: true, d: [["chemTheory", "理論（平衡・熱など）"], ["chemTheory", "理論（酸化還元・濃度など）"], ["chemInorg", "無機"], ["chemOrg", "有機・高分子"]] },
  },
  {
    slug: "tsuru", univ: "都留文科大学", order: 338,
    eigo: { minutes: 100, official: "令和9年度", nittei: "中期日程", src: "受験情報サイトの公開情報（2025年度の記述）", who: "文学部 英文学科", d: [["R", "英文の読解（実際はニュース記事）"], ["R", "英文の読解（実際は短編小説）"], ["R", "英文の読解（実際はエッセイ）"], ["E", "自由英作文"]] },
  },
  {
    slug: "takasakikeizai", univ: "高崎経済大学", order: 339,
    eigo: { minutes: 70, timeNote: "試験時間は2科目合計140分という受験情報サイトの記載から、1科目70分を目安にした。", who: "経済学部", d: [["R", "長文読解"], ["R", "英文の読解（実際は語句・語順も問う）"], ["R", "英文の内容理解"]] },
    bun: { minutes: 70, timeNote: "試験時間は2科目合計140分という受験情報サイトの記載から、1科目70分を目安にした。", who: "経済学部・地域政策学部", guess: true, d: [["prob", "場合の数・確率"], ["seq", "数列"], ["calc", "微分・積分"], ["vector", "ベクトル"]] },
  },
  {
    slug: "aichikenritsu", univ: "愛知県立大学", order: 340,
    eigo: { minutes: 90, who: "外国語学部", d: [["R", "長文読解"], ["R", "長文読解"], ["E", "英作文（実際は長文読解と英作文）"]] },
    ri: { minutes: 120, who: "情報科学部", d: [["prob", "場合の数・確率（実際は小問集合）"], ["int", "積分法（実際は定積分と数列の極限）"], ["complex", "複素数平面"]] },
  },
  {
    slug: "ochanomizu", univ: "お茶の水女子大学", order: 341,
    eigo: { minutes: 100, official: "令和9年度", who: "全学部共通", guess: true, countGuess: true, d: [["R", "長文読解"], ["R", "長文読解"], ["E", "英作文（実際は英語での要約・説明など）"]] },
    bun: { minutes: 100, official: "令和9年度", who: "文教育学部・生活科学部・共創工学部", guess: true, countGuess: true, d: [["calc", "微分・積分"], ["prob", "場合の数・確率"], ["vector", "ベクトル"]] },
    ri: { minutes: 100, official: "令和9年度", src: "受験情報サイトの公開情報（令和8年度の出題の記述）", who: "理学部・数学共通", d: [["prob", "確率"], ["vector", "平面図形とベクトル"], ["int", "積分と極限"]] },
    butsuri: { minutes: 90, official: "令和9年度", who: "生活科学部 食物栄養学科", guess: true, countGuess: true, d: [["phyMech", "力学"], ["phyEM", "電磁気"], ["phyWaveHeat", "波動・熱力学"]] },
    kagaku: { minutes: 90, official: "令和9年度", who: "生活科学部 食物栄養学科", guess: true, countGuess: true, d: [["chemTheory", "理論"], ["chemInorg", "無機"], ["chemOrg", "有機"]] },
    seibutsu: { minutes: 90, official: "令和9年度", who: "生活科学部 食物栄養学科", guess: true, countGuess: true, d: [["bioCell", "細胞と代謝"], ["bioGene", "遺伝と発生"], ["bioBodyEco", "体のはたらきと生態"]] },
  },
  {
    slug: "tufs", univ: "東京外国語大学", order: 342,
    eigo: { minutes: 60, realMinutes: 120, omit: "語彙・語法（第2問）、リスニング（第3・4問）、第5問の聞き取りと英語の要約、別に行われるスピーキング試験", omitN: 3, timeNote: "本番の時間（リスニングをふくめて120分）は大学の2027年度一般選抜の学生募集要項で確かめた。この型は読解と意見論述だけを取り出したので、60分を目安にしている。", src: "受験情報サイトの公開情報（2026年度の記述）", who: "言語文化・国際社会・国際日本の3学部共通", d: [["R", "長文読解（実際は日本語での説明）"], ["E", "意見論述"]] },
  },
  {
    slug: "gakugei", univ: "東京学芸大学", order: 343,
    eigo: { minutes: 90, timeNote: "試験時間は大学の令和8年度一般選抜の学生募集要項で、全体で約120分、うち筆記90分と確かめた。別にあるディクテーション（約10分）は、この型では出していない。", who: "英語コース", guess: true, countGuess: true, d: [["R", "長文読解"], ["R", "長文読解"], ["E", "英作文"]] },
    ri: { minutes: 120, official: "令和8年度", who: "数学コース・情報コースなど", guess: true, countGuess: true, d: [["prob", "場合の数・確率"], ["seq", "数列"], ["complex", "複素数平面"], ["int", "積分法"]] },
    butsuri: { minutes: 60, timeNote: "試験時間は理科2科目で120分（大学の令和8年度一般選抜の学生募集要項で確かめた）なので、1科目分として60分にした。", who: "B類理科コース", guess: true, countGuess: true, d: [["phyMech", "力学"], ["phyEM", "電磁気"], ["phyWaveHeat", "波動・熱力学"]] },
    kagaku: { minutes: 60, timeNote: "試験時間は理科2科目で120分（大学の令和8年度一般選抜の学生募集要項で確かめた）なので、1科目分として60分にした。", who: "B類理科コース", guess: true, countGuess: true, d: [["chemTheory", "理論"], ["chemInorg", "無機"], ["chemOrg", "有機"]] },
    seibutsu: { minutes: 60, timeNote: "試験時間は理科2科目で120分（大学の令和8年度一般選抜の学生募集要項で確かめた）なので、1科目分として60分にした。", who: "B類理科コース", guess: true, countGuess: true, d: [["bioCell", "細胞と代謝"], ["bioGene", "遺伝と発生"], ["bioBodyEco", "体のはたらきと生態"]] },
  },
  {
    slug: "tuat", univ: "東京農工大学", order: 344,
    eigo: { minutes: 60, official: "令和8年度", who: "農学部", guess: true, countGuess: true, d: [["R", "長文読解"], ["R", "長文読解"]] },
    ri: { minutes: 120, official: "令和8年度", who: "農学部", guess: true, countGuess: true, d: [["prob", "場合の数・確率"], ["vector", "ベクトル"], ["diff", "微分法"], ["int", "積分法"]] },
    butsuri: { minutes: 80, timeNote: "試験時間は理科2科目で160分（大学の令和8年度一般選抜の学生募集要項で確かめた）なので、1科目分として80分にした。", who: "農学部・工学部", guess: true, countGuess: true, d: [["phyMech", "力学"], ["phyEM", "電磁気"], ["phyWaveHeat", "波動・熱力学"]] },
    kagaku: { minutes: 80, timeNote: "試験時間は理科2科目で160分（大学の令和8年度一般選抜の学生募集要項で確かめた）なので、1科目分として80分にした。", who: "農学部・工学部", guess: true, countGuess: true, d: [["chemTheory", "理論"], ["chemInorg", "無機"], ["chemOrg", "有機"]] },
    seibutsu: { minutes: 80, timeNote: "試験時間は理科2科目で160分（大学の令和8年度一般選抜の学生募集要項で確かめた）なので、1科目分として80分にした。", who: "農学部・工学部", guess: true, countGuess: true, d: [["bioCell", "細胞と代謝"], ["bioGene", "遺伝と発生"], ["bioBodyEco", "体のはたらきと生態"]] },
  },
  {
    slug: "uec", univ: "電気通信大学", order: 345,
    eigo: { minutes: 90, official: "2026年度", src: "受験情報サイトの公開情報（2026年度の記述）", who: "情報理工学域", d: [["R", "長文読解（実際は英語の設問に選択式で答える）"], ["R", "英文の読解（実際は日本語での要約）"], ["E", "自由英作文"]] },
    ri: { minutes: 120, official: "2026年度", src: "受験情報サイトの公開情報（2026年度の記述）", who: "情報理工学域", d: [["int", "積分法"], ["diff", "微分法"], ["vector", "平面図形（実際は座標平面の図形）"], ["seq", "数列（実際は漸化式と極限）"]] },
    butsuri: { minutes: 60, timeNote: "試験時間は理科2科目で120分（大学の2026年度一般選抜の学生募集要項で確かめた）なので、1科目分として60分にした。", src: "受験情報サイトの公開情報（2026年度の記述）", who: "情報理工学域", d: [["phyEM", "電磁気（実際はコンデンサー）"], ["phyMech", "力学（実際は万有引力）"], ["phyWaveHeat", "熱・波動（実際は液体と気体の圧力・振動）"]] },
    kagaku: { minutes: 60, timeNote: "試験時間は理科2科目で120分（大学の2026年度一般選抜の学生募集要項で確かめた）なので、1科目分として60分にした。", src: "受験情報サイトの公開情報（2026年度の記述）", who: "情報理工学域", d: [["chemTheory", "理論（実際は化学結合・電気分解・沈殿平衡）"], ["chemTheory", "理論（実際は反応熱・化学平衡）"], ["chemInorg", "無機（実際は気体・電池・有機もふくむ）"]] },
  },
  {
    slug: "kaiyodai", univ: "東京海洋大学", order: 346,
    eigo: { minutes: 60, official: "令和8年度", who: "海洋工学部", guess: true, countGuess: true, d: [["T", "和文英訳"], ["T", "和文英訳"]] },
    bun: { minutes: 120, official: "令和8年度", who: "海洋生命科学部・海洋資源環境学部", guess: true, countGuess: true, d: [["calc", "関数の微分・積分"], ["vector", "ベクトル"], ["prob", "確率"], ["seq", "数列"]] },
    butsuri: { minutes: 120, official: "令和8年度", who: "海洋生命科学部・海洋資源環境学部（理科1科目）", guess: true, countGuess: true, d: [["phyMech", "力学"], ["phyMech", "力学"], ["phyWaveHeat", "波動・熱力学"], ["phyEM", "電磁気"]] },
    kagaku: { minutes: 120, official: "令和8年度", who: "海洋生命科学部・海洋資源環境学部（理科1科目）", guess: true, countGuess: true, d: [["chemTheory", "理論"], ["chemInorg", "無機"], ["chemOrg", "有機"], ["chemOrg", "有機・高分子"]] },
    seibutsu: { minutes: 120, official: "令和8年度", who: "海洋生命科学部・海洋資源環境学部（理科1科目）", guess: true, countGuess: true, d: [["bioCell", "細胞"], ["bioGene", "遺伝と発生"], ["bioBodyEco", "体のはたらき・生態"], ["bioBodyEco", "体のはたらき・生態"]] },
  },
  {
    slug: "nitech", univ: "名古屋工業大学", order: 347,
    eigo: { minutes: 80, official: "2026年度", src: "受験情報サイトの公開情報（2026年度の記述）", who: "工学部", omit: "文法・語彙の大問（第2問）", d: [["R", "長文読解"], ["R", "英文の読解（実際は語句の選択と内容の正誤）"], ["R", "英文の読解（情報を読みとる）"], ["E", "英作文"]] },
    ri: { minutes: 120, official: "2026年度", src: "受験情報サイトの公開情報（2026年度の記述）", who: "工学部", d: [["diff", "微分法"], ["seq", "数列（漸化式）"], ["vector", "ベクトル"], ["int", "積分法（実際は回転体の体積など）"]] },
    butsuri: { minutes: 100, official: "2026年度", src: "受験情報サイトの公開情報（2026年度の記述）", who: "工学部", d: [["phyMech", "力学"], ["phyEM", "電磁気"], ["phyWaveHeat", "熱力学・波動（実際は熱力学）"]] },
    kagaku: { minutes: 100, official: "2026年度", who: "工学部", guess: true, countGuess: true, d: [["chemTheory", "理論"], ["chemInorg", "無機"], ["chemOrg", "有機"], ["chemOrg", "有機・高分子"]] },
  },
  {
    slug: "kyutech", univ: "九州工業大学", order: 349,
    ri: { minutes: 120, official: "令和8年度", src: "受験情報サイトの公開情報（2026年度の記述）", who: "工学部・情報工学部", d: [["limit", "極限（実際は積分と不等式もふくむ）"], ["diff", "微分法・積分法"], ["vector", "ベクトル"], ["prob", "確率（実際は数列との組み合わせ）"]] },
    butsuri: { minutes: 100, official: "令和8年度", src: "受験情報サイトの公開情報（2026年度の記述）", who: "工学部・情報工学部", d: [["phyMech", "力学（実際は万有引力と円運動）"], ["phyEM", "電磁気（実際はコンデンサーやコイルの回路）"], ["phyWaveHeat", "波動・熱力学（実際は光の屈折と干渉）"]] },
    kagaku: { minutes: 100, official: "令和8年度", src: "受験情報サイトの公開情報（2026年度の記述）", who: "工学部・情報工学部", omit: "原子・元素の知識の大問と、溶解度の大問", omitN: 2, d: [["chemInorg", "無機（実際はハロゲン）"], ["chemTheory", "理論（実際は気体の化学平衡）"], ["chemOrg", "有機（実際は芳香族化合物）"], ["chemOrg", "有機・高分子（実際は天然ゴムと高分子）"]] },
    seibutsu: { minutes: 100, official: "令和8年度", src: "受験情報サイトの公開情報（2026年度の記述）", who: "情報工学部", d: [["bioCell", "細胞と代謝（実際は酵素と発酵）"], ["bioBodyEco", "体のはたらき・生態（実際は免疫）"], ["bioGene", "遺伝と発生（実際は遺伝子の実験）"], ["bioBodyEco", "体のはたらき・生態（実際は生態系）"]] },
  },
  {
    slug: "kit", univ: "京都工芸繊維大学", order: 348,
    eigo: { minutes: 120, timeNote: "試験時間は大学の令和8年度一般選抜の学生募集要項の時間割から読み取った目安で、課程ごとの対応は確かめきれていない。", who: "工芸科学部", guess: true, countGuess: true, d: [["R", "長文読解"], ["R", "長文読解"], ["R", "長文読解"], ["E", "英作文"]] },
    ri: { minutes: 120, official: "令和8年度", src: "受験情報サイトの公開情報（2026年度の記述）", who: "工芸科学部", d: [["seq", "数列（実際は方程式や整数の証明もふくむ）"], ["complex", "複素数平面"], ["int", "積分法"], ["prob", "確率"]] },
    butsuri: { minutes: 90, timeNote: "試験時間は大学の令和8年度一般選抜の学生募集要項の時間割から読み取った目安で、課程ごとの対応は確かめきれていない。", who: "工芸科学部（理科1科目の課程）", guess: true, countGuess: true, d: [["phyMech", "力学"], ["phyEM", "電磁気"], ["phyWaveHeat", "波動・熱力学"]] },
    kagaku: { minutes: 90, timeNote: "試験時間は大学の令和8年度一般選抜の学生募集要項の時間割から読み取った目安で、課程ごとの対応は確かめきれていない。", who: "工芸科学部 応用化学課程", guess: true, countGuess: true, d: [["chemTheory", "理論"], ["chemInorg", "無機"], ["chemOrg", "有機"], ["chemOrg", "有機・高分子"]] },
    seibutsu: { minutes: 90, timeNote: "試験時間は理科2科目で180分（大学の令和8年度一般選抜の学生募集要項の時間割から読み取った。課程との対応は確かめきれていない）なので、1科目分として90分にした。", who: "工芸科学部 応用生物学課程", guess: true, countGuess: true, d: [["bioCell", "細胞と代謝"], ["bioGene", "遺伝と発生"], ["bioBodyEco", "体のはたらきと生態"]] },
  },
  {
    slug: "muroran", univ: "室蘭工業大学", order: 350,
    ri: { minutes: 120, official: "令和8年度", src: "受験情報サイトの公開情報（令和8年度の記述）", who: "理工学部", d: [["diff", "微分法・積分法（実際は4次関数）"], ["int", "積分法と面積（実際は指数・対数関数）"], ["seq", "数列（漸化式と数学的帰納法）"], ["complex", "複素数平面"], ["vector", "ベクトル"]] },
  },
  {
    slug: "kitami", univ: "北見工業大学", order: 351,
    ri: { minutes: 120, nittei: "後期日程", official: "令和8年度", who: "工学部", omit: "図形の規則性を考える長文の大問", d: [["prob", "場合の数・確率（実際は小問集合）"], ["int", "微分・積分と面積"], ["vector", "ベクトル（実際は空間ベクトル）"]] },
  },
  {
    slug: "ibaraki", univ: "茨城大学", order: 352,
    eigo: { minutes: 90, official: "令和9年度", src: "受験情報サイトの公開情報（2026年度の記述）", who: "人文社会科学部・工学部・農学部・地域未来共創学環", d: [["R", "長文読解（実際は説明と和訳）"], ["R", "長文読解（実際は説明と和訳）"], ["R", "英文の読解（実際は英語の問いに英語で答える）"], ["T", "和文英訳"]] },
    bun: { minutes: 120, official: "令和9年度", src: "受験情報サイトの公開情報（2026年度の記述）", who: "教育学部 数学選修・地域未来共創学環", d: [["calc", "微分・積分（実際は対数の方程式もふくむ）"], ["seq", "数列（漸化式）"], ["coord", "図形と方程式"], ["prob", "確率と期待値"]] },
    ri: { minutes: 120, official: "令和9年度", src: "受験情報サイトの公開情報（2026年度の記述）", who: "工学部", d: [["complex", "複素数平面（実際は微分・積分などの小問集合）"], ["prob", "確率（実際はベクトルもふくむ）"], ["seq", "数列と数学的帰納法"], ["int", "積分法と面積"]] },
    butsuri: { minutes: 90, official: "令和9年度", src: "受験情報サイトの公開情報（令和8年度の記述）", who: "工学部・理学部・教育学部", d: [["phyMech", "力学"], ["phyEM", "電磁気"], ["phyWaveHeat", "熱力学・波動（実際は熱力学）"]] },
    kagaku: { minutes: 90, official: "令和9年度", src: "受験情報サイトの公開情報（令和7年度の記述）", who: "理学部・教育学部など", guess: true, d: [["chemTheory", "理論"], ["chemTheory", "理論"], ["chemInorg", "無機"], ["chemOrg", "有機"]] },
    seibutsu: { minutes: 90, official: "令和9年度", who: "理学部", guess: true, countGuess: true, d: [["bioCell", "細胞と代謝"], ["bioGene", "遺伝と発生"], ["bioBodyEco", "体のはたらきと生態"]] },
  },
  {
    slug: "kpum", univ: "京都府立医科大学", order: 353,
    eigo: { minutes: 120, official: "令和9年度", src: "受験情報サイトの公開情報（2026年度の記述）", who: "医学部医学科", d: [["R", "長文読解（実際は設問の指示も英語）"], ["R", "長文読解"], ["R", "長文読解"], ["E", "自由英作文（実際は200語くらい）"]] },
    ri: { minutes: 120, official: "令和9年度", who: "医学部医学科", guess: true, countGuess: true, d: [["diff", "微分法"], ["int", "積分法"], ["vector", "ベクトルと図形"], ["prob", "確率"]] },
    butsuri: { minutes: 75, official: "令和9年度", who: "医学部医学科。2科目150分の1科目分", guess: true, countGuess: true, d: [["phyMech", "力学"], ["phyEM", "電磁気"], ["phyWaveHeat", "熱力学・波動"]] },
    kagaku: { minutes: 75, official: "令和9年度", who: "医学部医学科。2科目150分の1科目分", guess: true, countGuess: true, d: [["chemTheory", "理論"], ["chemInorg", "無機"], ["chemOrg", "有機"]] },
    seibutsu: { minutes: 75, official: "令和9年度", who: "医学部医学科。2科目150分の1科目分", guess: true, countGuess: true, d: [["bioCell", "細胞と代謝"], ["bioGene", "遺伝と発生"], ["bioBodyEco", "体のはたらきと生態"]] },
  },
  {
    slug: "wakayamai", univ: "和歌山県立医科大学", order: 354,
    eigo: { minutes: 120, timeNote: "試験時間は大学の令和6年度の学生募集要項と、2027年度入試の受験情報サイトの記載が同じことを確かめた。", who: "医学部医学科", guess: true, countGuess: true, d: [["R", "長文読解（実際は和訳が中心）"], ["R", "長文読解"], ["T", "和文英訳"]] },
    ri: { minutes: 120, timeNote: "試験時間は大学の令和6年度の学生募集要項と、2027年度入試の受験情報サイトの記載が同じことを確かめた。", who: "医学部医学科", guess: true, countGuess: true, d: [["complex", "複素数平面"], ["seq", "数列"], ["diff", "微分法"], ["int", "積分法"]] },
    butsuri: { minutes: 75, timeNote: "試験時間は理科2科目で150分（大学の令和6年度の学生募集要項と、2027年度入試の受験情報サイトの記載が同じ）なので、1科目分として75分にした。", who: "医学部医学科", guess: true, countGuess: true, d: [["phyMech", "力学"], ["phyEM", "電磁気"], ["phyWaveHeat", "熱力学・波動"]] },
    kagaku: { minutes: 75, timeNote: "試験時間は理科2科目で150分（大学の令和6年度の学生募集要項と、2027年度入試の受験情報サイトの記載が同じ）なので、1科目分として75分にした。", who: "医学部医学科", guess: true, countGuess: true, d: [["chemTheory", "理論"], ["chemInorg", "無機"], ["chemOrg", "有機"]] },
    seibutsu: { minutes: 75, timeNote: "試験時間は理科2科目で150分（大学の令和6年度の学生募集要項と、2027年度入試の受験情報サイトの記載が同じ）なので、1科目分として75分にした。", who: "医学部医学科", guess: true, countGuess: true, d: [["bioCell", "細胞と代謝"], ["bioGene", "遺伝と発生"], ["bioBodyEco", "体のはたらきと生態"]] },
  },
  {
    slug: "sapporoi", univ: "札幌医科大学", order: 355,
    eigo: { minutes: 80, official: "令和9年度", who: "医学部医学科", guess: true, countGuess: true, d: [["R", "長文読解"], ["R", "長文読解"], ["E", "意見論述"]] },
    ri: { minutes: 100, official: "令和9年度", src: "受験情報サイトの公開情報（2026年度の記述）", who: "医学部医学科", guess: true, d: [["prob", "場合の数・確率"], ["vector", "ベクトル"], ["diff", "微分法"], ["int", "積分法"]] },
    butsuri: { minutes: 60, official: "令和9年度", src: "受験情報サイトの公開情報（2026年度の記述）", who: "医学部医学科。2科目120分の1科目分", d: [["phyMech", "力学"], ["phyEM", "電磁気"], ["phyWaveHeat", "熱力学・波動"]] },
    kagaku: { minutes: 60, official: "令和9年度", who: "医学部医学科。2科目120分の1科目分", guess: true, countGuess: true, d: [["chemTheory", "理論"], ["chemInorg", "無機"], ["chemOrg", "有機"]] },
    seibutsu: { minutes: 60, official: "令和9年度", who: "医学部医学科。2科目120分の1科目分", guess: true, countGuess: true, d: [["bioCell", "細胞と代謝"], ["bioGene", "遺伝と発生"], ["bioBodyEco", "体のはたらきと生態"]] },
  },
  {
    slug: "fukushimai", univ: "福島県立医科大学", order: 356,
    eigo: { minutes: 100, official: "令和8年度", src: "受験情報サイトの公開情報（2026年度の記述）", who: "医学部医学科", d: [["R", "長文読解"], ["R", "長文読解"], ["E", "自由英作文（実際は長文読解と英作文）"]] },
    ri: { minutes: 120, official: "令和8年度", src: "受験情報サイトの公開情報（2026年度の記述）", who: "医学部医学科", guess: true, d: [["prob", "場合の数・確率（実際は小問集合）"], ["vector", "ベクトル"], ["limit", "極限"], ["int", "微分・積分"]] },
    butsuri: { minutes: 60, timeNote: "試験時間は理科2科目で120分（大学の令和8年度一般選抜の学生募集要項で確かめた）なので、1科目分として60分にした。", src: "受験情報サイトの公開情報（2026年度の記述）", who: "医学部医学科", d: [["phyMech", "力学"], ["phyEM", "電磁気"], ["phyWaveHeat", "熱力学・波動"]] },
    kagaku: { minutes: 60, timeNote: "試験時間は理科2科目で120分（大学の令和8年度一般選抜の学生募集要項で確かめた）なので、1科目分として60分にした。", src: "受験情報サイトの公開情報（2026年度の記述）", who: "医学部医学科", d: [["chemTheory", "理論"], ["chemInorg", "無機"], ["chemOrg", "有機"]] },
    seibutsu: { minutes: 60, timeNote: "試験時間は理科2科目で120分（大学の令和8年度一般選抜の学生募集要項で確かめた）なので、1科目分として60分にした。", who: "医学部医学科", guess: true, countGuess: true, d: [["bioCell", "細胞と代謝"], ["bioGene", "遺伝と発生"], ["bioBodyEco", "体のはたらきと生態"]] },
  },
  {
    slug: "naraidai", univ: "奈良県立医科大学", order: 357,
    eigo: { minutes: 105, nittei: "後期日程", official: "令和8年度", src: "受験情報サイトの公開情報（2021年の記述）", who: "医学部医学科", d: [["R", "長文読解"], ["R", "長文読解"], ["E", "自由英作文"], ["E", "自由英作文"]] },
    ri: { minutes: 120, nittei: "後期日程", official: "令和8年度", who: "医学部医学科", guess: true, d: [["prob", "場合の数・確率"], ["seq", "数列"], ["vector", "ベクトル"], ["int", "微分・積分"]] },
    butsuri: { minutes: 90, nittei: "後期日程", timeNote: "試験時間は理科2科目で180分（大学の令和8年度の学生募集要項で確かめた）なので、1科目分として90分にした。", src: "受験情報サイトの公開情報（2021年の記述）", who: "医学部医学科", guess: true, d: [["phyMech", "力学"], ["phyEM", "電磁気"], ["phyWaveHeat", "波動・熱力学"]] },
    kagaku: { minutes: 90, nittei: "後期日程", timeNote: "試験時間は理科2科目で180分（大学の令和8年度の学生募集要項で確かめた）なので、1科目分として90分にした。", src: "受験情報サイトの公開情報（2021年の記述）", who: "医学部医学科", d: [["chemTheory", "理論"], ["chemTheory", "理論"], ["chemInorg", "無機"], ["chemOrg", "有機"], ["chemOrg", "有機・高分子"]] },
    seibutsu: { minutes: 90, nittei: "後期日程", timeNote: "試験時間は理科2科目で180分（大学の令和8年度の学生募集要項で確かめた）なので、1科目分として90分にした。", src: "受験情報サイトの公開情報（2021年の記述）", who: "医学部医学科", guess: true, d: [["bioCell", "細胞と代謝"], ["bioCell", "細胞と代謝"], ["bioGene", "遺伝と発生"], ["bioBodyEco", "体のはたらきと生態"], ["bioBodyEco", "体のはたらきと生態"]] },
  },
  {
    slug: "okayamakenritsu", univ: "岡山県立大学", order: 358,
    ri: { minutes: 120, who: "情報工学部", guess: true, countGuess: true, d: [["seq", "数列"], ["vector", "ベクトル"], ["complex", "複素数平面"], ["int", "微分・積分"]] },
    kagaku: { minutes: 120, who: "保健福祉学部 栄養学科", guess: true, countGuess: true, d: [["chemTheory", "理論"], ["chemTheory", "理論"], ["chemInorg", "無機"], ["chemOrg", "有機"]] },
    seibutsu: { minutes: 120, who: "保健福祉学部 栄養学科", guess: true, countGuess: true, d: [["bioCell", "細胞と代謝"], ["bioGene", "遺伝と発生"], ["bioBodyEco", "体のはたらきと生態"], ["bioBodyEco", "体のはたらきと生態"]] },
  },
  {
    slug: "hiroshimashi", univ: "広島市立大学", order: 359,
    ri: { minutes: 120, official: "令和8年度", src: "受験情報サイトの公開情報（2026年度の記述）", who: "情報科学部", d: [["limit", "極限（実際は定積分や場合の数もふくむ小問集合）"], ["vector", "ベクトル（実際は証明問題もふくむ）"], ["int", "微分・積分と面積"], ["seq", "数列（漸化式）"]] },
  },
  {
    slug: "nagasakikenritsu", univ: "長崎県立大学", order: 360,
    eigo: { minutes: 90, src: "受験情報サイトの公開情報（2025年度の記述）", who: "看護学科・経営学科・公共政策学科・実践経済学科の共通問題", d: [["R", "英文の読解"], ["R", "英文の読解"], ["R", "英文の読解"], ["E", "英作文（実際は和文英訳と自由英作文）"]] },
  },
  {
    slug: "kumamotokenritsu", univ: "熊本県立大学", order: 361,
    eigo: { minutes: 80, realMinutes: 120, omit: "文法・語法の大問（第1問）", timeNote: "本番の時間（120分）は大学の令和8年度一般選抜の学生募集要項で確かめた。この型は文法・語法の大問をのぞいたので、80分を目安にしている。", src: "受験情報サイトの公開情報（令和8年度の記述）", who: "環境共生学部", d: [["R", "英文の読解（内容一致）"], ["E", "自由英作文（実際は200語以上）"]] },
    butsuri: { minutes: 60, official: "令和8年度", src: "受験情報サイトの公開情報（令和8年度の記述）", who: "環境共生学部（理科1科目の専攻）", d: [["phyWaveHeat", "熱・波動（実際は全分野の短い問題）"], ["phyEM", "電磁気（実際は電気回路）"], ["phyMech", "力学（実際はばね振り子）"]] },
    kagaku: { minutes: 60, official: "令和8年度", src: "受験情報サイトの公開情報（令和8年度の記述）", who: "環境共生学部（理科1科目の専攻）", d: [["chemTheory", "理論（実際は中和滴定）"], ["chemInorg", "無機（実際はハロゲン）"], ["chemOrg", "有機・高分子（実際は糖類）"], ["chemOrg", "有機・高分子（実際は構造推定）"]] },
    seibutsu: { minutes: 60, official: "令和8年度", src: "受験情報サイトの公開情報（令和8年度の記述）", who: "環境共生学部（理科1科目の専攻）", d: [["bioBodyEco", "体のはたらき・生態（実際は進化）"], ["bioGene", "遺伝と発生（実際はDNAの複製と発現）"], ["bioBodyEco", "体のはたらき・生態（実際は筋肉）"]] },
  },
  // 前からある大学（英語などは大学ごとのファイル）に足した科目
  {
    slug: "tsukuba", univ: "筑波大学", order: 299,
    bun: { minutes: 120, timeNote: "大学の令和8年度の募集要項の時間割には120分の枠があり、それに合わせている（教科と枠の対応は表が読みとれず、受験情報サイトの記載で補った）。", src: "受験情報サイトの公開情報（2026年度の記述）", who: "数学を選ぶ文系の学類。実際は3題から2題を選んで解答", d: [["vector", "空間ベクトル"], ["seq", "数列（実際は三角関数との融合）"], ["calc", "微分・積分（実際は囲まれた面積の差）"]] },
    ri: { minutes: 120, timeNote: "大学の令和8年度の募集要項の時間割には120分の枠があり、それに合わせている（教科と枠の対応は表が読みとれず、受験情報サイトの記載で補った）。", src: "受験情報サイトの公開情報（2026年度の記述）", who: "理系の学類。実際は6題から4題を解答", d: [["vector", "空間ベクトル"], ["seq", "数列（実際は三角関数との融合）"], ["complex", "複素数平面"], ["int", "数学Ⅲの積分"]] },
    butsuri: { minutes: 60, timeNote: "受験情報サイトに理科2科目で120分とあり、1科目分の60分にしている（大学の募集要項の時間割は、教科と枠の対応を確かめきれていない）。", who: "理系の学類", d: [["phyMech", "力学"], ["phyEM", "電磁気"], ["phyWaveHeat", "波動・熱力学"]] },
    kagaku: { minutes: 60, timeNote: "受験情報サイトに理科2科目で120分とあり、1科目分の60分にしている（大学の募集要項の時間割は、教科と枠の対応を確かめきれていない）。", who: "理系の学類", d: [["chemTheory", "理論"], ["chemInorg", "無機"], ["chemOrg", "有機・高分子"]] },
    seibutsu: { minutes: 60, timeNote: "受験情報サイトに理科2科目で120分とあり、1科目分の60分にしている（大学の募集要項の時間割は、教科と枠の対応を確かめきれていない）。", who: "理系の学類", guess: true, countGuess: true, d: [["bioCell", "細胞と代謝"], ["bioGene", "遺伝と発生"], ["bioBodyEco", "体のはたらきと生態"]] },
  },
  {
    slug: "chiba", univ: "千葉大学", order: 299,
    ri: { minutes: 120, official: "令和9年度", who: "理学部・工学部・医学部・園芸学部など。理学部数学・情報数理学科は180分", guess: true, countGuess: true, d: [["int", "数学Ⅲの微分・積分"], ["prob", "確率"], ["vector", "ベクトル"], ["seq", "数列"]] },
    butsuri: { minutes: 50, timeNote: "大学の令和9年度の募集要項に、理科2科目100分のとき1科目は50分相当とあり、それに合わせている。理学部・工学部では、科目によって80分・100分相当の出題もある。", who: "医学部・薬学部・園芸学部など", guess: true, countGuess: true, d: [["phyMech", "力学"], ["phyEM", "電磁気"], ["phyWaveHeat", "波動・熱力学"]] },
    kagaku: { minutes: 50, timeNote: "大学の令和9年度の募集要項に、理科2科目100分のとき1科目は50分相当とあり、それに合わせている。理学部・工学部では、科目によって80分・100分相当の出題もある。", who: "医学部・薬学部・園芸学部など", guess: true, countGuess: true, d: [["chemTheory", "理論"], ["chemInorg", "無機"], ["chemOrg", "有機・高分子"]] },
    seibutsu: { minutes: 50, timeNote: "大学の令和9年度の募集要項に、理科2科目100分のとき1科目は50分相当とあり、それに合わせている。理学部・工学部では、科目によって80分・100分相当の出題もある。", who: "医学部・薬学部・園芸学部など", guess: true, countGuess: true, d: [["bioCell", "細胞と代謝"], ["bioGene", "遺伝と発生"], ["bioBodyEco", "体のはたらきと生態"]] },
  },
  {
    slug: "yokokoku", univ: "横浜国立大学", order: 299,
    butsuri: { minutes: 75, timeNote: "大学の令和9年度の募集要項では理科は150分で、2科目とみて1科目分の75分にしている（科目数は確かめきれていない）。", who: "理工学部・都市科学部の一部", guess: true, countGuess: true, d: [["phyMech", "力学"], ["phyEM", "電磁気"], ["phyWaveHeat", "波動・熱力学"]] },
    kagaku: { minutes: 75, timeNote: "大学の令和9年度の募集要項では理科は150分で、2科目とみて1科目分の75分にしている（科目数は確かめきれていない）。", who: "理工学部・都市科学部の一部", guess: true, countGuess: true, d: [["chemTheory", "理論"], ["chemInorg", "無機"], ["chemOrg", "有機・高分子"]] },
    seibutsu: { minutes: 75, timeNote: "大学の令和9年度の募集要項では理科は150分で、2科目とみて1科目分の75分にしている（科目数と、生物を選べる学科は確かめきれていない）。", who: "理工学部・都市科学部の一部", guess: true, countGuess: true, d: [["bioCell", "細胞と代謝"], ["bioGene", "遺伝と発生"], ["bioBodyEco", "体のはたらきと生態"]] },
  },
  {
    slug: "hirodai", univ: "広島大学", order: 299,
    butsuri: { minutes: 75, official: "令和7年度", who: "工学部・教育学部・歯学部・医学部など。1科目75分、2科目150分", guess: true, d: [["phyMech", "力学"], ["phyEM", "電磁気"], ["phyWaveHeat", "波動"], ["phyWaveHeat", "熱力学"]] },
    kagaku: { minutes: 75, official: "令和7年度", src: "受験情報サイトの公開情報（2026年度の記述）", who: "工学部・教育学部・歯学部・医学部など。1科目75分、2科目150分", d: [["chemTheory", "理論（実際はダイヤモンドの結晶）"], ["chemInorg", "無機"], ["chemOrg", "有機（実際は構造決定）"], ["chemOrg", "有機・高分子（実際は糖類など）"]] },
    seibutsu: { minutes: 75, official: "令和7年度", who: "教育学部・歯学部・医学部など。1科目75分、2科目150分", guess: true, countGuess: true, d: [["bioGene", "遺伝と発生"], ["bioGene", "遺伝と発生"], ["bioCell", "細胞と代謝"], ["bioBodyEco", "体のはたらきと生態"]] },
  },
  {
    slug: "kanadai", univ: "金沢大学", order: 299,
    eigo: { minutes: 90, official: "令和9年度", who: "人文学類・数物科学類・医学類・文系一括など", d: [["R", "長文読解（設問・解答とも英語が中心）"], ["R", "長文読解（英語で書く問題をふくむ）"], ["E", "英作文"]] },
    butsuri: { minutes: 80, realMinutes: 100, official: "令和9年度", src: "受験情報サイトの公開情報（2026年度の記述）", who: "数物科学類・理工3学類一括など", omit: "光電効果などの大問", d: [["phyMech", "力学（実際は摩擦のあるばね振り子）"], ["phyWaveHeat", "熱（実際は気球と理想気体）"], ["phyMech", "力学（実際は斜面と摩擦）"], ["phyEM", "電磁気（実際は電気回路）"]] },
    kagaku: { minutes: 100, timeNote: "大学の令和9年度の入学者選抜要項の時間割には理科1科目に100分の枠があり、それに合わせている（この学類との対応は確かめきれていない）。", src: "受験情報サイトの公開情報（2026年度の記述）", who: "物質化学類・生命理工学類", d: [["chemInorg", "無機（実際は水素）"], ["chemOrg", "有機（実際は芳香族）"], ["chemTheory", "理論（実際は反応速度と平衡）"], ["chemInorg", "無機（実際は金属の結晶）"], ["chemOrg", "有機・高分子（実際は生体の物質）"]] },
    seibutsu: { minutes: 100, timeNote: "大学の令和9年度の入学者選抜要項の時間割には理科1科目に100分の枠があり、それに合わせている（この学類との対応は確かめきれていない）。", src: "受験情報サイトの公開情報（2026年度の記述）", who: "生命理工学類・地球社会基盤学類", d: [["bioCell", "細胞と代謝（実際は光合成）"], ["bioBodyEco", "体のはたらき・生態（実際は消化と免疫）"], ["bioGene", "遺伝と発生（実際は卵形成と分化）"], ["bioBodyEco", "体のはたらき・生態（実際は植生）"]] },
  },
  // 医学科だけの国立（大問の構成は公開情報で確かめられず目安）
  {
    slug: "asahikawai", univ: "旭川医科大学", order: 398,
    eigo: { minutes: 90, official: "令和8年度", who: "医学部医学科", guess: true, countGuess: true, d: [["R", "長文読解"], ["R", "長文読解"], ["E", "自由英作文"]] },
    ri: { minutes: 120, official: "令和8年度", who: "医学部医学科", guess: true, countGuess: true, d: [["int", "数学Ⅲの微分・積分"], ["prob", "確率"], ["vector", "ベクトル"], ["complex", "複素数平面"]] },
  },
  {
    slug: "hamamatsui", univ: "浜松医科大学", order: 399,
    eigo: { minutes: 90, official: "令和8年度", who: "医学部医学科", guess: true, countGuess: true, d: [["R", "長文読解"], ["R", "長文読解"], ["E", "自由英作文"]] },
    ri: { minutes: 90, official: "令和8年度", who: "医学部医学科", guess: true, countGuess: true, d: [["int", "数学Ⅲの微分・積分"], ["prob", "確率"], ["vector", "ベクトル"], ["complex", "複素数平面"]] },
    butsuri: { minutes: 60, official: "令和8年度", who: "医学部医学科。2科目120分の1科目分", guess: true, countGuess: true, d: [["phyMech", "力学"], ["phyEM", "電磁気"], ["phyWaveHeat", "波動・熱力学"]] },
    kagaku: { minutes: 60, official: "令和8年度", who: "医学部医学科。2科目120分の1科目分", guess: true, countGuess: true, d: [["chemTheory", "理論"], ["chemInorg", "無機"], ["chemOrg", "有機・高分子"]] },
    seibutsu: { minutes: 60, official: "令和8年度", who: "医学部医学科。2科目120分の1科目分", guess: true, countGuess: true, d: [["bioCell", "細胞と代謝"], ["bioGene", "遺伝と発生"], ["bioBodyEco", "体のはたらきと生態"]] },
  },
  {
    slug: "shigai", univ: "滋賀医科大学", order: 399,
    eigo: { minutes: 90, official: "令和9年度", who: "医学部医学科", guess: true, countGuess: true, d: [["R", "長文読解"], ["R", "長文読解"], ["E", "自由英作文"]] },
    ri: { minutes: 120, official: "令和9年度", who: "医学部医学科", guess: true, countGuess: true, d: [["int", "数学Ⅲの微分・積分"], ["prob", "確率"], ["vector", "ベクトル"], ["complex", "複素数平面"]] },
    butsuri: { minutes: 75, official: "令和9年度", who: "医学部医学科。2科目150分の1科目分", guess: true, countGuess: true, d: [["phyMech", "力学"], ["phyEM", "電磁気"], ["phyWaveHeat", "波動・熱力学"]] },
    kagaku: { minutes: 75, official: "令和9年度", who: "医学部医学科。2科目150分の1科目分", guess: true, countGuess: true, d: [["chemTheory", "理論"], ["chemInorg", "無機"], ["chemOrg", "有機・高分子"]] },
    seibutsu: { minutes: 75, official: "令和9年度", who: "医学部医学科。2科目150分の1科目分", guess: true, countGuess: true, d: [["bioCell", "細胞と代謝"], ["bioGene", "遺伝と発生"], ["bioBodyEco", "体のはたらきと生態"]] },
  },
  // 商科・教育の国立（大問の構成は公開情報で確かめられず目安）
  {
    slug: "otaru", univ: "小樽商科大学", order: 397,
    eigo: { minutes: 100, official: "令和8年度", who: "商学部昼間コース", guess: true, countGuess: true, d: [["R", "長文読解"], ["R", "長文読解（英語による説明）"], ["K", "対話文"], ["E", "グラフを使った英作文"]] },
    bun: { minutes: 100, official: "令和8年度", who: "商学部昼間コース。試験のときに選ぶ第一群", guess: true, countGuess: true, d: [["calc", "微分・積分"], ["seq", "数列"], ["vector", "ベクトル"], ["prob", "確率"]] },
    ri: { minutes: 100, official: "令和8年度", who: "商学部昼間コース。試験のときに選ぶ第二群", guess: true, countGuess: true, d: [["int", "数学Ⅲの積分法"], ["diff", "微分法"], ["limit", "極限"], ["vector", "ベクトル"]] },
  },
  {
    slug: "aichikyoiku", univ: "愛知教育大学", order: 399,
    eigo: { minutes: 120, official: "令和8年度", who: "英語専修", guess: true, countGuess: true, d: [["R", "長文読解"], ["R", "長文読解"], ["E", "自由英作文"]] },
    ri: { minutes: 120, official: "令和8年度", who: "算数・数学専修、数学専修、ICT活用支援専修", guess: true, countGuess: true, d: [["int", "数学Ⅲの微分・積分"], ["prob", "確率"], ["vector", "ベクトル"], ["complex", "複素数平面"]] },
    butsuri: { minutes: 120, official: "令和8年度", who: "理科専修", guess: true, countGuess: true, d: [["phyMech", "力学"], ["phyMech", "力学"], ["phyEM", "電磁気"], ["phyWaveHeat", "熱力学・波動"]] },
  },
  {
    slug: "osakakyoiku", univ: "大阪教育大学", order: 399,
    eigo: { minutes: 120, official: "令和8年度", who: "国際協働英語コース", guess: true, countGuess: true, d: [["R", "長文読解"], ["R", "長文読解"], ["E", "自由英作文"]] },
    ri: { minutes: 120, official: "令和8年度", who: "数学教育コース", guess: true, countGuess: true, d: [["int", "数学Ⅲの微分・積分"], ["prob", "確率"], ["vector", "ベクトル"], ["complex", "複素数平面"]] },
  },
  {
    slug: "hokkyodai", univ: "北海道教育大学", order: 397,
    eigo: { minutes: 90, official: "令和8年度", who: "札幌校・旭川校・釧路校の教科試験がある専攻", guess: true, countGuess: true, d: [["R", "長文読解"], ["R", "長文読解"], ["E", "自由英作文"]] },
    bun: { minutes: 90, official: "令和8年度", who: "札幌校・旭川校・釧路校の教科試験がある専攻", guess: true, countGuess: true, d: [["calc", "数学Ⅱの微分・積分"], ["prob", "場合の数・確率"], ["vector", "ベクトル"]] },
  },
  {
    slug: "kyokyo", univ: "京都教育大学", order: 399,
    eigo: { minutes: 90, official: "令和8年度", who: "英語領域専攻", guess: true, countGuess: true, d: [["R", "長文読解"], ["R", "長文読解"], ["E", "自由英作文"]] },
    ri: { minutes: 120, official: "令和8年度", who: "数学領域専攻", guess: true, countGuess: true, d: [["int", "数学Ⅲの微分・積分"], ["prob", "確率"], ["vector", "ベクトル"], ["complex", "複素数平面"]] },
    butsuri: { minutes: 100, official: "令和8年度", who: "数学領域・理科領域・技術領域の専攻。4科目から1科目", guess: true, countGuess: true, d: [["phyMech", "力学"], ["phyEM", "電磁気"], ["phyWaveHeat", "波動・熱力学"]] },
    kagaku: { minutes: 100, official: "令和8年度", who: "数学領域・理科領域・技術領域の専攻。4科目から1科目", guess: true, countGuess: true, d: [["chemTheory", "理論"], ["chemTheory", "理論"], ["chemInorg", "無機"], ["chemOrg", "有機・高分子"]] },
    seibutsu: { minutes: 100, official: "令和8年度", who: "数学領域・理科領域・技術領域の専攻。4科目から1科目", guess: true, countGuess: true, d: [["bioCell", "細胞と代謝"], ["bioGene", "遺伝と発生"], ["bioBodyEco", "体のはたらきと生態"]] },
  },
  {
    slug: "fukkyo", univ: "福岡教育大学", order: 399,
    eigo: { minutes: 80, realMinutes: 100, official: "令和8年度", who: "中等教育の英語専攻", guess: true, countGuess: true, omit: "リスニング", d: [["R", "長文読解"], ["R", "長文読解"], ["E", "自由英作文"]] },
    ri: { minutes: 120, timeNote: "大学の令和8年度の募集要項の時間割には、数学に100分と120分の枠があり、120分に合わせている（課程との対応は確かめきれていない）。", who: "中等教育の数学専攻、初等教育の理数教育プログラム", guess: true, countGuess: true, d: [["int", "数学Ⅲの微分・積分"], ["prob", "確率"], ["vector", "ベクトル"], ["complex", "複素数平面"]] },
    butsuri: { minutes: 80, official: "令和8年度", who: "中等教育の理科専攻、初等教育の理数教育プログラム。4科目から1科目", guess: true, countGuess: true, d: [["phyMech", "力学"], ["phyEM", "電磁気"], ["phyWaveHeat", "波動・熱力学"]] },
    kagaku: { minutes: 80, official: "令和8年度", who: "中等教育の理科専攻、初等教育の理数教育プログラム。4科目から1科目", guess: true, countGuess: true, d: [["chemTheory", "理論"], ["chemInorg", "無機"], ["chemOrg", "有機・高分子"]] },
    seibutsu: { minutes: 80, official: "令和8年度", who: "中等教育の理科専攻、初等教育の理数教育プログラム。4科目から1科目", guess: true, countGuess: true, d: [["bioCell", "細胞と代謝"], ["bioGene", "遺伝と発生"], ["bioBodyEco", "体のはたらきと生態"]] },
  },
];

/** 一覧の並び（北から南）に使う大学の名前 */
export const KOKURITSU47_UNIVS = U.map((u) => u.univ);

const NOTE = "正確な時間・配点・出題は年度と学部でちがうので、大学の募集要項で確かめてください";

function build<K extends string>(u: Univ, kamoku: UnivExam["kamoku"], key: string, order: number, s: Sub<K>, parts: Record<K, readonly string[]>, points: (k: K) => number, groups: string[], label: string): UnivExam {
  const chunks = split(s.d.map(([k]) => k), parts);
  // 長文読解は、部品によって小問が5問の節と6問の節があるので、5問にそろえる（そろえないと、6問を求める大問に5問の節が当たって組めない）
  const daimon: PartDaimon[] = s.d.map(([k, title], i) => ({ title: `第${i + 1}問　${title}`, points: points(k), parts: chunks[i], ...(k === "R" ? { count: [5, 5] as [number, number] } : {}) }));
  const official = s.timeNote ? s.timeNote : s.official ? `試験時間は大学の${s.official}一般選抜の学生募集要項で確かめた。` : "試験時間は大学の募集要項ではまだ確かめていない。";
  const guess = s.countGuess ? "大問の数と分野は公開情報で確かめられなかったので、よく出る構成の目安にしている。" : s.guess ? "大問ごとの分野は公開情報で確かめられなかったので、よく出る構成にしている。" : "";
  const omit = s.omit ? `${s.omit}は、この型では出していない。` : "";
  return fromParts({
    key,
    univ: u.univ,
    kamoku,
    tier: "国公立",
    order,
    basis: `${s.nittei ?? "前期日程"}の個別学力検査「${label}」（${s.who}。${s.realMinutes ?? s.minutes}分・大問${s.d.length + (s.omit ? (s.omitN ?? 1) : 0)}題${s.countGuess ? "は目安" : ""}）${s.countGuess ? "を想定した型。" : `の傾向を、${s.src ?? "受験情報サイトの公開情報"}から参考にした。`}${official}${guess}${omit}大問の中身は旧帝大・神戸大の型と共通の部品で、難しさは実際よりやや高めのことがある。満点はこの型のための目安。${NOTE}`,
    format: `${s.minutes}分・大問${s.d.length}題${s.countGuess ? "（大問の数は目安）" : ""}。${s.d.map(([, t]) => t.replace(/（.*?）/g, "")).join("、")}。${s.omit ? `（${s.omit}はふくまない）` : ""}`,
    minutes: s.minutes,
    groups,
    daimon,
  });
}

/** 47都道府県へ広げる分の大学別型 */
export const KOKURITSU47_EXAMS: UnivExam[] = U.flatMap((u) => {
  const out: UnivExam[] = [];
  if (u.eigo) out.push(build(u, "英語", `${u.slug}-eigo`, u.order, u.eigo, E_PARTS, (k) => E_POINTS[k], ["語彙", "文法", "技能"], "英語"));
  if (u.bun) out.push(build(u, "数学（文系）", `${u.slug}-sugaku-bun`, u.order + 100, u.bun, B_PARTS, () => 50, ["数学Ⅰ", "数学A", "数学Ⅱ", "数学B", "数学C"], "数学（数学Ⅲをふくまない）"));
  if (u.ri) out.push(build(u, "数学（理系）", `${u.slug}-sugaku-ri`, u.order + 200, u.ri, R_PARTS, () => 50, ["数学Ⅰ", "数学A", "数学Ⅱ", "数学B", "数学Ⅲ", "数学C"], "数学（数学Ⅲをふくむ）"));
  const SCI_POINTS = (k: S) => (k === "phyWaveHeat" || k === "chemInorg" || k === "bioGene" ? 30 : 35);
  if (u.butsuri) out.push(build(u, "物理", `${u.slug}-butsuri`, u.order + 300, u.butsuri, S_PARTS, SCI_POINTS, ["物理基礎", "物理"], "物理"));
  if (u.kagaku) out.push(build(u, "化学", `${u.slug}-kagaku`, u.order + 300, u.kagaku, S_PARTS, SCI_POINTS, ["化学基礎", "化学"], "化学"));
  if (u.seibutsu) out.push(build(u, "生物", `${u.slug}-seibutsu`, u.order + 300, u.seibutsu, S_PARTS, SCI_POINTS, ["生物基礎", "生物"], "生物"));
  return out;
});
