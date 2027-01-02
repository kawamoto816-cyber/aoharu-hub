// 教室版「共通テスト対策コース」（2027-01-02 じゅんさん：「共通テスト対策コースと公立高校対策コースもアプリ化できますか？」→ 公立高校のつぎに）。
// いまある教材（共通テストの形の模試・過去問チャレンジ・直前チェック・高校の単元・英単語や古文単語・まちがいノート）を、
// 試験の日から逆算した全23回にならべたもの。新しい問題は作らない。純粋な値と関数だけ（サーバーとブラウザの両方で使う）。
//
// 席の決まり（公立高校対策コースと同じ。2027-01-02 じゅんさん「提案通りコースの席でOKです」）：
//   ・回の並び・教材・模試（生徒のページ）… 教科の記録が出る席の人（教科の席・両方の席・コースの席・先生・席の種類がないコード）
//   ・先生のしくみ（コースの名簿・先生カード・試験の日からの逆算・先生のチェック）… コースの席だけ（席の種類がないコードは全員）
// 書き方の決まり：
//   ・試験の事実（日にち・時間割・配点・要る科目）は、ここに書かない。「大学入試センターの発表と、受ける大学の募集要項で確かめる」と書く。
//   ・アプリの模試の点は、本番の点や合格の目安と同じではない（点の動きと、落とした単元を見るために使う）。
//   ・合格・成績は約束しない。生徒の画面に、値段・席の名前は出さない。
//   ・大学別模試（第22・23回でつなぐ）の結果には、A〜E の判定が出る（lib/exam/judge.ts。その型での得点率の目安で、合格の可能性を示すものではない）。
//     だから「アプリは合格の目安を出さない」とは書かない。書くのは「自己採点から、合格の見こみは出さない」と、A〜E の読み方。
//   ・個人むけの「共通テスト 直前コース」（/station/course/kyotsu）は、有料の案内が出るので、ここからはつながない。
// 進め方の型と、試験の日からの逆算は lib/juku/kyotsu-plan.ts（軽い。ブラウザの部品からも読む）。先生カードは lib/juku/kyotsu-teacher.ts。
// 点検は scripts/check-juku-kyotsu.ts。

import { examPlayHref } from "@/lib/exam/href";
import { SERIES } from "@/lib/exam/series";

export const KYOTSU_NAME = "共通テスト対策コース";

export interface KyotsuLink {
  label: string;
  href: string;
}

/** 受ける科目だけを、えらんで開くもの（理科・地理歴史・公民） */
export interface KyotsuPick {
  label: string;
  links: KyotsuLink[];
}

export interface KyotsuSession {
  no: number;
  title: string;
  /** この回ですること（1〜2文） */
  summary: string;
  /** 1 読む・知る */
  read: KyotsuLink[];
  /** 2 解く・やってみる：すること */
  doText: string;
  /** 2 で開くもの */
  doLinks: KyotsuLink[];
  /** 2 で、受ける科目だけをえらんで開くもの */
  picks?: KyotsuPick[];
  /** 2 にかかる時間の目安（模試・過去問の回。無ければ、1回分の進め方の「40分」） */
  time?: string;
  /** 土台の回：単元のまとまり（「教科の鍵:まとまりの名前」。高校の地図 lib/school のもの）。回のページに、単元の一覧を出す */
  groups?: string[];
  /** この回で残るもの */
  make: string;
  /** 先生へ：この回で見ること（1行） */
  teacher: string;
}

export interface KyotsuStage {
  no: number;
  name: string;
  aim: string;
  color: string;
  sessions: KyotsuSession[];
}

/**
 * 共通テスト模試の型（鍵・名前・時間）。lib/exam/modes.ts の共通テスト型と同じ値を、ここにも書いてある
 * （modes.ts は重いので、ブラウザに届くこのファイルからは読まない。点検 scripts/check-juku-kyotsu.ts が、同じかを確かめる）。
 *   kind … main＝国語・数学・英語・情報Ⅰ／rika＝理科／chikou＝地理歴史・公民
 */
export const KYOTSU_MOSHI: { key: string; name: string; minutes: number; kind: "main" | "rika" | "chikou" }[] = [
  { key: "kokugo", name: "国語", minutes: 90, kind: "main" },
  { key: "math1a", name: "数学Ⅰ・A", minutes: 70, kind: "main" },
  { key: "math2bc", name: "数学Ⅱ・B・C", minutes: 70, kind: "main" },
  { key: "eng-r", name: "英語リーディング", minutes: 80, kind: "main" },
  { key: "eng-l", name: "英語リスニング", minutes: 30, kind: "main" },
  { key: "joho1", name: "情報Ⅰ", minutes: 60, kind: "main" },
  { key: "phyb", name: "物理基礎", minutes: 30, kind: "rika" },
  { key: "chemb", name: "化学基礎", minutes: 30, kind: "rika" },
  { key: "biob", name: "生物基礎", minutes: 30, kind: "rika" },
  { key: "earthb", name: "地学基礎", minutes: 30, kind: "rika" },
  { key: "phy", name: "物理", minutes: 60, kind: "rika" },
  { key: "chem", name: "化学", minutes: 60, kind: "rika" },
  { key: "bio", name: "生物", minutes: 60, kind: "rika" },
  { key: "earth", name: "地学", minutes: 60, kind: "rika" },
  { key: "geo", name: "地理総合・地理探究", minutes: 60, kind: "chikou" },
  { key: "nihonshi", name: "歴史総合・日本史探究", minutes: 60, kind: "chikou" },
  { key: "sekaishi", name: "歴史総合・世界史探究", minutes: 60, kind: "chikou" },
  { key: "rinri", name: "公共・倫理", minutes: 60, kind: "chikou" },
  { key: "seikei", name: "公共・政治経済", minutes: 60, kind: "chikou" },
  { key: "sogo-geo-hist", name: "地理総合＋歴史総合", minutes: 60, kind: "chikou" },
  { key: "sogo-geo-kokyo", name: "地理総合＋公共", minutes: 60, kind: "chikou" },
  { key: "sogo-hist-kokyo", name: "歴史総合＋公共", minutes: 60, kind: "chikou" },
];

/** 共通テスト模試の、第n回の1つの型（同じ回は、だれが解いても同じ問題） */
const one = (n: number, key: string): KyotsuLink => {
  const m = KYOTSU_MOSHI.find((x) => x.key === key);
  if (!m) throw new Error(`共通テスト模試の型が無い: ${key}`);
  return { label: `第${n}回　${m.name}（${m.minutes}分）`, href: examPlayHref("kyotsu", { subject: key }, SERIES.kyotsu.seedOf(n)) };
};
const moshi = (n: number, keys: string[]): KyotsuLink[] => keys.map((k) => one(n, k));
/** 受ける科目だけをえらぶ、理科と地理歴史・公民（第n回） */
const picks = (n: number): KyotsuPick[] => [
  { label: "理科（受ける科目だけ）", links: KYOTSU_MOSHI.filter((m) => m.kind === "rika").map((m) => one(n, m.key)) },
  { label: "地理歴史・公民（受ける科目だけ）", links: KYOTSU_MOSHI.filter((m) => m.kind === "chikou").map((m) => one(n, m.key)) },
];
const MAIN = ["kokugo", "math1a", "math2bc", "eng-r", "eng-l", "joho1"];

const L = {
  moshi: { label: "共通テスト模試（マーク式・第1〜6回）", href: "/learn/kyotsu-moshi" },
  kakomon: { label: "過去問チャレンジ（本物の共通テストを、公式の正解と配点で採点）", href: "/learn/kakomon" },
  chokuzen: { label: "共通テスト 直前チェック（科目ごとの要点と、まちがえやすい所）", href: "/learn/kyotsu-chokuzen" },
  note: { label: "まちがいノート", href: "/learn/note" },
  saka: { label: "さかのぼり（前の学年の単元にもどる）", href: "/learn/sakanobori" },
  ichimon: { label: "まとめと一問一答テスト", href: "/learn/matome" },
  maker: { label: "範囲テストメーカー（単元をえらんで、確認テストを印刷）", href: "/learn/test-maker" },
  himekuri: { label: "日めくりカウントダウンメーカー", href: "/learn/himekuri" },
  eitango: { label: "英単語2000", href: "/learn/eitango" },
  jukugo: { label: "英熟語500", href: "/learn/jukugo" },
  eibunpo: { label: "高校英文法（ポイントと4択ドリル）", href: "/learn/eibunpo-ko" },
  eigo: { label: "高校英語の語彙と技能（ポイントと4択ドリル）", href: "/learn/eigo-ko" },
  kokugo: { label: "高校国語（ポイントと4択ドリル）", href: "/learn/kokugo-ko" },
  kobuntango: { label: "古文単語300", href: "/learn/kobun-tango" },
  kobun: { label: "古文（ポイントと4択ドリル）", href: "/learn/kobun" },
  kanbun: { label: "漢文（ポイントと4択ドリル）", href: "/learn/kanbun" },
  sugaku: { label: "高校数学の図形・データ・証明（ポイントと4択ドリル）", href: "/learn/sugaku-ko" },
  rika: { label: "高校理科の重要語句（4択・一問一答）", href: "/learn/ko-rika" },
  keisan: { label: "高校物理・化学の計算（ポイントと4択ドリル）", href: "/learn/rika-keisan" },
  chireki: { label: "高校地理歴史の重要語句（4択・一問一答）", href: "/learn/ko-chireki" },
  komin: { label: "高校公民の重要語句（4択・一問一答）", href: "/learn/ko-komin" },
  joho: { label: "高校情報の重要語句（4択・一問一答）", href: "/learn/ko-joho" },
  johoEnshu: { label: "高校情報の演習（ポイントと4択ドリル）", href: "/learn/joho-enshu" },
  daigaku: { label: "大学別模試（大学ごとの出題の形に寄せた模試）", href: "/learn/daigaku-moshi" },
  niji: { label: "国公立大学の2次試験の過去問チャレンジ", href: "/learn/niji" },
  g4shukan: { label: "記事：共通テスト直前の4週間にやること", href: "/guide/kyotsu-chokuzen-4shukan" },
  gJukenhyo: { label: "記事：共通テスト2027の受験票（いつから・印刷のしかた）", href: "/guide/kyotsu-jukenhyo-2027" },
  gMochimono: { label: "記事：共通テスト2027の持ち物と時間割", href: "/guide/kyotsu-mochimono-jikanwari-2027" },
  gFukushu: { label: "記事：復習は、いつやるのがいい？", href: "/guide/fukushu-itsu-hi-o-akete" },
  gNiji: { label: "記事：共通テスト後〜2次試験の小論文・面接 練習メニュー", href: "/guide/niji-shoronbun-mensetsu-menu" },
} satisfies Record<string, KyotsuLink>;

/** 土台の回（第5〜13回）の、共通の進め方 */
const DODAI_DO = "下の単元のうち、模試で落とした大問の単元と、自信のない単元から始めます。授業を読み、練習を解き、単元模試で6割をこえたら、次の単元へ進みます。全部をやる必要はありません。受けない科目は、とばします。";
const DODAI_MAKE = "単元模試で6割をこえた単元（2つ以上）";
const DODAI_TEACHER = "進めた単元の、単元模試の点を見ます。6割にとどかない単元は、授業のどこで止まったかを聞きます。";

export const KYOTSU_STAGES: KyotsuStage[] = [
  {
    no: 1,
    name: "いまの場所を知る",
    aim: "受ける科目を確かめ、模試でいまの点を知って、作戦を立てます。",
    color: "#1533B8",
    sessions: [
      {
        no: 1,
        title: "共通テストを知って、受ける科目と目標を決める",
        summary: "受ける大学の募集要項で、共通テストで要る教科・科目を確かめて、目標を決めます。",
        read: [L.moshi, L.kakomon],
        doText: "受ける大学（学部・方式）の募集要項を開いて、共通テストで要る教科・科目と配点を確かめ、ノートに書きます。試験の日にちと時間割は、大学入試センターの発表で確かめます。科目ごとの目標点を、先生と相談して決めます。",
        doLinks: [],
        make: "受ける科目の一覧と、科目ごとの目標点を書いたメモ",
        teacher: "受ける科目を、生徒が募集要項で確かめたかを見ます。要る科目と配点は、大学・学部・年度でちがうので、先生も募集要項で確かめてください。",
      },
      {
        no: 2,
        title: "模試①　国語・数学",
        summary: "共通テストの形の模試（第1回）で、国語と数学を解きます。いまの点を知るための回です。",
        read: [L.moshi],
        doText: "時間を計って、とちゅうで答えを見ずに解きます。1日で全部を解かなくてもかまいません。受けない科目は、とばします。終わったら、科目ごとの点をノートに書きます。",
        doLinks: moshi(1, ["kokugo", "math1a", "math2bc"]),
        time: "70〜90分×科目",
        make: "国語・数学の点（第1回）",
        teacher: "時間を計って解いたかを見ます。点の高い低いではなく、落とした大問を一緒に見ます。",
      },
      {
        no: 3,
        title: "模試②　英語・情報Ⅰ・理科・地理歴史・公民",
        summary: "模試の第1回の、のこりの科目を解きます。理科と地理歴史・公民は、受ける科目だけです。",
        read: [L.moshi],
        doText: "英語は、リーディングとリスニングの両方を解きます。リスニングは、端末の読み上げの音声で流れます（イヤホンがおすすめです）。理科と地理歴史・公民は、受ける科目をえらんで解きます。終わったら、科目ごとの点をノートに書きます。",
        doLinks: moshi(1, ["eng-r", "eng-l", "joho1"]),
        picks: picks(1),
        time: "30〜80分×科目",
        make: "受ける科目ぜんぶの点（第1回）",
        teacher: "受ける科目を、ぜんぶ解いたかを見ます。リスニングを、とばしていないかも確かめます。",
      },
      {
        no: 4,
        title: "作戦を立てる",
        summary: "第1回の点から、力を入れる科目と、先に直す単元を決めます。",
        read: [L.note, L.saka, L.gFukushu],
        doText: "目標との差がいちばん大きい科目を、1つえらびます（配点の大きい科目から考えます）。その科目で落とした大問から、先に直す単元を3つ決めて、ノートに書きます。",
        doLinks: [],
        make: "力を入れる科目1つと、先に直す単元3つ",
        teacher: "えらんだ単元が、落とした大問とつながっているかを見ます。単元は、3つまでにしぼります。",
      },
    ],
  },
  {
    no: 2,
    name: "土台をつくる",
    aim: "科目ごとに、「授業を読む → 練習 → 単元模試で6割」の順で、落とした単元を直します。",
    color: "#0F7B5F",
    sessions: [
      { no: 5, title: "英語①　語彙と文法", summary: "単語・熟語と、高校の文法の単元を確かめます。", read: [L.eitango, L.jukugo, L.eibunpo], doText: DODAI_DO, doLinks: [], groups: ["english:語彙", "english:文法"], make: DODAI_MAKE, teacher: DODAI_TEACHER },
      { no: 6, title: "数学①　数学Ⅰ・A", summary: "数と式・二次関数・図形と計量・データの分析・場合の数と確率などの単元を確かめます。", read: [L.sugaku], doText: DODAI_DO, doLinks: [], groups: ["math:数学Ⅰ", "math:数学A"], make: DODAI_MAKE, teacher: DODAI_TEACHER },
      { no: 7, title: "国語①　現代文", summary: "評論・小説・実用的な文章の読み方の単元を確かめます。", read: [L.kokugo], doText: DODAI_DO, doLinks: [], groups: ["kokugo:現代の国語", "kokugo:論理国語", "kokugo:文学国語"], make: DODAI_MAKE, teacher: DODAI_TEACHER },
      { no: 8, title: "数学②　数学Ⅱ・B・C", summary: "三角関数・指数と対数・微分と積分・数列・統計・ベクトルなどの単元を確かめます。", read: [L.sugaku], doText: DODAI_DO, doLinks: [], groups: ["math:数学Ⅱ", "math:数学B", "math:数学C"], make: DODAI_MAKE, teacher: DODAI_TEACHER },
      { no: 9, title: "英語②　リーディングとリスニング", summary: "長文を読む・聞きとる技能の単元を確かめます。", read: [L.eigo, L.eitango], doText: DODAI_DO, doLinks: [], groups: ["english:技能"], make: DODAI_MAKE, teacher: DODAI_TEACHER },
      { no: 10, title: "国語②　古文・漢文", summary: "古文単語・古典文法と、漢文の句法の単元を確かめます。", read: [L.kobuntango, L.kobun, L.kanbun], doText: DODAI_DO, doLinks: [], groups: ["kokugo:言語文化", "kokugo:古典探究"], make: DODAI_MAKE, teacher: DODAI_TEACHER },
      {
        no: 11,
        title: "理科（受ける科目）",
        summary: "受ける理科の科目の単元を確かめます。",
        read: [L.rika, L.keisan],
        doText: DODAI_DO,
        doLinks: [],
        groups: ["science:物理基礎", "science:化学基礎", "science:生物基礎", "science:地学基礎", "science:物理", "science:化学", "science:生物", "science:地学"],
        make: DODAI_MAKE,
        teacher: DODAI_TEACHER,
      },
      {
        no: 12,
        title: "地理歴史・公民（受ける科目）",
        summary: "受ける地理歴史・公民の科目の単元を確かめます。",
        read: [L.chireki, L.komin],
        doText: DODAI_DO,
        doLinks: [],
        groups: ["geohist:地理総合", "geohist:地理探究", "geohist:歴史総合", "geohist:日本史探究", "geohist:世界史探究", "civics:公共", "civics:倫理", "civics:政治・経済"],
        make: DODAI_MAKE,
        teacher: DODAI_TEACHER,
      },
      { no: 13, title: "情報Ⅰ", summary: "情報Ⅰの単元（情報社会・デジタル化・プログラミング・データの活用など）を確かめます。", read: [L.joho, L.johoEnshu], doText: DODAI_DO, doLinks: [], groups: ["info:情報Ⅰ"], make: DODAI_MAKE, teacher: DODAI_TEACHER },
    ],
  },
  {
    no: 3,
    name: "実戦で点にする",
    aim: "模試と過去問を、時間を計って解き、解き直しで点にします。",
    color: "#B4540A",
    sessions: [
      {
        no: 14,
        title: "模試の2回めと、点の動き",
        summary: "模試の第2回を、受ける科目ぜんぶ解いて、第1回からの点の動きを見ます。",
        read: [L.moshi],
        doText: "第1回と同じように、時間を計って解きます。終わったら、第1回の点とならべて、上がった科目・下がった科目をノートに書きます。",
        doLinks: moshi(2, MAIN),
        picks: picks(2),
        time: "30〜90分×科目",
        make: "受ける科目の点（第2回）と、第1回からの動き",
        teacher: "点の動きを、科目ごとに一緒に見ます。下がった科目は、落とした大問が第1回と同じかを確かめます。",
      },
      {
        no: 15,
        title: "解き直しと、時間の使い方",
        summary: "まちがえた問題を解き直し、科目ごとの時間の使い方を決めます。",
        read: [L.note, L.gFukushu, L.saka],
        doText: "模試でまちがえた問題を、答えを見ずにもう一度解きます。解けなかった問題は、単元の授業にもどります。そのあと、科目ごとに「どの大問から解くか・何分かけるか・見直しに何分のこすか」をノートに書きます。マークのずれを防ぐやり方（大問が終わるたびに、番号を確かめる など）も、1つ決めます。",
        doLinks: [],
        make: "解き直した問題と、科目ごとの時間の使い方のメモ",
        teacher: "解き直しを、答えを見ずにやったかを見ます。時間の使い方は、見直しの時間が入っているかを確かめます。",
      },
      {
        no: 16,
        title: "過去問①　本試験を、時間を計って解く",
        summary: "大学入試センターが公開している本物の問題を、本番と同じ時間で解きます。",
        read: [L.kakomon],
        doText: "過去問チャレンジのページで、いちばん新しい年の本試験をえらびます。問題は、大学入試センターのページで開きます。本番と同じ時間で解いて、マークシートに答えを入れると、公式の正解と配点で採点されます。配点の大きい科目から始めます。",
        doLinks: [L.kakomon],
        time: "本番と同じ時間",
        make: "過去問1年分の、科目ごとの点",
        teacher: "本番と同じ時間で解いたかを見ます。問題は、大学入試センターの公開ページのものを使います。",
      },
      {
        no: 17,
        title: "過去問②と、解き直し",
        summary: "もう1年分の過去問を解き、まちがえた問題を解き直します。",
        read: [L.kakomon, L.note],
        doText: "もう1年分を、同じように解きます。2年分でくり返し落とした大問を見つけて、その単元の授業と単元模試にもどります。",
        doLinks: [L.kakomon, L.ichimon],
        time: "本番と同じ時間",
        make: "過去問2年分の点と、くり返し落とした大問のメモ",
        teacher: "2年分で、同じ大問を落としていないかを一緒に見ます。落としていたら、その単元にもどる日を決めます。",
      },
      {
        no: 18,
        title: "模試の3回めと、最後の弱点しぼり",
        summary: "模試の第3回を解いて、試験までに直す単元を、最後にしぼります。",
        read: [L.moshi],
        doText: "第3回を、本番のつもりで解きます。終わったら、試験までに直す単元を3つまでにしぼって、ノートに書きます。",
        doLinks: moshi(3, MAIN),
        picks: picks(3),
        time: "30〜90分×科目",
        make: "受ける科目の点（第3回）と、最後に直す単元（3つまで）",
        teacher: "最後に直す単元が、3つまでにしぼれているかを見ます。新しい単元に広げないように、声をかけます。",
      },
    ],
  },
  {
    no: 4,
    name: "直前と当日",
    aim: "新しいことを広げずに、取れる問題を確かめて、2日間の試験をむかえます。",
    color: "#7A3FB0",
    sessions: [
      {
        no: 19,
        title: "新しいことをやめて、取れる問題を確かめる",
        summary: "試験の前は、新しい問題集に手を出さず、これまで解いた問題と要点を確かめます。",
        read: [L.chokuzen, L.g4shukan],
        doText: "直前チェックで、受ける科目の要点と、まちがえやすい所を読み直します。しぼった単元は、一問一答と単元模試でもう一度確かめます。まちがいノートの問題を、答えを見ずに解きます。",
        doLinks: [L.chokuzen, L.note, L.ichimon],
        make: "しぼった単元の、単元模試の点（もう一度）",
        teacher: "新しい教材に広げていないかを見ます。しぼった単元を、もう一度確かめたかを聞きます。",
      },
      {
        no: 20,
        title: "受験票・持ち物・時間割を確かめる",
        summary: "試験場・時間割・持ち物を、自分の受験票と、大学入試センターの資料で確かめます。",
        read: [L.gJukenhyo, L.gMochimono],
        doText: "受験票と、大学入試センターの「受験上の注意」を開いて、試験場・受ける科目の時間割・持ち物を確かめ、紙に書きます。時計など、持ちこめる物の決まりも、受験上の注意で確かめます。試験場までの行き方と、家を出る時刻を決めます。",
        doLinks: [],
        make: "試験場・時間割・持ち物・家を出る時刻を書いた紙",
        teacher: "試験場と時間割を、生徒が自分の受験票で確かめたかを見ます。記事の年度がちがうときは、その年の資料で確かめるように伝えます。",
      },
      {
        no: 21,
        title: "前日と、2日間の当日",
        summary: "前の日と、試験の2日間にすることを、紙に書いて決めておきます。",
        read: [L.gMochimono, L.himekuri],
        doText: "前の日は、新しい問題を解かず、いつもの時刻に寝ます。1日めが終わったあとに、答え合わせをするかどうかを、先に決めておきます（2日めに集中したい人は、しないと決めます）。自己採点のために、えらんだ答えを問題冊子に書いておくかどうかも、受験上の注意を読んで決めます。",
        doLinks: [],
        make: "前の日と2日間にすることを書いた紙",
        teacher: "1日めのあとの過ごし方を、決めてあるかを見ます。前の日に、新しい問題を解かない約束をします。",
      },
    ],
  },
  {
    no: 5,
    name: "共通テストのあと",
    aim: "自己採点をして、出願と、個別試験の準備につなげます。",
    color: "#5A5D75",
    sessions: [
      {
        no: 22,
        title: "自己採点と、出願",
        summary: "発表された正解で自己採点をして、出願する大学を、学校の先生と相談して決めます。",
        read: [L.gNiji, L.daigaku],
        doText: "問題冊子にのこした答えと、大学入試センターが発表する正解・配点で、自己採点をします。科目ごとの点をノートに書きます。出願する大学は、学校の先生・家の人と相談して決めます。出願の期間と方法は、募集要項で確かめます。",
        doLinks: [],
        make: "自己採点の点（科目ごと）と、出願についてのメモ（日にちつき）",
        teacher: "自己採点を、発表された正解でやったかを見ます。出願先は、学校の先生と相談するように伝えます（このアプリは、自己採点から合格の見こみを出しません）。",
      },
      {
        no: 23,
        title: "個別試験（2次・私立大学）へ",
        summary: "受ける大学の個別試験の形を確かめて、その形の問題を解きはじめます。",
        read: [L.daigaku, L.niji, L.gNiji],
        doText: "受ける大学の個別試験の科目・配点・形を、募集要項で確かめます。大学別模試のページで、受ける大学をえらんで解きます。結果に出る A〜E は、その型での得点率の目安で、合格の可能性を示すものではありません。記述の問題は、解答例とくらべて、自分で採点します。",
        doLinks: [L.daigaku, L.niji],
        make: "個別試験の科目のメモと、最初に解いた模試の点",
        teacher: "個別試験の科目と形を、生徒が募集要項で確かめたかを見ます。記述の採点は、解答例のどこがちがうかを言ってもらいます。",
      },
    ],
  },
];

export const KYOTSU_SESSIONS: (KyotsuSession & { stage: { no: number; name: string; color: string } })[] = KYOTSU_STAGES.flatMap((st) => st.sessions.map((s) => ({ ...s, stage: { no: st.no, name: st.name, color: st.color } })));
export const KYOTSU_TOTAL = KYOTSU_SESSIONS.length;
export const kyotsuSession = (no: number) => KYOTSU_SESSIONS.find((s) => s.no === no) ?? null;
export const kyotsuHref = (no: number) => `/juku/home/kyotsu/${no}`;
/** ブラウザへ渡す、全部の回の番号と題（並びかえ・「つぎの回」に使う） */
export const kyotsuTitles = () => KYOTSU_SESSIONS.map((s) => ({ no: s.no, title: s.title, group: `段階${s.stage.no} ${s.stage.name}`, color: s.stage.color }));

/** 1回分の進め方（60分の目安） */
export const KYOTSU_LESSON: { time: string; title: string; text: string }[] = [
  { time: "はじめの5分", title: "前の回のふり返り", text: "前の回で決めた「次に直す1点」ができたかを、一言で確かめる。" },
  { time: "40分", title: "読む・解く", text: "回のページの順に進める。模試と過去問の回は、教室の外で解いてきてもよい。" },
  { time: "おわりの15分", title: "先生と確かめる", text: "点と、落とした単元を一緒に見る。次に直す1点を決める。" },
];

/** 生徒と先生に伝える、共通の注意（模試の点の読み方） */
export const KYOTSU_SCORE_NOTE = "アプリの模試の点は、本番の点や、合格の目安と同じではありません。点の動きと、落とした単元を見るために使います。";
