// 塾・教室がそのまま使える「コースのしおり」(/juku/course) の中身。
// 2026-12-25：お試しをした塾の先生との打ち合わせから。塾がほしいのは「アプリ」より、メニューに載せられる「コース」
//   （名前・回ごとの中身・先生が見ること・保護者への説明がそろっているもの）。先生の人数を増やさずに回せる形にする。
// 書き方の決まり：
//  - 合格・成績を約束しない。回数・時間・基準は「目安」と書く。
//  - 入試の日付は、実施要項で確かめたものだけ（lib/apply-lec/data/apl-sogo-01.ts と同じ）。年度で変わると書く。
//  - 生徒あてに有料を勧めない。料金の話は、ここには書かない（/juku）。
//  - 回ごとの題は、カードの章の題（lib/learn/<領域>.ts の chapters）をそのまま使う。ここには書き写さない。

export type DeckKey = "jibun" | "daigaku" | "shiboriyusho" | "shoronbun" | "mensetsu";

export const DECKS: Record<DeckKey, { label: string; path: string }> = {
  jibun: { label: "自分を知る", path: "/learn/jibun" },
  daigaku: { label: "志望校を知る", path: "/learn/daigaku" },
  shiboriyusho: { label: "志望理由書", path: "/learn/shiboriyusho" },
  shoronbun: { label: "小論文", path: "/learn/shoronbun" },
  mensetsu: { label: "面接", path: "/learn/mensetsu" },
};

/** 章の1枚目のカード（各章4枚） */
export const chapterHref = (deck: DeckKey, chapter: number) => `${DECKS[deck].path}/${(chapter - 1) * 4 + 1}`;

export type AiKey =
  | "color16"
  | "kotei"
  | "jikoapi"
  | "chara"
  | "cd"
  | "edufit"
  | "campus"
  | "corporate"
  | "shiboriyu"
  | "tensakun"
  | "mensatsu";

/** 11のAI。名前・URL は lib/apps-config.ts・components/landing と同じ */
export const AIS: Record<AiKey, { name: string; url: string; does: string }> = {
  color16: { name: "16カラー診断", url: "https://color.bluespring.co.jp", does: "自分の個性を16のタイプで見て、強みを言葉にする" },
  kotei: { name: "ジココーテー", url: "https://kotei.bluespring.co.jp", does: "対話で、夢中になった経験・乗りこえた困難・理想の未来などを9つのマスに整理する" },
  jikoapi: { name: "ジコアピ", url: "https://jkap.bluespring.co.jp", does: "質問に答えて、自己PR文の下書きをつくる" },
  chara: { name: "キャリキャラ", url: "https://career.bluespring.co.jp", does: "12問で、合いそうな学部の方向を見る（登録なし）" },
  cd: { name: "キャリデザ", url: "https://cd.bluespring.co.jp", does: "対話で、合いそうな業界・職種の方向を見つける" },
  edufit: { name: "edufit", url: "https://edufit.bluespring.co.jp", does: "希望の地域と重視する点から、相性のよい大学の候補を出す" },
  campus: { name: "キャンパスコープ", url: "https://campus.bluespring.co.jp", does: "志望校を、クイズに答えながら調べる" },
  corporate: { name: "コーポレートスコープ", url: "https://corporate-scope.bluespring.co.jp", does: "気になる会社・仕事を、対話で調べる" },
  shiboriyu: { name: "しぼりゆ", url: "https://reason.bluespring.co.jp", does: "募集要項を入れ、AIの質問に答えて、志望理由の核・構成案・初稿をつくる" },
  tensakun: { name: "テンサクン", url: "https://essay.bluespring.co.jp", does: "文章を入れると、観点ごとの採点と、直す場所・直し方が返る" },
  mensatsu: { name: "メンサツ", url: "https://interview.bluespring.co.jp/ao", does: "AIの面接官と模擬面接をする（総合型選抜・推薦のモード）" },
};

export interface SogoSession {
  no: number;
  deck: DeckKey;
  /** カードの章（1〜5。各章4枚） */
  chapter: number;
  ai: AiKey[];
  /** AIですること */
  aiDo: string;
  /** この回でできあがるもの */
  make: string;
  /** 先生が見ること・聞くこと */
  teacher: string;
}

export interface SogoStage {
  no: number;
  name: string;
  color: string;
  aim: string;
  sessions: SogoSession[];
}

export const SOGO_STAGES: SogoStage[] = [
  {
    no: 1,
    name: "自分を知る",
    color: "#15172B",
    aim: "志望理由書と面接の材料になる、自分の経験・関心・強みを言葉にする。",
    sessions: [
      { no: 1, deck: "jibun", chapter: 1, ai: ["color16"], aiDo: "診断を受けて結果を読み、当たっていると思うところに印をつける。", make: "自分のタイプと、強みの言葉を3つ", teacher: "「当たっていると思うのはどこ？　そう思う出来事は？」と聞く。" },
      { no: 2, deck: "jibun", chapter: 2, ai: ["kotei"], aiDo: "対話で「夢中になった経験」「乗りこえた困難」を話す。", make: "経験の材料メモ（出来事を3つ）", teacher: "出来事を「いつ・どこで・何をした」で言えるかを確かめる。" },
      { no: 3, deck: "jibun", chapter: 3, ai: ["kotei"], aiDo: "続きの対話で「自分の強み」「理想の未来」まで進める。", make: "「好き」を「問い」に変えた一文", teacher: "問いが「なぜ〜なのか」の形になっているかを見る。" },
      { no: 4, deck: "jibun", chapter: 4, ai: ["chara"], aiDo: "12問の診断で、合いそうな学部の方向を見る。", make: "気になる学部・分野を2つと、その理由", teacher: "自分のテーマを、30秒で話してもらう。" },
      { no: 5, deck: "jibun", chapter: 5, ai: ["jikoapi"], aiDo: "質問に答えて、自己PR文の下書きをつくる（16カラー診断の結果を引きつげる）。", make: "自己PR文の下書き", teacher: "場面が1つにしぼれているか、強みが行動で書けているかを見る。" },
    ],
  },
  {
    no: 2,
    name: "進路を決める",
    color: "#0F7B5F",
    aim: "学びたいことから大学・学部をえらび、募集要項を自分で読めるようにする。",
    sessions: [
      { no: 6, deck: "daigaku", chapter: 1, ai: ["cd"], aiDo: "対話で、合いそうな業界・職種の方向を見る。", make: "やってみたい仕事の方向と、そのために学びたいこと", teacher: "「その仕事で、だれの何を良くしたい？」と聞く。" },
      { no: 7, deck: "daigaku", chapter: 2, ai: ["edufit"], aiDo: "希望の地域と重視する点を入れ、対話で大学の候補を出す。", make: "候補の大学を3校（学部まで）", teacher: "総合型・学校推薦型・一般のどれで受けるかを、一緒に整理する。" },
      { no: 8, deck: "daigaku", chapter: 3, ai: ["campus"], aiDo: "第1志望の大学を入れて、クイズに答えながら調べる。", make: "募集要項の5か所（出願資格・選考方法・提出書類・日程・合格後の手続き）のメモ", teacher: "出願資格を満たしているかを、募集要項そのもので一緒に確かめる。" },
      { no: 9, deck: "daigaku", chapter: 4, ai: ["campus", "corporate"], aiDo: "第2志望を調べる。気になる会社・仕事があれば、それも調べる。", make: "3校を比べる表（学べること・入試方式・日程）", teacher: "「その大学にしかないもの」を、固有名詞で1つ言えるかを聞く。" },
      { no: 10, deck: "daigaku", chapter: 5, ai: [], aiDo: "比べる表を仕上げ、年内入試と一般選抜の日程を1枚にまとめる。", make: "行きたい理由の一文と、受験の日程表", teacher: "保護者との面談に使う。専願・併願の決まりを募集要項で確かめる。" },
    ],
  },
  {
    no: 3,
    name: "書く",
    color: "#1533B8",
    aim: "志望理由書を初稿から提出前まで仕上げ、小論文を時間内に書けるようにする。",
    sessions: [
      { no: 11, deck: "shiboriyusho", chapter: 1, ai: ["shiboriyu"], aiDo: "志望校の募集要項を入れて、対話を始める。", make: "志望理由の「核」（いちばん伝えたいこと）", teacher: "核が、段階1で出した経験とつながっているかを見る。" },
      { no: 12, deck: "shiboriyusho", chapter: 2, ai: ["shiboriyu"], aiDo: "対話を続けて、構成案まで進める。", make: "構成案（きっかけ→問い→大学で学ぶこと→将来）", teacher: "きっかけが、1つの場面になっているかを見る。" },
      { no: 13, deck: "shiboriyusho", chapter: 3, ai: ["shiboriyu"], aiDo: "初稿を受け取り、自分の言葉で書き直す。", make: "自分の言葉で書き直した初稿", teacher: "大学の固有名詞（授業・先生・制度）が入っているかを見る。" },
      { no: 14, deck: "shiboriyusho", chapter: 4, ai: ["tensakun"], aiDo: "初稿を入れて採点を受け、指摘を直して、もう一度出す。", make: "第2稿と採点レポート", teacher: "指摘を1つえらび、「なぜ？」を2回聞いて、生徒の言葉で言い直してもらう。" },
      { no: 15, deck: "shiboriyusho", chapter: 5, ai: ["tensakun"], aiDo: "字数と指示を確かめて仕上げ、もう一度出す。", make: "提出前の稿", teacher: "学校の先生にも読んでもらうよう伝える。AIの使い方の決まりを募集要項で確かめる。" },
      { no: 16, deck: "shoronbun", chapter: 1, ai: ["tensakun"], aiDo: "サンプルのお題で、まず1本書いて出す。", make: "1本めの答案と採点レポート", teacher: "4つの観点のうち、いちばん低い1つを次の目標にする。" },
      { no: 17, deck: "shoronbun", chapter: 2, ai: ["tensakun"], aiDo: "同じお題を、構成メモを作ってから書き直す。", make: "構成メモと、書き直した答案", teacher: "結論が最初にあるか、根拠が2つあるかを見る。" },
      { no: 18, deck: "shoronbun", chapter: 3, ai: ["tensakun"], aiDo: "志望校の過去問（なければ類題）に挑戦する。", make: "志望校の形式で書いた答案", teacher: "出題の形式（テーマ型・課題文型・資料型）を、過去問で確かめる。" },
      { no: 19, deck: "shoronbun", chapter: 4, ai: ["tensakun"], aiDo: "前回の答案を、指摘にそって書き直す。", make: "書き直した答案と、点数の変化", teacher: "1文の長さ、字数（9割以上）、書き言葉になっているかを見る。" },
      { no: 20, deck: "shoronbun", chapter: 5, ai: ["tensakun"], aiDo: "時間をはかって、1本書く。", make: "時間内に書いた答案", teacher: "時間の使い方（構成メモに2割）をふり返る。" },
    ],
  },
  {
    no: 4,
    name: "話す",
    color: "#D9341F",
    aim: "書類と同じ内容を、自分の言葉で、聞かれた順に話せるようにする。",
    sessions: [
      { no: 21, deck: "mensetsu", chapter: 1, ai: ["mensatsu"], aiDo: "「サンプルで今すぐ体験する」から、1回やってみる（イージー・一問一答）。", make: "最初の評価レポート", teacher: "レポートを一緒に見て、直す1点を決める。" },
      { no: 22, deck: "mensetsu", chapter: 2, ai: ["mensatsu"], aiDo: "志望校と提出書類を入れて、一問一答で練習する。", make: "「志望理由」「自己PR」の答えのメモ", teacher: "結論を、最初の一文で言えているかを聞く。" },
      { no: 23, deck: "mensetsu", chapter: 3, ai: ["mensatsu"], aiDo: "難しさをスタンダードにして練習する。", make: "よく聞かれる質問の、答えのメモ", teacher: "「最後に質問は？」の答えを、一緒に考える。" },
      { no: 24, deck: "mensetsu", chapter: 4, ai: ["mensatsu"], aiDo: "本番モード（通しで続けて質問）で練習する。", make: "深く聞かれた質問と、直した答え", teacher: "先生が面接官になり、同じ質問を対面で1つ聞く。" },
      { no: 25, deck: "mensetsu", chapter: 5, ai: ["mensatsu"], aiDo: "本番モードで仕上げる。答えは、声に出してから入力する。", make: "最後の評価レポート", teacher: "対面で、通しの練習を1回。入退室と時間も確かめる。" },
    ],
  },
];

export const SOGO_TOTAL = SOGO_STAGES.reduce((a, s) => a + s.sessions.length, 0);

/** 1回（60分）の進め方の例 */
export const SOGO_LESSON: { time: string; title: string; text: string }[] = [
  { time: "はじめの5分", title: "教養・時事のカード", text: "毎回1枚（全20枚）。気になったニュースを3行でノートに書く。" },
  { time: "15分", title: "カードで学ぶ", text: "その回の章（4枚）を、図解で読み、三択で確かめる。" },
  { time: "25分", title: "AIで試す", text: "その回のAIを使い、「できあがるもの」を1つ仕上げる。" },
  { time: "おわりの15分", title: "先生と確かめる", text: "画面を見せてもらい、「なぜ？」を2回聞く。次に直す1点を決める。" },
];

/** 生徒に伝えること */
export const SOGO_TELL = [
  "AIの文をそのまま出さない。指摘を読んで、自分の言葉で書き直す",
  "AIの使い方の決まりは、大学ごとにちがう。募集要項で確かめる",
  "名前・住所・電話番号は、入力しない",
  "先生の「コースの名簿」に入っている人は、「この回は終わった」の印と、先生がつけたチェックが、先生のページに出る（書いた文章と、AIとの対話は出ない）",
];

/** このコースが約束しないこと */
export const SOGO_NOT = [
  "合格や点数を約束するものではありません",
  "学校の先生の指導の代わりではありません。提出の前に、学校の先生にも読んでもらってください",
  "自己分析のAIで何を話したかは、先生用のページには出ません",
];

/** 学年ごとの進め方（目安） */
export const SOGO_PACES: { who: string; pace: string; plan: string }[] = [
  { who: "高校3年生", pace: "週1回・約6か月", plan: "4月から週1回で進めると、志望理由書（第11〜15回）が6〜7月、小論文が8月、面接が9月ごろになります。出願が近い生徒は、段階3（書く）から始めます。" },
  { who: "高校2年生", pace: "月2回・1年", plan: "段階1・2と小論文（第16〜20回）を1年かけて進め、3年生で志望理由書と面接に入ります。" },
  { who: "高校1年生", pace: "月1〜2回", plan: "段階1（自分を知る）と、教養・時事のカードから。小論文は、書くことに慣れる目的で少しずつ。" },
];

/** 入試の日付（実施要項）。年度ごとに確かめる */
export const SOGO_DATES =
  "総合型選抜の出願は9月1日以降、合格発表は11月1日以降。学校推薦型選抜の出願は11月1日以降、合格発表は12月1日以降（令和9年度の実施要項。年度ごとに見直されることがあり、実際の日程は大学ごとにちがいます）。";

// ---- 枝の10回（2027-01-02 じゅんさん：「あと5つ」の実装。推薦むけの回を足す）----
// 幹の25回（上の SOGO_STAGES）に、入試方式ごとの枝を足す。枝の回は、新しいカードを書かずに、いまある教材をならべる：
//   図解の教科書（/learn/apply/lec/<id>）・カード（/learn/<領域>/<番号>）・記事（/guide/<slug>）・教科の教材。
// 回の番号は 26〜35（幹の 1〜25 のつづき）。どの生徒にどの回をならべるかは lib/juku/course-plan.ts（方式ごとの型）。
// 入試の事実は、図解の教科書「総合型選抜とは：制度と日程」（令和9年度の実施要項で確かめたもの）に書いてある範囲だけ。
// 校内の手続き・成績の基準・書式は、学校や大学ごとにちがうので、「学校の資料・募集要項で確かめる」と書く。

/** コースの名前（推薦むけの回を足したので、名前を広げた）。生徒・先生の画面の題に使う */
export const COURSE_NAME = "総合型選抜・推薦対策コース";

export type BranchKey = "suisen" | "katsudo" | "chokuzen";

export interface BranchSession {
  no: number;
  branch: BranchKey;
  title: string;
  /** この回のねらい（生徒に見せる1〜2文） */
  summary: string;
  /** 読むもの（いまある教材） */
  read: { label: string; href: string }[];
  ai: AiKey[];
  /** ためすこと（AI・教科の教材・紙） */
  aiDo: string;
  make: string;
  teacher: string;
}

export interface SogoBranch {
  key: BranchKey;
  name: string;
  color: string;
  /** だれの枝か */
  who: string;
  aim: string;
  sessions: BranchSession[];
}

const lec = (id: string) => `/learn/apply/lec/${id}`;

export const SOGO_BRANCHES: SogoBranch[] = [
  {
    key: "suisen",
    name: "推薦の枝",
    color: "#7A4B00",
    who: "学校推薦型選抜（指定校・公募）で受ける人",
    aim: "推薦のしくみと校内の流れを知り、成績・先生にわたす材料・学力の確認にそなえる。",
    sessions: [
      {
        no: 26,
        branch: "suisen",
        title: "推薦のしくみと校内の流れ",
        summary: "学校推薦型選抜は、高校の校長の推薦を受けて出願する入試です。自分の方式と、学校の中の締切を、先に確かめます。",
        read: [
          { label: "図解の教科書「総合型選抜とは：制度と日程」", href: lec("apl-sogo-01") },
          { label: "カード「総合型と学校推薦型のちがい」から4枚", href: "/learn/daigaku/5" },
          { label: "記事「総合型選抜と学校推薦型選抜の違い」", href: "/guide/sogo-gata-suisen-chigai" },
        ],
        ai: [],
        aiDo: "募集要項と、学校でもらった進路の資料を開いて、方式・校内の締切・出願の締切を1枚に書き出す。",
        make: "自分の方式（指定校か公募か・専願か併願か）と、校内の締切・出願の締切を書いた1枚",
        teacher: "校内の締切を、学校の資料で一緒に確かめる。分からない日付は、学校の先生に聞くことをメモしてもらう。",
      },
      {
        no: 27,
        branch: "suisen",
        title: "評定と定期テストの計画",
        summary: "学校推薦型選抜では、調査書が主な資料になります。出願の条件にある成績の基準を確かめ、次の定期テストの計画を立てます。",
        read: [
          { label: "カード「出願条件を先に確かめる」", href: "/learn/daigaku/8" },
          { label: "範囲テストメーカー（テストの範囲から確認テストを作る）", href: "/learn/test-maker" },
          { label: "学校の教科の地図（全単元）", href: "/learn/school" },
        ],
        ai: [],
        aiDo: "次の定期テストの範囲の単元をえらび、単元模試を1つ解いて、いまの正解の割合を見る。",
        make: "次の定期テストの、教科ごとの目標と、やる単元の計画",
        teacher: "出願の条件にある成績の基準を、募集要項で一緒に確かめる。教科の記録がある生徒には、先生用のページの「課題」で範囲の単元を出す。",
      },
      {
        no: 28,
        branch: "suisen",
        title: "先生にわたす材料をそろえる",
        summary: "推薦書と調査書は、学校の先生が書く書類です。自分のことを正しく伝えるために、材料を1枚にまとめてわたします。",
        read: [
          { label: "図解の教科書「書類の全体像：活動報告書から評価書類まで」", href: lec("apl-sogo-07") },
          { label: "カード「人に聞いてみる」", href: "/learn/jibun/19" },
        ],
        ai: [],
        aiDo: "これまでの回で作ったメモ（強み・経験・自己PR）から、学校の先生に伝えたいことを1枚に書く。名前は、紙に手で書く。",
        make: "自己申告シート（活動・資格や検定・がんばったこと・伝えたいこと）",
        teacher: "書いてあることが事実かを聞く（いつ・どこで・何を）。推薦書を書くのは学校の先生なので、ここでは材料の整理までにする。",
      },
      {
        no: 29,
        branch: "suisen",
        title: "学力の確認にそなえる",
        summary: "大学は、書類のほかに、面接・口頭試問・小論文・教科のテストなどで学力を確かめます。何で確かめるかを調べて、そなえます。",
        read: [
          { label: "図解の教科書「深掘り質問と口頭試問」", href: lec("apl-mensetsu-06") },
          { label: "カード「選考方法を分解する」", href: "/learn/daigaku/10" },
        ],
        ai: ["mensatsu"],
        aiDo: "募集要項の選考方法を見て、聞かれそうな基礎の問いを10個書き出す。メンサツで、深く聞かれる練習を1回する。教科の問いは、単元模試で確かめる。",
        make: "聞かれそうな基礎の問い10個と、その答えのメモ",
        teacher: "選考方法を、募集要項で一緒に確かめる。答えられなかった問いの単元を、教科の教材から1つ指定する。",
      },
      {
        no: 30,
        branch: "suisen",
        title: "合格のあと",
        summary: "合格のあとも、入学までの学習は続きます。手続きの締切と、入学までにやることを決めます。",
        read: [
          { label: "図解の教科書「出願から合格まで：スケジュールと併願」", href: lec("apl-sogo-08") },
          { label: "学年ごとの総復習（まとめテスト）", href: "/learn/gakunen" },
        ],
        ai: [],
        aiDo: "合格後の手続きの締切を、大学からの書類で確かめる。入学までに復習する教科と単元を決める。",
        make: "入学までの学習の計画（手続きの締切つき）",
        teacher: "手続きの締切と、大学から出る課題（ある場合）を、大学からの書類で一緒に確かめる。",
      },
    ],
  },
  {
    key: "katsudo",
    name: "活動の枝",
    color: "#6B2FA0",
    who: "総合型選抜で、活動の記録や探究を書類に書く人",
    aim: "参加した記録ではなく、考えて動いた過程を書類と発表にする。",
    sessions: [
      {
        no: 31,
        branch: "katsudo",
        title: "活動をふり返って、証拠にする",
        summary: "書類で伝わるのは、参加した回数ではなく、問いを立てて動き、ふり返った過程です。これまでの活動を書き出します。",
        read: [
          { label: "図解の教科書「活動実績のつくり方：探究とポートフォリオ」", href: lec("apl-sogo-05") },
          { label: "カード「ふり返りの4段階」から4枚", href: "/learn/jibun/5" },
        ],
        ai: ["kotei"],
        aiDo: "これまでの活動（部活・探究・検定・地域の活動など）を書き出し、ジココーテーの対話で、1つを深くふり返る。",
        make: "活動の一覧表（いつ・何を・何が変わったか・見せられるもの）",
        teacher: "「自分で決めて変えたことは？」と聞く。結果の大きさではなく、考えた過程が書けているかを見る。",
      },
      {
        no: 32,
        branch: "katsudo",
        title: "活動報告書を書く",
        summary: "一覧表から1〜2つをえらび、過程が伝わる報告書にします。書式と字数は、大学ごとにちがいます。",
        read: [
          { label: "図解の教科書「書類の全体像：活動報告書から評価書類まで」", href: lec("apl-sogo-07") },
          { label: "カード「きれいな言葉より事実」", href: "/learn/shiboriyusho/14" },
        ],
        ai: ["tensakun"],
        aiDo: "一覧表から1〜2つをえらび、活動報告書を書く。テンサクンに出して、指摘を自分で直す。",
        make: "活動報告書の初稿と、採点レポート",
        teacher: "数字と固有名詞で書けているか、志望理由書と食いちがっていないかを見る。書式と字数は、募集要項で確かめる。",
      },
      {
        no: 33,
        branch: "katsudo",
        title: "発表と討論",
        summary: "発表は結論から話し、討論は人の意見を受けてから話します。声に出して、時間をはかって練習します。",
        read: [
          { label: "図解の教科書「グループ討論・プレゼンテーション」", href: lec("apl-mensetsu-07") },
          { label: "カード「形式は募集要項で確かめる」", href: "/learn/mensetsu/19" },
        ],
        ai: [],
        aiDo: "自分のテーマを3分で話すメモを作り、声に出して時間をはかる。ほかの生徒がいれば、1つのお題で10分の討論をする。",
        make: "3分の発表メモ（結論・理由2つ・まとめ）",
        teacher: "時間をはかる役と、聞き役をする。結論が最初にあるか、時間内に終わるかを見る。",
      },
    ],
  },
  {
    key: "chokuzen",
    name: "直前の枝",
    color: "#B42318",
    who: "出願する全員",
    aim: "出す前の点検と、結果のあとの動き方を決める。",
    sessions: [
      {
        no: 34,
        branch: "chokuzen",
        title: "出願書類の最終点検",
        summary: "出す前に、書類を1つずつ点検します。締切の日時と出し方は、募集要項で確かめます。",
        read: [
          { label: "図解の教科書「出願から合格まで：スケジュールと併願」", href: lec("apl-sogo-08") },
          { label: "カード「字数と指示を守る」", href: "/learn/shiboriyusho/16" },
        ],
        ai: ["tensakun"],
        aiDo: "提出する書類を、点検表にそって1つずつ確かめる。最後にテンサクンに出して、誤字と字数を見る。",
        make: "点検ずみの出願書類と、点検表（書類の数・字数・大学名と学部名・締切・出し方）",
        teacher: "締切の日時・出し方・必要な書類の数を、募集要項を見ながら、生徒と一緒に声に出して確かめる。",
      },
      {
        no: 35,
        branch: "chokuzen",
        title: "結果のあと",
        summary: "結果がどちらでも、次にやることが決まっているようにします。待つあいだも、教科の学習は続けます。",
        read: [
          { label: "カード「年内入試と一般選抜を並べて考える」", href: "/learn/daigaku/19" },
          { label: "図解の教科書「出願から合格まで：スケジュールと併願」", href: lec("apl-sogo-08") },
        ],
        ai: [],
        aiDo: "結果が出る日と、その次の出願の締切を1枚にならべる。うまくいかなかったときに受ける入試と、きょうから始める教科を決める。",
        make: "次の出願と、一般選抜への切りかえの計画",
        teacher: "結果を待つあいだも、教科の学習を止めないことを伝える。次に受ける入試の出願の締切を、募集要項で一緒に確かめる。",
      },
    ],
  },
];

/** 幹と枝を合わせた回の数 */
export const COURSE_TOTAL = SOGO_TOTAL + SOGO_BRANCHES.reduce((a, b) => a + b.sessions.length, 0);

// ---- 教科の個別指導コース ----

export interface KyokaStep {
  no: number;
  when: string;
  title: string;
  student: string;
  teacher: string;
  /** 使うページ */
  tools: { label: string; href: string }[];
}

export const KYOKA_STEPS: KyokaStep[] = [
  {
    no: 1,
    when: "はじめの週",
    title: "いまの場所を知る",
    student: "学年の「5教科まとめテスト」か、前の学年の単元模試を2〜3個受ける。",
    teacher: "点を見て、正解が6割に届かない単元に印をつける。「さかのぼり」で、もどる単元を決める。",
    tools: [
      { label: "学年ごとの総復習（まとめテスト）", href: "/learn/gakunen" },
      { label: "さかのぼり", href: "/learn/sakanobori" },
    ],
  },
  {
    no: 2,
    when: "はじめの週",
    title: "ひとりずつの計画をつくる",
    student: "先生と一緒に、今月やる単元を決める。",
    teacher: "「学校でいま習っている単元」と「もどる単元」を、週に2〜3単元の目安でならべ、学習計画表に書く。",
    tools: [{ label: "学校の教科の地図（全単元）", href: "/learn/school" }],
  },
  {
    no: 3,
    when: "毎回の授業",
    title: "1単元を「授業 → 練習 → 単元模試」で進める",
    student: "図解の授業（または音声で進む授業）を見て、練習し、単元模試で確かめる。",
    teacher: "はじめに単元を指定する（先生用のページの「課題」で出せる）。机を回って質問を受け、手が止まっている生徒に声をかける。",
    tools: [{ label: "音声で進む授業の一覧", href: "/learn/jugyo" }],
  },
  {
    no: 4,
    when: "週に1回",
    title: "先生用のページで確かめる",
    student: "家でも、同じアカウントで続きを進める。",
    teacher: "「声をかけたい人」、課題の「まだ」の人、赤い数字（正解が6割に届かない単元）を見る。1人1分が目安。",
    tools: [],
  },
  {
    no: 5,
    when: "定期テストの2週間前から",
    title: "範囲の確認テストで仕上げる",
    student: "範囲の確認テストを解き、まちがえた単元の授業にもどって、もう一度解く。",
    teacher: "先生用のページの「課題」で、範囲の単元をえらんで確認テストを出す（画面で解く・自動で採点・1回に5単元まで）。紙で配るときは、範囲テストメーカーで印刷する。",
    tools: [
      { label: "範囲テストメーカー", href: "/learn/test-maker" },
      { label: "学年末テスト対策（1月8日〜2月）", href: "/learn/gakunenmatsu" },
    ],
  },
  {
    no: 6,
    when: "月に1回",
    title: "保護者に知らせて、計画を見直す",
    student: "できるようになった単元を、先生と確かめる。",
    teacher: "先生用のページで「月ごとの学習レポート」（図でみる1枚）を印刷し、ひとことを足して渡す。文章で伝えるときは、報告文の下書きを使う。次の月の単元を決める。",
    tools: [{ label: "保護者向けお知らせのひな形", href: "/learn/sensei/oshirase" }],
  },
];

/** 60分の授業の型（目安） */
export const KYOKA_LESSON: { time: string; title: string; text: string }[] = [
  { time: "はじめの5分", title: "単元を決める", text: "学校の進み具合に合わせて、先生が1つ指定する。" },
  { time: "30分", title: "授業 → 練習", text: "生徒が自分の端末で進める。先生は机を回って質問を受ける。" },
  { time: "15分", title: "単元模試", text: "6割に届かなければ「さかのぼり」か、次回にもう一度。" },
  { time: "おわりの10分", title: "家の分を決める", text: "次の単元の授業を見てくる、など。" },
];

/** 先生が声をかける目安 */
export const KYOKA_RULES: { sign: string; act: string }[] = [
  { sign: "7日以上、使っていない", act: "次の授業で、ひとこと声をかける。家でやる分を小さくする。" },
  { sign: "5問以上解いて、正解が6割に届かない", act: "授業で先に取り上げる。「さかのぼり」で、もどる単元を探す。" },
  { sign: "単元模試が6割をこえた", act: "次の単元へ進む。計画表に印をつける。" },
];
