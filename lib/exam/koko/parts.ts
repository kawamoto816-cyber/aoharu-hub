import type { DaimonSpec } from "../types";
import { ASK, BASIC, E_BUNPO, E_GOI, E_SAKUBUN, HARD, J_BUNGAKU, J_BUNPO, J_KANJI, J_KOTEN, M_DATA, M_KANSU, M_KAZU, M_ZUKEI, S_BUTSURI, S_CHIGAKU, S_KAGAKU, S_SEIBUTSU, SO_KINDAI, SO_KODAI, SO_NIHON, SO_SEKAI, STD } from "../chu";

// 県別の入試型の「大問の部品」。県ごとのデータ (data-*.ts) は、[部品, 配点, 小問の数] を並べるだけにする。
// 題は、中身がどの回でも合うように、広めの言い方にしてある。

const READ = "次の文章を読んで、あとの問いに答えなさい。";
const M_HEIMEN = M_ZUKEI.filter((u) => u !== "j-math-1-kukan");
const SO_KOMIN = { groups: ["公民的分野"] };
const civ = (...xs: string[]) => xs.map((x) => `j-soc-civ-${x}`);
const SEIJI = civ("kenpo", "jinken", "senkyo", "kokkai", "naikaku", "saibansho", "chiho");
const KEIZAI = civ("shohi", "shijo", "kigyo", "kinyu", "zaisei", "shakai-hosho");
const KOKUSAI = civ("gendai-shakai", "bunka", "goi", "kokusai", "chikyu");
const LISTEN = ["j-en-1-listening", "j-en-2-listening", "j-en-3-listening"];
const HANASU = ["j-ja-1-hanasu", "j-ja-2-hanasu", "j-ja-3-hanasu"];
const SETSUMEI = ["j-ja-1-setsumei", "j-ja-2-setsumei", "j-ja-3-ronsetsu"];

type Part = Omit<DaimonSpec, "points" | "count">;
const p = (title: string, mix: DaimonSpec["mix"], from: DaimonSpec["from"], extra: Partial<Part> = {}): Part => ({ title, lead: ASK, mix, from, ...extra });
const single = { prefer: "single" as const };
const material = { prefer: "material" as const };

export const PARTS = {
  // 数学
  keisan: p("計算・方程式", BASIC, { units: M_KAZU }, single),
  mkomon: p("小問集合", [0.5, 0.4, 0.1], undefined, single),
  shiki: p("式と方程式の利用", STD, { units: M_KAZU }, material),
  kansu: p("関数", STD, { units: M_KANSU }, material),
  ichiji: p("一次関数の利用", STD, { units: ["j-math-2-ichiji-kansu"] }, { ...material, alsoTag: "k-ichiji" }),
  zukei: p("図形", STD, { units: M_ZUKEI }, material),
  heimen: p("平面図形", STD, { units: M_HEIMEN }, material),
  kukan: p("空間図形・三平方の定理", STD, { units: ["j-math-1-kukan", "j-math-3-sanheiho"] }, { ...material, alsoTag: "k-kukan" }),
  data: p("データの活用・確率", STD, { units: M_DATA }, material),
  tokei: p("データの活用", STD, { units: ["j-math-1-data", "j-math-2-hakohige", "j-math-3-hyohon"] }, material),
  kakuritsu: p("確率", STD, { units: ["j-math-2-kakuritsu"] }, { ...material, alsoTag: "k-kakuritsu" }),
  msogo: p("総合問題", HARD, undefined),
  // 理科
  rkomon: p("小問集合", BASIC, undefined, single),
  butsuri: p("エネルギー（物理分野）", STD, { units: S_BUTSURI }, material),
  kagaku: p("物質（化学分野）", STD, { units: S_KAGAKU }, material),
  seibutsu: p("生命（生物分野）", STD, { units: S_SEIBUTSU }, material),
  chigaku: p("地球（地学分野）", STD, { units: S_CHIGAKU }, material),
  rsogo: p("分野をまたぐ問題", STD, undefined),
  // 英語
  listen: p("聞き取り", STD, { units: LISTEN }, { lead: "放送を聞いて、問いに答えなさい（ブラウザの読み上げで流れます。2回まで聞けます）。", poolTag: "k-listen" }),
  goi: p("語い・文法", BASIC, { units: [...E_GOI, ...E_BUNPO] }, single),
  gojun: p("語順・文の組み立て", STD, { units: E_BUNPO }, { lead: "次の語句を並べかえるなどして、正しい英文にしなさい。", kinds: ["order", "term"] }),
  taiwa: p("対話文・資料の読み取り", STD, { units: ["j-en-3-chobun"] }, { lead: "次の英文や資料を読んで、あとの問いに答えなさい。", poolTag: "k-taiwa" }),
  chobun: p("長文読解", STD, { units: ["j-en-3-chobun"] }, { lead: "次の英文を読んで、あとの問いに答えなさい。", prefer: "material", alsoTag: "k-chobun" }),
  eisaku: p("英作文", STD, { units: E_SAKUBUN }, { kinds: ["written"], alsoTag: "k-eisaku" }),
  // 国語
  kanji: p("漢字・語句", BASIC, { units: J_KANJI }, single),
  chishiki: p("漢字・語句・文法", BASIC, { units: [...J_KANJI, ...J_BUNPO] }, single),
  bunpo: p("文法・敬語", STD, { units: J_BUNPO }, single),
  setsumei: p("説明的な文章", STD, { units: SETSUMEI }, { lead: READ, ...material, alsoTag: "k-setsumei" }),
  bungaku: p("文学的な文章", STD, { units: J_BUNGAKU }, { lead: READ, ...material, alsoTag: "k-bungaku" }),
  koten: p("古典", STD, { units: J_KOTEN }, { lead: READ, ...material, alsoTag: "k-koten" }),
  hanashi: p("話し合い・発表", STD, { units: HANASU }, { lead: "次の文章や資料を読んで、あとの問いに答えなさい。", ...material, alsoTag: "k-hanashi" }),
  sakubun: p("作文", STD, { units: ["j-ja-2-ikenbun"] }, { lead: "次の条件に合わせて、文章を書きなさい。", poolTag: "k-sakubun" }),
  // 社会
  skomon: p("小問集合（3分野）", BASIC, undefined, single),
  sekai: p("世界の地理", STD, { units: SO_SEKAI }),
  nihon: p("日本の地理", STD, { units: SO_NIHON }),
  chiri: p("地理", STD, { units: [...SO_SEKAI, ...SO_NIHON] }),
  kodai: p("歴史（古代〜近世）", STD, { units: SO_KODAI }),
  kindai: p("歴史（近代〜現代）", STD, { units: SO_KINDAI }),
  rekishi: p("歴史", STD, { units: [...SO_KODAI, ...SO_KINDAI] }),
  komin: p("公民", STD, SO_KOMIN),
  seiji: p("公民（政治）", STD, { units: SEIJI }),
  keizai: p("公民（経済・くらし）", STD, { units: KEIZAI }),
  kokusai: p("公民（現代の社会・国際）", STD, { units: KOKUSAI }),
  ssogo: p("地理・歴史・公民の総合問題", STD, undefined),
} satisfies Record<string, Part>;

export type PartKey = keyof typeof PARTS;
/** [部品, 配点, 小問の数の目安] */
export type Row = [PartKey, number, number];

/** 文章・資料を1つ読む大問 (小問が多くても、1題の文章でまとまるように上限をおさえる) */
const ONE: PartKey[] = ["taiwa", "chobun", "setsumei", "bungaku", "koten", "hanashi"];

export function build(rows: Row[], mark = false): DaimonSpec[] {
  return rows.map(([key, points, n]) => {
    const part = PARTS[key] as Part;
    let lo: number, hi: number;
    if (key === "sakubun") lo = hi = 1;
    else if (key === "eisaku") [lo, hi] = [Math.min(n, 2), Math.min(n, 2)];
    else if (ONE.includes(key)) [lo, hi] = [Math.min(4, n), Math.max(4, Math.min(n, 7))];
    else [lo, hi] = [Math.max(2, Math.min(n - 1, 11)), Math.max(3, Math.min(n + 1, 12))];
    // 小問の配点が0点にならないように (各22点の県など)
    hi = Math.min(hi, points);
    lo = Math.min(lo, hi);
    return { ...part, points, count: [lo, hi], ...(mark ? { kinds: ["choice", "num"] as DaimonSpec["kinds"] } : {}) };
  });
}
