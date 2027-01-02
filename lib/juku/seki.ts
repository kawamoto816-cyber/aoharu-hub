// 「コースの席で、できること」（app/juku/course/seki/page.tsx）の中身（2027-01-02）。
// ページと点検（scripts/check-juku-shiryo.ts）の両方から読むので、ここに置く。
// 書き方の決まり：事実だけ。合格・成績は約束しない。値段は、ここには書かない（ページが lib/team-pass/pricing.ts から読む）。
// 席ごとのちがいの表は、席の決まり（lib/team-pass/seats.ts）から作る。表だけが、じっさいの動きとずれないように。

import { TRIAL, TRIAL_LINE } from "@/lib/donyu/content";
import { SEAT_KEYS, SEATS, type SeatKey } from "@/lib/team-pass/pricing";
import { coversCourse, coversKyoka, coversSogo } from "@/lib/team-pass/seats";
import { COURSE_NAME, COURSE_TOTAL, SOGO_STAGES, SOGO_TOTAL } from "./course";
import { TEACHER_CARDS } from "./course-teacher";
import { KOKO_NAME, KOKO_STAGES, KOKO_TOTAL } from "./koko-course";
import { KYOTSU_NAME, KYOTSU_STAGES, KYOTSU_TOTAL } from "./kyotsu-course";

/** 先生カードの数（3つのコースの合計。どのコースも、回ごとに1枚） */
export const SEKI_CARD_TOTAL = Object.keys(TEACHER_CARDS).length + KOKO_TOTAL + KYOTSU_TOTAL;

/** コースの席で、先生ができること（6つ） */
export const SEKI_DOES: { t: string; d: string }[] = [
  { t: "コースの名簿で、きょう見る生徒が分かる", d: "生徒ごとの「つぎの回」と、目安の日からのおくれが出ます。「チェックまち・おくれ・7日以上止まっている」の人数が、いちばん上に出ます。" },
  { t: "回ごとの先生カードのとおりに、確かめる", d: `ねらい・チェック表の3つ・聞くこと（そのまま読めます）・つまずきと声かけ・次に直す1点。3つのコースで、全${SEKI_CARD_TOTAL}回ぶんあります。` },
  {
    t: "出願の締切・入試の日から、逆算する",
    d: "先生が日付を入れると、その生徒の回の並びと、回ごとの目安の日が決まります。総合型選抜・推薦対策コースは入試方式を、公立高校対策・共通テスト対策コースは進め方（じっくり・標準・直前。日数からのおまかせもできます）をえらびます。",
  },
  { t: "先生のチェックが、生徒の画面にも出る", d: "チェック表に「できた・もう少し・まだ」の印をつけ、次に直す1点をえらぶと、生徒の回のページにも出ます。" },
  { t: "模試の点と、単元模試の記録が、名簿に出る", d: "公立高校対策コースと共通テスト対策コースでは、科目ごとの点の動きと、6割にとどかない単元が出ます。その単元を、ボタン1つで課題に出せます。" },
  { t: "保護者の方にわたす1枚を、印刷する", d: "回の並びと、終わった回、その回でできあがるものを、A4 1枚に。名前と「先生から」は、紙の上で直せます。" },
];

/** 使えるコース（しおり＝先生が読むページ。home＝生徒のページ） */
export const SEKI_COURSES: { key: "sogo" | "koko" | "kyotsu"; name: string; who: string; text: string; href: string; home: string }[] = [
  {
    key: "sogo",
    name: `${COURSE_NAME}（幹${SOGO_TOTAL}回＋枝${COURSE_TOTAL - SOGO_TOTAL}回）`,
    who: "高校生（総合型選抜・学校推薦型選抜）",
    text: `${SOGO_STAGES.map((s) => s.name).join(" → ")}。入試方式と出願の締切から、回の並びが決まります。`,
    href: "/juku/course/sogo",
    home: "/juku/home/sogo",
  },
  {
    key: "koko",
    name: `${KOKO_NAME}（全${KOKO_TOTAL}回）`,
    who: "中学3年生（公立高校入試）",
    text: `${KOKO_STAGES.map((s) => s.name).join(" → ")}。5教科の模試・県の型の模試・過去問・単元の授業を、入試の日から逆算してならべています。`,
    href: "/juku/course/koko",
    home: "/juku/home/koko",
  },
  {
    key: "kyotsu",
    name: `${KYOTSU_NAME}（全${KYOTSU_TOTAL}回）`,
    who: "高校生（大学入学共通テスト）",
    text: `${KYOTSU_STAGES.map((s) => s.name).join(" → ")}。共通テストの形の模試・過去問・高校の単元の授業。理科と地理歴史・公民は、受ける科目だけを進めます。`,
    href: "/juku/course/kyotsu",
    home: "/juku/home/kyotsu",
  },
];

const each = (f: (k: SeatKey) => string) => Object.fromEntries(SEAT_KEYS.map((k) => [k, f(k)])) as Record<SeatKey, string>;
export const SEKI_YES = "◯";
export const SEKI_NO = "—";
const mark = (b: boolean) => (b ? SEKI_YES : SEKI_NO);

/**
 * 席ごとに、できること（◯＝できる。—＝その席では、できない。文字＝その中身）。
 * 生徒のページの回と教材は、席がなくても開ける。席でちがうのは、「終わった」の印が、その人のアカウントに残るか（app/api/juku/course/route.ts）。
 */
export const SEKI_MATRIX: { key: string; what: string; cells: Record<SeatKey, string> }[] = [
  { key: "rec-kyoka", what: "先生のページに、教科の記録（単元・単元模試・模試の得点）が出る", cells: each((k) => mark(coversKyoka(k))) },
  { key: "rec-sogo", what: "先生のページに、総合型選抜の記録（添削・面接練習を使った日と回数）が出る", cells: each((k) => mark(coversSogo(k))) },
  { key: "ai-kyoka", what: "教科のAIの回数がふえる", cells: each((k) => mark(coversKyoka(k))) },
  { key: "ai-sogo", what: "志望理由書・小論文の添削、面接練習などのAIを、回数の制限なく使える", cells: each((k) => mark(coversSogo(k))) },
  {
    key: "home",
    what: "生徒のページで進めたコースの回の、「終わった」の印が、生徒さんのアカウントに残る",
    cells: each((k) => (coversKyoka(k) && coversSogo(k) ? "3つとも" : coversKyoka(k) ? "公立高校・共通テスト" : "総合型選抜・推薦")),
  },
  { key: "course", what: "コースの名簿・先生カードの全部・逆算・先生のチェック・保護者の方にわたす1枚", cells: each((k) => mark(coversCourse(k))) },
];

/** はじめ方 */
export const SEKI_STEPS: { t: string; d: string }[] = [
  { t: `まず、${TRIAL.days}日間の無料お試し`, d: `${TRIAL_LINE}。すべての機能（${SEATS.course.name}と同じ中身）を使えます。お支払いの登録は要らず、期限のあとに請求することもありません。` },
  { t: "本契約で、席の数を決める", d: `席は、生徒さんごとにえらべます。受験の学年の生徒さんだけを${SEATS.course.name}にして、ほかの生徒さんは${SEATS.kyoka.name}、という組み合わせもできます。` },
  { t: "ダッシュボードで、席を割り当てる", d: `先生用ダッシュボードの「席の割り当て」で、だれが${SEATS.course.name}かを決めます。あとから変えられます。` },
  { t: "コースの名簿で、日付を入れる", d: "コースのタブをえらび、出願の締切・入試の日を入れると、回の並びと目安の日が出ます。あとは、回ごとの先生カードのとおりに進めます。" },
];

export const SEKI_FAQ: { q: string; a: string }[] = [
  { q: `${SEATS.course.name}は、生徒全員ぶんが要りますか？`, a: `いいえ。席は、生徒さんごとにえらべます。コースの名簿と先生カードを使いたい生徒さん（たとえば、受験の学年）だけを、${SEATS.course.name}にできます。` },
  {
    q: `${SEATS.kyoka.name}でも、コースは使えますか？`,
    a: `${KOKO_NAME}と${KYOTSU_NAME}の、回の並び・教材・模試は、${SEATS.kyoka.name}の生徒さんも、生徒のページで使えます。コースの名簿・先生カードの全部・逆算・先生のチェックは、${SEATS.course.name}で使えます。`,
  },
  {
    q: "先生は、総合型選抜や入試の指導の経験が要りますか？",
    a: "先生カードに、その回で見ること・聞くこと・声のかけ方を書いてあります。入試の決まり（日にち・配点・要る科目）は、アプリでは決めつけず、募集要項や教育委員会・大学入試センターの資料を、生徒さんと一緒に開く進め方にしています。",
  },
  { q: "とちゅうで、席を変えられますか？", a: "はい。だれがどの席かは、ダッシュボードの「席の割り当て」で、いつでも変えられます。席の数と種類は、契約のページで変えられます（料金は、次のお支払い日から変わります）。" },
];
