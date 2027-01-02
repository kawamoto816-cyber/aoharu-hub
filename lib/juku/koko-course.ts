// 教室版「公立高校対策コース」（2027-01-02 じゅんさん：「共通テスト対策コースと公立高校対策コースもアプリ化できますか？」→ 公立高校から）。
// いまある教材（公立高校入試の形の模試・県別の型の模試・過去問チャレンジ・県別ガイド・中学3年間の単元・まとめ・まちがいノート）を、
// 入試の日から逆算した全24回にならべたもの。新しい問題は作らない。純粋な値と関数だけ（サーバーとブラウザの両方で使う）。
//
// 席の決まり（2027-01-02 じゅんさん「提案通りコースの席でOKです」）：
//   ・回の並び・教材・模試（生徒のページ）… 教科の記録が出る席の人（教科の席・両方の席・コースの席・先生・席の種類がないコード）
//   ・先生のしくみ（コースの名簿・先生カード・入試の日からの逆算・先生のチェック）… コースの席だけ（席の種類がないコードは全員）
// 書き方の決まり：
//   ・入試の事実（日にち・配点・内申の数え方）は、ここに書かない。「県別ガイドと、教育委員会の資料で確かめる」と書く。
//   ・アプリの模試の点は、本番の点や合格の目安と同じではない（点の動きと、落とした単元を見るために使う）。
//   ・合格・成績は約束しない。生徒の画面に、値段・席の名前は出さない。
// 進め方の型と、入試の日からの逆算は lib/juku/koko-plan.ts（軽い。ブラウザの部品からも読む）。先生カードは lib/juku/koko-teacher.ts。
// 点検は scripts/check-juku-koko.ts。

import { examPlayHref } from "@/lib/exam/href";
import { SERIES } from "@/lib/exam/series";

export const KOKO_NAME = "公立高校対策コース";

export interface KokoLink {
  label: string;
  href: string;
}

export interface KokoSession {
  no: number;
  title: string;
  /** この回ですること（1〜2文） */
  summary: string;
  /** 1 読む・知る */
  read: KokoLink[];
  /** 2 解く・やってみる：すること */
  doText: string;
  /** 2 で開くもの */
  doLinks: KokoLink[];
  /** 2 にかかる時間の目安（模試・過去問の回。無ければ、1回分の進め方の「40分」） */
  time?: string;
  /** 土台の回：単元のまとまり（lib/exam/chu.ts の UNIT_GROUPS の鍵。CIVICS＝公民的分野）。回のページに、単元の一覧を出す */
  groups?: string[];
  /** この回で残るもの */
  make: string;
  /** 先生へ：この回で見ること（1行） */
  teacher: string;
}

export interface KokoStage {
  no: number;
  name: string;
  aim: string;
  color: string;
  sessions: KokoSession[];
}

/** 5教科（模試の教科の鍵と、名前） */
export const KOKO_SUBJECTS: [string, string][] = [
  ["kokugo", "国語"],
  ["math", "数学"],
  ["eigo", "英語"],
  ["rika", "理科"],
  ["shakai", "社会"],
];

/** 公立高校入試模試の、第n回の5教科（同じ回は、だれが解いても同じ問題） */
const moshi = (n: number): KokoLink[] => KOKO_SUBJECTS.map(([key, name]) => ({ label: `第${n}回　${name}（50分）`, href: examPlayHref("koritsu", { subject: key }, SERIES.koko.seedOf(n)) }));

const L = {
  moshi: { label: "公立高校入試模試（5教科・第1〜6回）", href: "/learn/koko-moshi" },
  guide: { label: "県別ガイド（入試の日程と教科・時間）", href: "/learn/koko-guide" },
  nyushi: { label: "公立高校入試の過去問チャレンジ", href: "/learn/koko-nyushi" },
  ato: { label: "高校受験まで、あと何日", href: "/learn/ato-nannichi" },
  note: { label: "まちがいノート", href: "/learn/note" },
  saka: { label: "さかのぼり（前の学年の単元にもどる）", href: "/learn/sakanobori" },
  matome: { label: "高校入試の総まとめ（中学3年間・5教科の要点）", href: "/learn/nyushi-matome" },
  ichimon: { label: "まとめと一問一答テスト", href: "/learn/matome" },
  maker: { label: "範囲テストメーカー（単元をえらんで、確認テストを印刷）", href: "/learn/test-maker" },
  tango: { label: "中学英単語1200", href: "/learn/chu-tango" },
  rika: { label: "中学理科の重要語句（4択・一問一答）", href: "/learn/chu-rika" },
  shakai: { label: "中学社会の重要語句（4択・一問一答）", href: "/learn/chu-shakai" },
  kijutsu: { label: "記述の階段（国語・英語の記述と、地理・歴史の論述）", href: "/learn/kijutsu" },
  himekuri: { label: "日めくりカウントダウンメーカー", href: "/learn/himekuri" },
  gNaishin: { label: "記事：内申（調査書）は入試でどう使われる？", href: "/guide/naishin-shikumi" },
  gChokuzen: { label: "記事：公立高校入試の前にやること", href: "/guide/koko-nyushi-chokuzen" },
  gShibo: { label: "記事：高校入試の志望理由の書き方", href: "/guide/koko-nyushi-shibo-riyu" },
  gFukushu: { label: "記事：復習は、いつやるのがいい？", href: "/guide/fukushu-itsu-hi-o-akete" },
  gMath: { label: "記事：中学校の数学でよくあるまちがい", href: "/guide/sugaku-machigai-chugaku" },
  gEigo: { label: "記事：中学校の英語でよくあるまちがい", href: "/guide/eigo-machigai-chugaku" },
  gKokugo: { label: "記事：中学校の国語でよくあるまちがい", href: "/guide/kokugo-machigai-chugaku" },
  gRika: { label: "記事：中学校の理科でよくあるまちがい", href: "/guide/rika-machigai-chugaku" },
  gShakai: { label: "記事：中学校の社会でよくあるまちがい", href: "/guide/shakai-machigai-chugaku" },
  learn: { label: "アオハルラーン（小学校から高校までの授業）", href: "/learn" },
} satisfies Record<string, KokoLink>;

/** 土台の回（第4〜13回）の、共通の進め方 */
const DODAI_DO = "下の単元のうち、模試で落とした所と、自信のない所から始めます。授業を読み、練習を解き、単元模試で6割をこえたら、次の単元へ進みます。全部をやる必要はありません。";
const DODAI_MAKE = "単元模試で6割をこえた単元（2つ以上）";
const DODAI_TEACHER = "進めた単元の、単元模試の点を見ます。6割にとどかない単元は、授業のどこで止まったかを聞きます。";

export const KOKO_STAGES: KokoStage[] = [
  {
    no: 1,
    name: "いまの場所を知る",
    aim: "入試のしくみを確かめ、5教科の模試でいまの点を知って、作戦を立てます。",
    color: "#1533B8",
    sessions: [
      {
        no: 1,
        title: "入試を知って、目標を決める",
        summary: "受ける都道府県の入試のしくみ（日にち・教科・時間）を確かめて、目標を決めます。",
        read: [L.guide, L.gNaishin, L.ato],
        doText: "県別ガイドと、学校や教育委員会の資料で、入試の日・教科・時間を確かめて、ノートに書きます。志望校と、目標にする合計点（5教科・500点にそろえた目安）を、先生と相談して決めます。",
        doLinks: [],
        make: "入試の日・教科・時間と、目標を書いたメモ",
        teacher: "入試の日と教科を、生徒が資料で確かめたかを見ます。日にちや配点は、先生も教育委員会の資料で確かめてください。",
      },
      {
        no: 2,
        title: "5教科の模試で、いまの点を知る",
        summary: "公立高校入試の形の模試（第1回）を、5教科とも解きます。いまの点を知るための回です。",
        read: [L.moshi],
        doText: "1教科50分。時間を計って、とちゅうで答えを見ずに解きます。1日で5教科を解かなくてもかまいません。終わったら、教科ごとの点をノートに書きます。",
        doLinks: moshi(1),
        time: "50分×5教科",
        make: "5教科の点（第1回）",
        teacher: "5教科とも、時間を計って解いたかを見ます。点の高い低いではなく、落とした大問を一緒に見ます。",
      },
      {
        no: 3,
        title: "作戦を立てる",
        summary: "第1回の点から、力を入れる教科と、先に直す単元を決めます。",
        read: [L.note, L.saka, L.gFukushu],
        doText: "目標との差がいちばん大きい教科を、1つえらびます。その教科で落とした大問から、先に直す単元を3つ決めて、ノートに書きます。",
        doLinks: [],
        make: "力を入れる教科1つと、先に直す単元3つ",
        teacher: "えらんだ単元が、落とした大問とつながっているかを見ます。単元は、3つまでにしぼります。",
      },
    ],
  },
  {
    no: 2,
    name: "土台をつくる",
    aim: "教科ごとに、「授業を読む → 練習 → 単元模試で6割」の順で、落とした単元を直します。",
    color: "#0F7B5F",
    sessions: [
      { no: 4, title: "数学①　計算と方程式", summary: "正負の数・文字式・方程式・平方根など、計算の単元を確かめます。", read: [L.gMath], doText: DODAI_DO, doLinks: [], groups: ["M_KAZU"], make: DODAI_MAKE, teacher: DODAI_TEACHER },
      { no: 5, title: "英語①　語いと文法", summary: "単語と、中学3年間の文法の単元を確かめます。", read: [L.tango, L.gEigo], doText: DODAI_DO, doLinks: [], groups: ["E_GOI", "E_BUNPO"], make: DODAI_MAKE, teacher: DODAI_TEACHER },
      { no: 6, title: "国語①　漢字・語句・文法", summary: "漢字・語句と、文法・敬語の単元を確かめます。", read: [L.gKokugo], doText: DODAI_DO, doLinks: [], groups: ["J_KANJI", "J_BUNPO"], make: DODAI_MAKE, teacher: DODAI_TEACHER },
      { no: 7, title: "理科①　物理・化学", summary: "光・音・力・電流と、物質・化学変化・イオンの単元を確かめます。", read: [L.rika, L.gRika], doText: DODAI_DO, doLinks: [], groups: ["S_BUTSURI", "S_KAGAKU"], make: DODAI_MAKE, teacher: DODAI_TEACHER },
      { no: 8, title: "社会①　地理", summary: "世界の地理と、日本の地理の単元を確かめます。", read: [L.shakai, L.gShakai], doText: DODAI_DO, doLinks: [], groups: ["SO_SEKAI", "SO_NIHON"], make: DODAI_MAKE, teacher: DODAI_TEACHER },
      { no: 9, title: "数学②　関数・図形・データ", summary: "関数、図形、データと確率の単元を確かめます。", read: [L.gMath], doText: DODAI_DO, doLinks: [], groups: ["M_KANSU", "M_ZUKEI", "M_DATA"], make: DODAI_MAKE, teacher: DODAI_TEACHER },
      { no: 10, title: "英語②　長文と英作文", summary: "長文・リスニングと、英作文の単元を確かめます。", read: [L.kijutsu, L.gEigo], doText: DODAI_DO, doLinks: [], groups: ["E_DOKKAI", "E_SAKUBUN"], make: DODAI_MAKE, teacher: DODAI_TEACHER },
      { no: 11, title: "国語②　読解と古典", summary: "説明的な文章・文学的な文章と、古文・漢文の単元を確かめます。", read: [L.kijutsu, L.gKokugo], doText: DODAI_DO, doLinks: [], groups: ["J_SETSUMEI", "J_BUNGAKU", "J_KOTEN"], make: DODAI_MAKE, teacher: DODAI_TEACHER },
      { no: 12, title: "理科②　生物・地学", summary: "植物・動物・遺伝と、大地・天気・天体の単元を確かめます。", read: [L.rika, L.gRika], doText: DODAI_DO, doLinks: [], groups: ["S_SEIBUTSU", "S_CHIGAKU"], make: DODAI_MAKE, teacher: DODAI_TEACHER },
      { no: 13, title: "社会②　歴史と公民", summary: "歴史と、公民の単元を確かめます。", read: [L.shakai, L.kijutsu, L.gShakai], doText: DODAI_DO, doLinks: [], groups: ["SO_KODAI", "SO_KINDAI", "CIVICS"], make: DODAI_MAKE, teacher: DODAI_TEACHER },
    ],
  },
  {
    no: 3,
    name: "実戦で点にする",
    aim: "模試・県別の型・過去問を、時間を計って解き、解き直しで点にします。",
    color: "#B4540A",
    sessions: [
      {
        no: 14,
        title: "模試の2回めと、点の動き",
        summary: "模試の第2回を5教科とも解いて、第1回からの点の動きを見ます。",
        read: [L.moshi],
        doText: "第1回と同じように、1教科50分で解きます。終わったら、第1回の点とならべて、上がった教科・下がった教科をノートに書きます。",
        doLinks: moshi(2),
        time: "50分×5教科",
        make: "5教科の点（第2回）と、第1回からの動き",
        teacher: "点の動きを、教科ごとに一緒に見ます。下がった教科は、落とした大問が第1回と同じかを確かめます。",
      },
      {
        no: 15,
        title: "解き直しと、時間の使い方",
        summary: "まちがえた問題を解き直し、50分の使い方を決めます。",
        read: [L.note, L.gFukushu, L.saka],
        doText: "模試でまちがえた問題を、答えを見ずにもう一度解きます。解けなかった問題は、単元の授業にもどります。そのあと、教科ごとに「どの大問から解くか・何分かけるか」をノートに書きます。",
        doLinks: [],
        make: "解き直した問題と、教科ごとの時間の使い方のメモ",
        teacher: "解き直しを、答えを見ずにやったかを見ます。時間の使い方は、とれる大問から解く順になっているかを確かめます。",
      },
      {
        no: 16,
        title: "受ける都道府県の型で解く",
        summary: "受ける都道府県の入試の形（時間・大問の並び）に合わせた模試を解きます。",
        read: [L.guide],
        doText: "公立高校入試模試のページで、受ける都道府県をえらび、その県の型の模試を解きます。時間は、その県の検査の時間に合わせます。まず、力を入れる教科から始めます。",
        doLinks: [L.moshi],
        time: "その県の検査の時間",
        make: "県の型で解いた点（1教科以上）",
        teacher: "受ける都道府県の型で解いたかを見ます。大問の並びや時間が、これまでの模試とちがう所を、生徒に言ってもらいます。",
      },
      {
        no: 17,
        title: "過去問①　時間を計って解く",
        summary: "教育委員会が公開している本番の問題を、時間を計って解きます。",
        read: [L.nyushi, L.guide],
        doText: "受ける都道府県の教育委員会が公開している、いちばん新しい年の問題を、本番と同じ時間で解きます。過去問チャレンジのページに、教育委員会のページへの案内があります（のっていない都道府県は、教育委員会のページか、学校でもらう問題を使います）。公開されている正答で、自分で採点します。",
        doLinks: [L.nyushi],
        time: "本番と同じ時間",
        make: "過去問1年分の、教科ごとの点",
        teacher: "本番と同じ時間で解いたか、自分で採点したかを見ます。問題は、教育委員会の公開ページのものを使います。",
      },
      {
        no: 18,
        title: "過去問②と、解き直し",
        summary: "もう1年分の過去問を解き、まちがえた問題を解き直します。",
        read: [L.nyushi, L.note],
        doText: "もう1年分を、同じように解きます。2年分でくり返し落とした大問を見つけて、その単元の授業と単元模試にもどります。",
        doLinks: [L.nyushi, L.ichimon],
        time: "本番と同じ時間",
        make: "過去問2年分の点と、くり返し落とした大問のメモ",
        teacher: "2年分で、同じ大問を落としていないかを一緒に見ます。落としていたら、その単元にもどる日を決めます。",
      },
      {
        no: 19,
        title: "模試の3回めと、最後の弱点しぼり",
        summary: "模試の第3回を解いて、入試までに直す単元を、最後にしぼります。",
        read: [L.moshi],
        doText: "第3回を、本番のつもりで解きます。終わったら、入試までに直す単元を3つまでにしぼって、ノートに書きます。",
        doLinks: moshi(3),
        time: "50分×5教科",
        make: "5教科の点（第3回）と、最後に直す単元（3つまで）",
        teacher: "最後に直す単元が、3つまでにしぼれているかを見ます。新しい単元に広げないように、声をかけます。",
      },
    ],
  },
  {
    no: 4,
    name: "直前と当日",
    aim: "新しいことを広げずに、取れる問題を確かめて、当日をむかえます。",
    color: "#7A3FB0",
    sessions: [
      {
        no: 20,
        title: "新しいことをやめて、取れる問題を確かめる",
        summary: "入試の前は、新しい問題集に手を出さず、これまで解いた問題と要点を確かめます。",
        read: [L.matome, L.gChokuzen],
        doText: "総まとめで、5教科の要点を読み直します。しぼった単元は、一問一答と単元模試でもう一度確かめます。まちがいノートの問題を、答えを見ずに解きます。",
        doLinks: [L.ichimon, L.note, L.maker],
        make: "しぼった単元の、単元模試の点（もう一度）",
        teacher: "新しい教材に広げていないかを見ます。しぼった単元を、もう一度確かめたかを聞きます。",
      },
      {
        no: 21,
        title: "面接・作文・志望理由（必要な人だけ）",
        summary: "面接・作文・自己表現などがある人だけの回です。ない人は、とばしてかまいません。",
        read: [L.gShibo, L.guide],
        doText: "受ける学校に、面接・作文・志望理由を書く書類があるかを、募集要項と学校の先生に確かめます。ある人は、志望理由を「その学校でやりたいこと・そう思ったきっかけ・入ってからの目標」の3つで書き、声に出して読みます。",
        doLinks: [L.kijutsu],
        make: "志望理由のメモ（必要な人だけ）",
        teacher: "面接や作文があるかを、生徒が募集要項で確かめたかを見ます。志望理由は、本人の言葉になっているかを聞きます。",
      },
      {
        no: 22,
        title: "前日と当日",
        summary: "前の日と当日にすることを、紙に書いて決めておきます。",
        read: [L.gChokuzen, L.himekuri],
        doText: "受検票（受験票）・筆記用具・時計など、持ち物を学校の案内で確かめて、紙に書きます。会場までの行き方と、家を出る時刻を決めます。前の日は、新しい問題を解かず、いつもの時刻に寝ます。",
        doLinks: [],
        make: "持ち物と、当日の時刻を書いた紙",
        teacher: "持ち物と行き方を、学校の案内で確かめたかを見ます。前の日に、新しい問題を解かない約束をします。",
      },
    ],
  },
  {
    no: 5,
    name: "入試のあと",
    aim: "結果のあとの動きを確かめて、入学までの勉強につなげます。",
    color: "#5A5D75",
    sessions: [
      {
        no: 23,
        title: "結果のあと",
        summary: "結果が出たあとの手続きや、次の機会を、学校の先生と確かめます。",
        read: [L.guide],
        doText: "結果のあとの手続きの日にちを、学校の案内で確かめます。次の募集を受ける人は、日にちと出願の方法を、中学校の先生と確かめて、ノートに書きます。",
        doLinks: [],
        make: "結果のあとにすること（日にちつき）のメモ",
        teacher: "手続きの日にちを、生徒が学校の案内で確かめたかを見ます。次の募集のことは、中学校の先生に相談するように伝えます。",
      },
      {
        no: 24,
        title: "入学まで",
        summary: "中学3年間の総復習と、高校の最初の単元の先取りをします。",
        read: [L.matome, L.saka],
        doText: "模試で最後まで落としていた単元を、もう一度直します。余裕があれば、高校の数学と英語の、最初の単元の授業を読んでみます。",
        doLinks: [L.learn],
        make: "直した単元と、読んでみた高校の単元のメモ",
        teacher: "最後まで落としていた単元を、直したかを見ます。高校の先取りは、無理にすすめません。",
      },
    ],
  },
];

export const KOKO_SESSIONS: (KokoSession & { stage: { no: number; name: string; color: string } })[] = KOKO_STAGES.flatMap((st) => st.sessions.map((s) => ({ ...s, stage: { no: st.no, name: st.name, color: st.color } })));
export const KOKO_TOTAL = KOKO_SESSIONS.length;
export const kokoSession = (no: number) => KOKO_SESSIONS.find((s) => s.no === no) ?? null;
export const kokoHref = (no: number) => `/juku/home/koko/${no}`;
/** ブラウザへ渡す、全部の回の番号と題（並びかえ・「つぎの回」に使う） */
export const kokoTitles = () => KOKO_SESSIONS.map((s) => ({ no: s.no, title: s.title, group: `段階${s.stage.no} ${s.stage.name}`, color: s.stage.color }));

/** 1回分の進め方（60分の目安） */
export const KOKO_LESSON: { time: string; title: string; text: string }[] = [
  { time: "はじめの5分", title: "前の回のふり返り", text: "前の回で決めた「次に直す1点」ができたかを、一言で確かめる。" },
  { time: "40分", title: "読む・解く", text: "回のページの順に進める。模試の回は、教室の外で解いてきてもよい。" },
  { time: "おわりの15分", title: "先生と確かめる", text: "点と、落とした単元を一緒に見る。次に直す1点を決める。" },
];

/** 生徒と先生に伝える、共通の注意（模試の点の読み方） */
export const KOKO_SCORE_NOTE = "アプリの模試の点は、本番の点や、合格の目安と同じではありません。点の動きと、落とした単元を見るために使います。";
