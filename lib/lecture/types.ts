// 「図解レクチャー」(/learn/lecture/<単元id>) のデータの型。
// 塾の授業の「なぜそうなるか・しくみ」の部分。①覚える (カード)・②鍛える (ドリル) の前に読む。
// 図 (Figure) は絵ではなく「決まった型にデータを入れる」と components/lecture が描く。
// 文字列の中の {{ }} は強調 (黄色のマーカー)。formula では「変わった部分」の印になる。

/** 図の部品の色。サイトの色に対応 (navy 紺・blue 青・yellow 黄・red 赤・plain 白)。 */
export type Tone = "navy" | "blue" | "yellow" | "red" | "plain";

/** 箱ひとつ (流れ・循環・因果・木で共通)。 */
export interface FigNode {
  label: string;
  /** 箱の中の小さい説明 (1行くらい) */
  sub?: string;
  tone?: Tone;
}

interface FigureBase {
  /** 図の見出し (例「回路を水の流れにたとえる」) */
  title: string;
  /** 読み上げ用の説明。省くと、データから自動で文を作る。 */
  desc?: string;
  /** 図の下の注 (1〜2文) */
  note?: string;
}

/** 流れ・手順：箱と矢印。row=横並び (スマホ幅と、4つ以上のときは縦に積む)、col=縦並び。 */
export interface FlowFigure extends FigureBase {
  type: "flow";
  dir?: "row" | "col";
  steps: FigNode[];
  /** 矢印に添える言葉。arrows[i] は steps[i] → steps[i+1] の矢印。 */
  arrows?: (string | undefined)[];
}

/** くり返す循環：3〜6個の箱を輪にならべ、時計回りの矢印でつなぐ。 */
export interface CycleFigure extends FigureBase {
  type: "cycle";
  steps: FigNode[];
  /** 輪の真ん中の言葉 (例「御恩と奉公」) */
  center?: string;
}

/** 比較表：2〜4列。rows[i].label は行の見出し (省略可)。cells の数は columns と同じ。 */
export interface CompareFigure extends FigureBase {
  type: "compare";
  columns: { title: string; tone?: Tone }[];
  rows: { label?: string; cells: string[] }[];
}

/** 年表：年＋できごと。eras は時代の区切り (from〜to 年)。 */
export interface TimelineFigure extends FigureBase {
  type: "timeline";
  eras?: { label: string; from: number; to: number }[];
  events: {
    year: number;
    /** 年の表示を変えたいとき (例「1274・1281」) */
    yearLabel?: string;
    label: string;
    /** 大事なできごとは黄色 */
    key?: boolean;
  }[];
}

/** 原因→結果：いくつかの原因が1つの結果に集まり、そのあと chain で結果が続く。 */
export interface CauseFigure extends FigureBase {
  type: "cause";
  causes: FigNode[];
  effect: FigNode;
  /** 結果からさらに続く流れ (省略可) */
  chain?: FigNode[];
}

/** 数直線：min〜max の目もり、点・区間・移動の矢印。 */
export interface NumberLineFigure extends FigureBase {
  type: "numberline";
  min: number;
  max: number;
  /** 目もりの間隔 (既定 1) */
  tick?: number;
  /** 数字を書く間隔 (既定 tick) */
  labelEvery?: number;
  points?: { x: number; label?: string; tone?: Tone }[];
  /** 区間。open で端を白丸 (その数をふくまない) にする。 */
  ranges?: { from: number; to: number; label?: string; openFrom?: boolean; openTo?: boolean; tone?: Tone }[];
  /** 移動の矢印 (from → to)。上に弧で描く。row で段をずらす。 */
  moves?: { from: number; to: number; label?: string; tone?: Tone; row?: number }[];
}

/** 線分図：同じものさしで横の帯をならべる (割合・倍・和差など)。 */
export interface BarArea extends FigureBase {
  type: "area";
  kind: "bar";
  /** ものさしの最大 (既定は帯の合計の最大) */
  max?: number;
  bars: {
    /** 帯の左の名前 (例「もとにする量」) */
    label: string;
    parts: { value: number; label?: string; tone?: Tone }[];
    /** 帯の右に書く量 (例「200円」) */
    total?: string;
  }[];
  /** 帯の下の共通の目もり (例 割合の 0・0.5・1) */
  scale?: { at: number; label: string }[];
  /** 目もりの名前 (例「割合」) */
  scaleLabel?: string;
}

/** 面積図：横 (w)×たて (h) の長方形を、下をそろえて左から並べる (つるかめ算・速さ・割合)。 */
export interface RectArea extends FigureBase {
  type: "area";
  kind: "rect";
  rects: {
    w: number;
    h: number;
    /** 中に書く言葉 (例「比べる量 60」) */
    label?: string;
    wLabel?: string;
    hLabel?: string;
    tone?: Tone;
  }[];
}

export type AreaFigure = BarArea | RectArea;

/** 分類の木：根から枝分かれ。 */
export interface TreeNode extends FigNode {
  children?: TreeNode[];
}
export interface TreeFigure extends FigureBase {
  type: "tree";
  root: TreeNode;
}

/** 式 (文) の変形をステップで。expr の {{ }} が「変わった部分」。note は右の説明。 */
export interface FormulaFigure extends FigureBase {
  type: "formula";
  /** label は式の前の小さな札 (例「mRNA」)。 */
  steps: { label?: string; expr: string; note?: string }[];
  /** 英文など、等幅でなく本文の字体で見せたいとき */
  prose?: boolean;
}

/** 色相環：色相を時計回りに輪に並べる（美術）。hex は画面に出す色の目安。pairs は補色などを結ぶ線（hues の番号）。 */
export interface ColorWheelFigure extends FigureBase {
  type: "colorwheel";
  hues: { label: string; hex: string }[];
  pairs?: [number, number][];
  /** 輪の真ん中の言葉 */
  center?: string;
}
/** 色見本の帯：明度・彩度の段階や配色の例を、色の四角で横に並べる（美術）。 */
export interface SwatchesFigure extends FigureBase {
  type: "swatches";
  rows: {
    /** 帯の左の名前（例「明度」） */
    label: string;
    items: { hex: string; label?: string }[];
    /** 帯の両はしの言葉（例 ["低い（暗い）", "高い（明るい）"]） */
    ends?: [string, string];
  }[];
}
/** 構図の型：枠の中に、構図の補助線と主役の形を描いた小さな見本を並べる（美術・写真）。 */
export type CompositionKind = "thirds" | "symmetry" | "triangle" | "diagonal" | "scurve" | "center" | "horizon" | "radial" | "sphere" | "cube" | "onepoint" | "twopoint" | "aerial" | "overlap" | "band" | "grid4" | "ichimatsu" | "uroko" | "seigaiha" | "shippo" | "kikko";
export interface CompositionFigure extends FigureBase {
  type: "composition";
  items: { kind: CompositionKind; label: string; sub?: string }[];
}
export type Figure =
  | CompositionFigure
  | ColorWheelFigure
  | SwatchesFigure
  | FlowFigure
  | CycleFigure
  | CompareFigure
  | TimelineFigure
  | CauseFigure
  | NumberLineFigure
  | AreaFigure
  | TreeFigure
  | FormulaFigure;

export type FigureType = Figure["type"];

/** 資料の写真・図版（Wikimedia Commons などの自由に使える画像。public/media/ に保存したもの） */
export interface LecturePhoto {
  /** public からのパス（例 /media/commons/j-sci-1-kazan/showa-shinzan.jpg） */
  src: string;
  width: number;
  height: number;
  /** 画像の内容を言葉で（読み上げ用） */
  alt: string;
  /** 資料の説明（何が写っていて、本文のどこと関係するか） */
  caption: string;
  credit: {
    /** 作者（Commons の Artist。不明なら「作者不明」） */
    author: string;
    /** ライセンス名（Public domain / CC0 / CC BY 4.0 / CC BY-SA 4.0 など） */
    license: string;
    licenseUrl?: string;
    /** Commons のファイルページの URL */
    source: string;
  };
}

/**
 * 名作の引用（朗読つき）。著作権が切れた作品だけ（青空文庫・Project Gutenberg・米国政府の演説など）。
 * 本文は出典と一字一句照合したもの。音声は scripts/manzai-tts.ts が public/audio/recite/<キー>.mp3 に作る。
 */
export interface Recitation {
  lang: "ja" | "en";
  /** 引用の本文（行分けは \n）。ja はルビ《》可 */
  text: string;
  /** 英語のときの日本語訳（自分で訳したもの） */
  ja?: string;
  /** 作者と作品（例：夏目漱石『こころ』／Abraham Lincoln, Gettysburg Address, 1863） */
  cite: string;
  /** 照合した出典のページ（青空文庫の作品ページ・Gutenberg・archives.gov など） */
  source: string;
  /** 朗読用の読み（ja：古文の現代読み・難読語のひらがな。en：ふつうは不要） */
  say?: string;
  /** 朗読の声（en：male=低めの男声 / female=女声、gb=イギリス英語。ja：male / female） */
  voice?: "male" | "female";
  accent?: "us" | "gb";
}

export interface LectureSection {
  heading: string;
  /** 2〜5文。{{ }} で強調。節の要点。 */
  body: string;
  /** 教科書本文にあたる説明（段落ごと）。理科・社会で、教科書を読まなくても学べるように。{{ }} は重要語。 */
  reading?: string[];
  figure?: Figure;
  /** 資料（写真・図版） */
  photos?: LecturePhoto[];
  /** 名作の引用（朗読つき）。本文のあとに置く */
  recite?: Recitation[];
  /** この節で「謎」が解けるとき、その答え（2〜4文）。Lecture.mystery と対になる */
  reveal?: string;
  /** 節の終わりの「次が気になる」ひとこと（1文）。最後の節には置かない */
  cliff?: string;
}

/** 物語化パート（史実・事実をもとにした創作。読んで覚えやすくする） */
export type LectureStory =
  | {
      kind: "novel";
      title: string;
      /** 段落（会話は「」で）。合計800〜1600字 */
      paragraphs: string[];
      /** 朗読で読み違えやすい語の読み（例 { "武蔵国": "むさしのくに" }）。画面の文は変えない */
      sayFix?: Record<string, string>;
      /** 段落ごとの読み上げ文（段落の番号 → 文）。単独の漢字（風・元・土 など）を正しい読みのひらがなにしたもの。あれば sayFix より優先 */
      say?: Record<number, string>;
      /** 創作であることと、史実・事実との関係（何が史実で、何が想像か） */
      note: string;
    }
  | {
      kind: "manga4";
      title: string;
      /** 4コマ。場面のト書きと、せりふ（art があるときは絵の中のふきだしになるので、1コマ3行・1行18字まで） */
      panels: { scene: string; lines: { who: string; text: string }[]; art?: ComicArt }[];
      note: string;
    }
  | {
      kind: "manzai";
      title: string;
      /** ボケとツッコミの2人（名前） */
      cast: [string, string];
      /** say = 音声で読ませる文（読み違えやすい語をひらがなにするなど）。なければ text から作る */
      lines: { who: string; text: string; say?: string }[];
      note: string;
    };

export interface Lecture {
  /** 学校の地図 (lib/school) の単元 id */
  unit: string;
  /** 小学校の単元名をルビつきで（例：垂直《すいちょく》・平行と四角形）。ページの見出しに使う。なければ地図の単元名。 */
  nameRuby?: string;
  title: string;
  /** 導入：なぜ学ぶか・身近な例 (2〜3文) */
  hook: string;
  /** 導入の「謎」：読み進めると解ける問い（1〜2文）。答えは、ある節の reveal に置く */
  mystery?: string;
  /**
   * 謎解きミッション：読者を「名探偵」に見立て、もっと大きな目的のために謎解きを託す。
   * from = 依頼人（架空の立場。例「市立歴史博物館の学芸員」）、request = 依頼文（なぜこの謎を解いてほしいのか、2〜3文）、
   * thanks = 謎が解けたあとの依頼人からのお礼（解けた答えが何に役立つか、1〜2文）
   */
  mission?: { from: string; request: string; thanks: string };
  sections: LectureSection[];
  /** 物語化パート（小説・4コマ・漫才）。節のあと、まちがい・確認の前に置く */
  story?: LectureStory;
  /** よくあるまちがい 2〜4個 */
  mistakes: { wrong: string; right: string; why: string }[];
  /** 確認の問い 2〜3個 (答えは開いて見る) */
  check: { q: string; a: string; why: string }[];
  /** 続けてやる教材 */
  next: { label: string; href: string }[];
}

/** 4コマを「絵」で見せるための指定（components/lecture/Comic.tsx が SVG で描く。新聞の4コマのような素朴な絵） */
export type ComicLook = "girl" | "boy" | "teacher";
export type ComicFace = "normal" | "smile" | "surprise" | "sweat" | "shout" | "think";
export type ComicFx = "!" | "?" | "sweat" | "idea" | "steam";
export type ComicProp =
  | "table" | "pancake" | "pancakeHard" | "honey" | "soup" | "straw" | "bubbles" | "splash"
  | "book" | "volcanoFlat" | "volcanoDome" | "rockWhite" | "rockBlack" | "shell" | "cliff" | "loupe"
  | "factory" | "tshirt" | "map" | "coin" | "scroll" | "helmet"
  | "board" | "flask" | "bulb" | "magnet" | "battery" | "sun" | "cloud" | "rain" | "plant" | "globe" | "building" | "ship" | "arrow";
export interface ComicArt {
  bg?: "plain" | "kitchen" | "class" | "outdoor";
  /** x は 0〜340（左→右）。ふきだしは右から順に並ぶので、先に話す人を右に置く */
  cast: { who: string; look: ComicLook; x: number; face?: ComicFace; flip?: boolean; fx?: ComicFx; hand?: [number, number] }[];
  /** 小道具。x 0〜340, y 0〜280（下が280）。s は大きさ（1 が基準）。text は board（札・ボード、8字まで）に書く字 */
  props?: { kind: ComicProp; x: number; y: number; s?: number; text?: string }[];
}
