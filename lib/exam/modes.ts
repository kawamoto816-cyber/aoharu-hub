import type { Subject } from "@/lib/moshi/types";
import { KAMOKU_SCOPE, UNIV_EXAMS, getUnivExam } from "./univ";
import type { DaimonSpec, ExamChoice, ExamScope, ExamSpec, ModeId, ModeInfo } from "./types";

// 試験モードの定義。ここに書くのは「範囲・大問の数・各大問の出題元と配点・時間」だけ。
// 問題そのものは lib/moshi/data の単元模試と従来の大問から、lib/exam/build.ts が集めて組む (データが増えると自動で充実する)。
// 形式は一般的な出題の傾向を参考にした「〜型」で、実在の試験の公式な形式・問題の再現ではない。

export { EXAM_HOME, examPlayHref } from "./href";

export const NOTICE_COMMON =
  "問題はすべてアオハルラーンが作ったオリジナルの予想問題です。過去問や実際の試験問題ではありません。「〜型」は一般的な出題の傾向を参考にした練習用の形式で、実在の試験の公式な形式・難易度・配点を再現するものではありません。";

// ---- 中学の単元のまとまり (公立・私立の大問の出題元) ----

const M_KAZU = ["j-math-1-seifu", "j-math-1-moji", "j-math-1-hoteishiki", "j-math-2-shiki", "j-math-2-renritsu", "j-math-3-tenkai", "j-math-3-heihokon", "j-math-3-niji-hoteishiki"];
const M_KANSU = ["j-math-1-hirei", "j-math-2-ichiji-kansu", "j-math-3-kansu-ax2"];
const M_ZUKEI = ["j-math-1-heimen", "j-math-1-kukan", "j-math-2-heiko-godo", "j-math-2-sankaku-shikaku", "j-math-3-sojii", "j-math-3-en", "j-math-3-sanheiho"];
const M_DATA = ["j-math-1-data", "j-math-2-kakuritsu", "j-math-2-hakohige", "j-math-3-hyohon"];

const S_BUTSURI = ["j-sci-1-hikari", "j-sci-1-oto", "j-sci-1-chikara", "j-sci-2-denryu", "j-sci-2-jikai", "j-sci-2-seidenki", "j-sci-3-suiatsu", "j-sci-3-goryoku", "j-sci-3-undo", "j-sci-3-shigoto", "j-sci-3-kagaku-gijutsu"];
const S_KAGAKU = ["j-sci-1-busshitsu", "j-sci-1-kitai", "j-sci-1-suiyoeki", "j-sci-1-jotai", "j-sci-2-genshi", "j-sci-2-kagaku-henka", "j-sci-2-shitsuryo", "j-sci-3-ion", "j-sci-3-denchi", "j-sci-3-chuwa"];
const S_SEIBUTSU = ["j-sci-1-shokubutsu-bunrui", "j-sci-1-dobutsu-bunrui", "j-sci-2-saibo", "j-sci-2-shokubutsu", "j-sci-2-dobutsu", "j-sci-2-shigeki", "j-sci-3-saibo-bunretsu", "j-sci-3-iden", "j-sci-3-shinka", "j-sci-3-seitaikei"];
const S_CHIGAKU = ["j-sci-1-kazan", "j-sci-1-jishin", "j-sci-1-chiso", "j-sci-2-kisho", "j-sci-2-tenki", "j-sci-2-nihon-kisho", "j-sci-3-tentai", "j-sci-3-taiyokei"];

const E_GOI = ["j-en-1-onsei", "j-en-1-tango", "j-en-2-tango", "j-en-3-tango"];
const E_BUNPO = [
  "j-en-1-be", "j-en-1-ippan", "j-en-1-meishi", "j-en-1-daimeishi", "j-en-1-gimonshi", "j-en-1-meirei", "j-en-1-can", "j-en-1-shinkokei", "j-en-1-kakokei",
  "j-en-2-kako-shinko", "j-en-2-mirai", "j-en-2-jodoshi", "j-en-2-setsuzokushi", "j-en-2-there", "j-en-2-futeishi", "j-en-2-domeishi", "j-en-2-bunkei", "j-en-2-hikaku", "j-en-2-ukemi",
  "j-en-3-kanryo", "j-en-3-kanryo-shinko", "j-en-3-futeishi", "j-en-3-bunshi", "j-en-3-kankei", "j-en-3-kansetsu", "j-en-3-katei",
];
const E_DOKKAI = ["j-en-3-chobun", "j-en-1-listening", "j-en-2-listening", "j-en-3-listening"];
const E_SAKUBUN = ["j-en-1-eisakubun", "j-en-2-eisakubun", "j-en-3-eisakubun"];

const J_KANJI = ["j-ja-1-kanji", "j-ja-1-goi", "j-ja-2-kanji", "j-ja-2-goi", "j-ja-3-kanji", "j-ja-3-goi"];
const J_BUNPO = ["j-ja-1-bunpo-tani", "j-ja-1-bunpo-seibun", "j-ja-1-bunpo-hinshi", "j-ja-2-bunpo-yogen", "j-ja-2-bunpo-fuzoku", "j-ja-2-keigo", "j-ja-3-bunpo"];
const J_SETSUMEI = ["j-ja-1-setsumei", "j-ja-2-setsumei", "j-ja-3-ronsetsu", "j-ja-1-kaku", "j-ja-2-ikenbun", "j-ja-3-hihyo", "j-ja-1-hanasu", "j-ja-2-hanasu", "j-ja-3-hanasu"];
const J_BUNGAKU = ["j-ja-1-monogatari", "j-ja-1-shi", "j-ja-2-tanka", "j-ja-2-shosetsu", "j-ja-3-haiku", "j-ja-3-shosetsu"];
const J_KOTEN = ["j-ja-1-kobun", "j-ja-1-kanbun", "j-ja-2-kobun", "j-ja-2-kanshi", "j-ja-3-kobun", "j-ja-3-kanbun"];

const SO_SEKAI = ["j-soc-geo-sekai-sugata", "j-soc-geo-seikatsu", "j-soc-geo-asia", "j-soc-geo-europe", "j-soc-geo-africa", "j-soc-geo-north-america", "j-soc-geo-south-america", "j-soc-geo-oceania"];
const SO_NIHON = ["j-soc-geo-nihon-sugata", "j-soc-geo-chiiki-chosa", "j-soc-geo-nihon-tokushoku", "j-soc-geo-kyushu", "j-soc-geo-chugoku-shikoku", "j-soc-geo-kinki", "j-soc-geo-chubu", "j-soc-geo-kanto", "j-soc-geo-tohoku", "j-soc-geo-hokkaido"];
const SO_KODAI = ["j-soc-hist-toraekata", "j-soc-hist-bunmei", "j-soc-hist-nihon-naritachi", "j-soc-hist-kodai-kokka", "j-soc-hist-heian", "j-soc-hist-kamakura", "j-soc-hist-muromachi", "j-soc-hist-tenka-toitsu", "j-soc-hist-edo-seiritsu", "j-soc-hist-edo-tenkai"];
const SO_KINDAI = ["j-soc-hist-kaikoku", "j-soc-hist-meiji-ishin", "j-soc-hist-rikken", "j-soc-hist-taisho", "j-soc-hist-sekai-taisen", "j-soc-hist-sengo", "j-soc-hist-gendai"];

/** 単元のまとまり (check-exam が、地図にある単元かを確かめる) */
export const UNIT_GROUPS: Record<string, string[]> = { M_KAZU, M_KANSU, M_ZUKEI, M_DATA, S_BUTSURI, S_KAGAKU, S_SEIBUTSU, S_CHIGAKU, E_GOI, E_BUNPO, E_DOKKAI, E_SAKUBUN, J_KANJI, J_BUNPO, J_SETSUMEI, J_BUNGAKU, J_KOTEN, SO_SEKAI, SO_NIHON, SO_KODAI, SO_KINDAI };

const BASIC: [number, number, number] = [0.7, 0.3, 0];
const STD: [number, number, number] = [0.3, 0.5, 0.2];
const HARD: [number, number, number] = [0, 0.4, 0.6];

const sec = (title: string, lead: string, points: number, count: [number, number], mix: [number, number, number], from?: DaimonSpec["from"], extra: Partial<DaimonSpec> = {}): DaimonSpec => ({ title, lead, points, count, mix, from, ...extra });
/**
 * 題に分野の名前を並べる大問 (「平面図形・空間図形」)。題は、じっさいに出た小問の分野だけで作る (lib/exam/build.ts の daimonTitle)。
 * template の {t} に分野の名前を「・」でつないで入れる。title (一覧・選ぶ画面に出す題) は全分野を入れたもの。
 * same を渡すと、分野の単元をあわせたものが same と同じか確かめる (単元のまとまりと書きわすれがないように)
 */
function tsec(template: string, lead: string, points: number, count: [number, number], mix: [number, number, number], topics: [string, string[]][], extra: Partial<DaimonSpec> = {}, same?: string[]): DaimonSpec {
  const units = topics.flatMap(([, us]) => us);
  if (same && (same.length !== units.length || same.some((u) => !units.includes(u)))) throw new Error(`tsec「${template}」: 分野の単元が ${same.join(",")} と合わない`);
  const ts = topics.map(([label, us]) => ({ label, units: us }));
  return { ...sec(template.replace("{t}", ts.map((t) => t.label).join("・")), lead, points, count, mix, { units }, extra), topics: ts, titleTemplate: template };
}
const ASK = "次の問いに答えなさい。";

// ---- 中学の5教科 (地図の教科 key → 模試の教科) ----

export const CHU_SUBJECTS: { key: string; subject: Subject; name: string }[] = [
  { key: "math", subject: "math", name: "数学" },
  { key: "rika", subject: "sci", name: "理科" },
  { key: "eigo", subject: "eng", name: "英語" },
  { key: "kokugo", subject: "ja", name: "国語" },
  { key: "shakai", subject: "soc", name: "社会" },
];

/** 公立高校入試型: 教科ごとの大問構成 (各 50分・100点) */
const KORITSU: Record<string, DaimonSpec[]> = {
  math: [
    sec("小問集合（計算・基本）", ASK, 24, [8, 10], BASIC, { units: M_KAZU }, { prefer: "single" }),
    tsec("{t}", ASK, 14, [3, 6], STD, [["式の計算", ["j-math-1-seifu", "j-math-1-moji", "j-math-2-shiki", "j-math-3-tenkai"]], ["平方根", ["j-math-3-heihokon"]], ["方程式", ["j-math-1-hoteishiki", "j-math-2-renritsu", "j-math-3-niji-hoteishiki"]]], {}, M_KAZU),
    sec("関数", ASK, 18, [3, 6], STD, { units: M_KANSU }),
    tsec("{t}", ASK, 18, [3, 6], STD, [["平面図形", ["j-math-1-heimen", "j-math-2-heiko-godo", "j-math-2-sankaku-shikaku", "j-math-3-sojii", "j-math-3-en"]], ["三平方の定理", ["j-math-3-sanheiho"]], ["空間図形", ["j-math-1-kukan"]]], {}, M_ZUKEI),
    tsec("{t}", ASK, 14, [3, 6], STD, [["データの活用", ["j-math-1-data", "j-math-2-hakohige"]], ["確率", ["j-math-2-kakuritsu"]], ["標本調査", ["j-math-3-hyohon"]]], {}, M_DATA),
    sec("総合問題", ASK, 12, [2, 5], HARD),
  ],
  rika: [
    sec("小問集合（4分野）", ASK, 20, [6, 8], BASIC, undefined, { prefer: "single" }),
    sec("エネルギー（物理分野）", ASK, 20, [4, 7], STD, { units: S_BUTSURI }),
    sec("物質（化学分野）", ASK, 20, [4, 7], STD, { units: S_KAGAKU }),
    sec("生命（生物分野）", ASK, 20, [4, 7], STD, { units: S_SEIBUTSU }),
    sec("地球（地学分野）", ASK, 20, [4, 7], STD, { units: S_CHIGAKU }),
  ],
  eigo: [
    tsec("{t}", ASK, 24, [8, 10], BASIC, [["語い", E_GOI], ["文法", E_BUNPO]], { prefer: "single" }),
    sec("語順・文の組み立て", "次の語句を並べかえて、正しい英文にしなさい。", 16, [3, 5], STD, { units: E_BUNPO }, { kinds: ["order", "term"] }),
    sec("対話文・資料の読み取り", ASK, 20, [3, 6], STD, { units: [...E_DOKKAI, ...E_BUNPO] }, { prefer: "material", alsoTag: "k-taiwa" }),
    sec("長文読解", "次の英文を読んで、あとの問いに答えなさい。", 25, [4, 7], STD, { units: E_DOKKAI }, { prefer: "material", alsoTag: "k-chobun" }),
    sec("英作文", ASK, 15, [1, 3], STD, { units: E_SAKUBUN }, { kinds: ["written"] }),
  ],
  kokugo: [
    tsec("{t}", ASK, 20, [6, 10], BASIC, [["漢字", ["j-ja-1-kanji", "j-ja-2-kanji", "j-ja-3-kanji"]], ["語句", ["j-ja-1-goi", "j-ja-2-goi", "j-ja-3-goi"]]], { prefer: "single" }, J_KANJI),
    tsec("{t}", ASK, 12, [3, 5], STD, [["文法", ["j-ja-1-bunpo-tani", "j-ja-1-bunpo-seibun", "j-ja-1-bunpo-hinshi", "j-ja-2-bunpo-yogen", "j-ja-2-bunpo-fuzoku", "j-ja-3-bunpo"]], ["敬語", ["j-ja-2-keigo"]]], {}, J_BUNPO),
    sec("説明的な文章", "次の文章を読んで、あとの問いに答えなさい。", 26, [4, 7], STD, { units: J_SETSUMEI }, { prefer: "material" }),
    sec("文学的な文章", "次の文章を読んで、あとの問いに答えなさい。", 24, [4, 7], STD, { units: J_BUNGAKU }, { prefer: "material" }),
    sec("古典", "次の文章を読んで、あとの問いに答えなさい。", 18, [3, 6], STD, { units: J_KOTEN }, { prefer: "material" }),
  ],
  shakai: [
    sec("世界の地理", ASK, 20, [4, 7], STD, { units: SO_SEKAI }),
    sec("日本の地理", ASK, 20, [4, 7], STD, { units: SO_NIHON }),
    sec("歴史（古代〜近世）", ASK, 20, [4, 7], STD, { units: SO_KODAI }),
    sec("歴史（近代〜現代）", ASK, 20, [4, 7], STD, { units: SO_KINDAI }),
    sec("公民", ASK, 20, [4, 7], STD, { groups: ["公民的分野"] }),
  ],
};

/** 共通テスト型 (高校): まずは 数学Ⅰ・A型 と 英語リーディング型 の枠。マーク式なので選択・数値だけ */
const MARK: DaimonSpec["kinds"] = ["choice", "num"];
// 大問の数と配点は、大学入試センターの過去問 (令和7・8年度の本試験) で確かめた (docs/kyotsu-kakomon.md)。
const KYOTSU: Record<string, { name: string; scopeLabel: string; subjectKey: string; subject: Subject; minutes: number; groups?: string[]; /** 一覧の見出し (省略＝国語・数学・英語・情報) */ category?: string; sections: DaimonSpec[] }> = {
  "kokugo": {
    name: "国語型",
    scopeLabel: "現代の国語・言語文化・論理国語・文学国語・古典探究",
    subjectKey: "kokugo",
    subject: "ja",
    minutes: 90,
    sections: [
      sec("第1問　論理的な文章（評論）", "次の文章を読んで、後の問いに答えよ。", 45, [4, 6], STD, { units: ["h-jpn-ronri-hyoron", "h-jpn-ronri-kozo", "h-jpn-ronri-yoyaku", "h-jpn-gen-ronri", "h-jpn-bungaku-hyoron", "h-jpn-ronri-yogo", "h-jpn-gen-goi", "h-jpn-gen-kanji"] }, { kinds: MARK, prefer: "material", alsoTag: "hyoron" }),
      tsec("第2問　文学的な文章（{t}）", "次の文章を読んで、後の問いに答えよ。", 45, [4, 6], STD, [["小説", ["h-jpn-bungaku-shosetsu", "h-jpn-bungaku-hyogen", "h-jpn-bunka-kindai"]], ["詩歌", ["h-jpn-bungaku-shi", "h-jpn-bungaku-tanka", "h-jpn-bunka-shiika"]]], { kinds: MARK, prefer: "material", alsoTag: "shosetsu" }),
      sec("第3問　実用的な文章・資料", "次の資料を読んで、後の問いに答えよ。", 20, [2, 4], STD, { units: ["h-jpn-ronri-shiryo", "h-jpn-gen-jitsuyo", "h-jpn-gen-hokoku", "h-jpn-gen-iken", "h-jpn-gen-hanasu"] }, { kinds: MARK, prefer: "material", alsoTag: "jitsuyo" }),
      sec("第4問　古文", "次の文章を読んで、後の問いに答えよ。", 45, [4, 6], STD, { units: ["h-jpn-koten-monogatari", "h-jpn-koten-nikki", "h-jpn-koten-waka", "h-jpn-koten-keigo", "h-jpn-koten-joshi", "h-jpn-koten-joshiki", "h-jpn-koten-shikibetsu", "h-jpn-bunka-kobun-dokkai", "h-jpn-bunka-kobun-tango", "h-jpn-bunka-jodoshi", "h-jpn-bunka-yogen"] }, { kinds: MARK, prefer: "material", alsoTag: "kobun" }),
      sec("第5問　漢文", "次の文章を読んで、後の問いに答えよ。", 45, [4, 6], STD, { units: ["h-jpn-koten-shiso", "h-jpn-koten-gentei", "h-jpn-koten-gimon", "h-jpn-koten-hikaku", "h-jpn-koten-hitei", "h-jpn-koten-shieki", "h-jpn-bunka-kanshi", "h-jpn-bunka-kundoku", "h-jpn-bunka-saidoku", "h-jpn-bunka-koji"] }, { kinds: MARK, prefer: "material", alsoTag: "kanbun" }),
    ],
  },
  "math1a": {
    name: "数学Ⅰ・A型",
    scopeLabel: "数学Ⅰ・数学A",
    subjectKey: "math",
    subject: "math",
    minutes: 70,
    groups: ["数学Ⅰ", "数学A"],
    sections: [
      tsec("第1問　{t}", "次の問いに答えよ。", 30, [4, 8], STD, [["数と式", ["h-math-1-shiki", "h-math-1-jissu", "h-math-1-futoshiki", "h-math-1-shugo"]], ["図形と計量", ["h-math-1-sankakuhi", "h-math-1-teiri", "h-math-1-keiryo"]]], { kinds: MARK }),
      tsec("第2問　{t}", "次の問いに答えよ。", 30, [4, 8], STD, [["二次関数", ["h-math-1-nijikansu", "h-math-1-saidai", "h-math-1-nijihoteishiki"]], ["データの分析", ["h-math-1-data"]]], { kinds: MARK, prefer: "material" }),
      sec("第3問　図形の性質", "次の問いに答えよ。", 20, [3, 6], STD, { units: ["h-math-a-sankakukei", "h-math-a-en", "h-math-a-kukan"] }, { kinds: MARK }),
      tsec("第4問　{t}", "次の問いに答えよ。", 20, [3, 6], STD, [["場合の数と確率", ["h-math-a-baai", "h-math-a-kakuritsu", "h-math-a-joken"]], ["整数の性質", ["h-math-a-yakusu", "h-math-a-gojo", "h-math-a-nshin"]]], { kinds: MARK }),
    ],
  },
  "math2bc": {
    name: "数学Ⅱ・B・C型",
    scopeLabel: "数学Ⅱ・数学B・数学C",
    subjectKey: "math",
    subject: "math",
    minutes: 70,
    groups: ["数学Ⅱ", "数学B", "数学C"],
    sections: [
      tsec("第1問　{t}", "次の問いに答えよ。", 15, [3, 5], STD, [["三角関数", ["h-math-2-sankaku", "h-math-2-kahou"]], ["図形と方程式", ["h-math-2-chokusen", "h-math-2-en", "h-math-2-kiseki"]]], { kinds: MARK }),
      tsec("第2問　{t}", "次の問いに答えよ。", 15, [3, 5], STD, [["指数関数", ["h-math-2-shisu"]], ["対数関数", ["h-math-2-taisu"]], ["式と証明", ["h-math-2-shomei"]], ["複素数と方程式", ["h-math-2-fukuso", "h-math-2-koji"]]], { kinds: MARK }),
      tsec("第3問　{t}", "次の問いに答えよ。", 22, [4, 6], STD, [["微分法", ["h-math-2-bibun"]], ["積分法", ["h-math-2-sekibun"]]], { kinds: MARK }),
      sec("第4問　数列", "次の問いに答えよ。", 16, [3, 5], STD, { units: ["h-math-b-tosa", "h-math-b-sigma", "h-math-b-zenka", "h-math-b-kino"] }, { kinds: MARK }),
      sec("第5問　統計的な推測", "次の問いに答えよ。", 16, [3, 5], STD, { units: ["h-math-b-bunpu", "h-math-b-nikou", "h-math-b-suitei", "h-math-b-kentei"] }, { kinds: MARK }),
      tsec("第6問　{t}", "次の問いに答えよ。", 16, [3, 5], STD, [["ベクトル", ["h-math-c-heimen", "h-math-c-kukan", "h-math-c-zukei"]], ["平面上の曲線", ["h-math-c-nijikyokusen", "h-math-c-baikai"]], ["複素数平面", ["h-math-c-fukuso"]]], { kinds: MARK }),
    ],
  },
  "eng-r": {
    name: "英語リーディング型",
    scopeLabel: "高校英語（読解）",
    subjectKey: "english",
    subject: "eng",
    minutes: 80,
    sections: [
      sec("第1問　短いメッセージ・掲示の読み取り", "次の英文を読み、問いに答えよ。", 6, [2, 3], BASIC, { units: ["h-eng-skill-chobun", "h-eng-vocab-kaiwa"] }, { kinds: MARK, prefer: "material", poolTag: "r1" }),
      sec("第2問　案内文と利用者の声（事実と意見）", "次の英文を読み、問いに答えよ。", 12, [4, 4], STD, { units: ["h-eng-skill-chobun"] }, { kinds: MARK, prefer: "material", poolTag: "r2" }),
      sec("第3問　短い物語・体験の読み取り", "次の英文を読み、問いに答えよ。", 9, [3, 3], STD, { units: ["h-eng-skill-chobun"] }, { kinds: MARK, prefer: "material", poolTag: "r3" }),
      sec("第4問　下書きの推敲（コメントをもとに直す）", "下書きと、それに付いたコメントを読み、問いに答えよ。", 12, [4, 4], STD, { units: ["h-eng-skill-chobun"] }, { kinds: MARK, prefer: "material", poolTag: "r4w" }),
      sec("第5問　複数の資料の読み取り", "次の英文を読み、問いに答えよ。", 16, [4, 5], STD, { units: ["h-eng-skill-chobun"] }, { kinds: MARK, prefer: "material", poolTag: "r4" }),
      sec("第6問　物語文（あらすじを整理する）", "次の英文を読み、問いに答えよ。", 12, [4, 5], STD, { units: ["h-eng-skill-chobun"] }, { kinds: MARK, prefer: "material", poolTag: "r5" }),
      sec("第7問　説明文（発表の準備）", "次の英文を読み、問いに答えよ。", 16, [5, 5], HARD, { units: ["h-eng-skill-chobun"] }, { kinds: MARK, prefer: "material", poolTag: "r6" }),
      sec("第8問　意見文の構想（複数の意見と資料）", "意見文を書く手順にそって資料を読み、問いに答えよ。", 17, [5, 5], HARD, { units: ["h-eng-skill-chobun"] }, { kinds: MARK, prefer: "material", poolTag: "r8" }),
    ],
  },
  "eng-l": {
    name: "英語リスニング型",
    scopeLabel: "高校英語（リスニング）",
    subjectKey: "english",
    subject: "eng",
    minutes: 30,
    sections: [
      sec("第1問　短い発話の聞き取り", "英文を聞き、問いに答えよ。", 28, [7, 8], BASIC, { units: ["h-eng-skill-listening"] }, { kinds: MARK, prefer: "single", poolTag: "l1" }),
      sec("第2問　短い対話の聞き取り", "対話を聞き、問いに答えよ。", 12, [3, 3], BASIC, { units: ["h-eng-skill-listening"] }, { kinds: MARK, poolTag: "l2" }),
      sec("第3問　対話の聞き取り", "対話を聞き、問いに答えよ。", 18, [6, 6], STD, { units: ["h-eng-skill-listening"] }, { kinds: MARK, poolTag: "l2" }),
      sec("第4問　条件に合うものを選ぶ", "英文を聞き、条件に最も合うものを選べ。", 12, [3, 4], STD, { units: ["h-eng-skill-listening"] }, { kinds: MARK, poolTag: "l3" }),
      sec("第5問　講義の聞き取り", "英文を聞き、問いに答えよ。", 16, [3, 3], HARD, { units: ["h-eng-skill-listening"] }, { kinds: MARK, poolTag: "l4" }),
      sec("第6問　長めの対話・話し合い", "話し合いを聞き、問いに答えよ。", 14, [4, 4], HARD, { units: ["h-eng-skill-listening"] }, { kinds: MARK, poolTag: "l6" }),
    ],
  },
  "joho1": {
    name: "情報Ⅰ型",
    scopeLabel: "情報Ⅰ",
    subjectKey: "info",
    subject: "math",
    minutes: 60,
    sections: [
      sec("第1問　小問集合（情報社会・デジタル・ネットワーク）", "次の問いに答えよ。", 20, [4, 6], BASIC, { units: ["h-info-1-media", "h-info-1-moral", "h-info-1-chizai", "h-info-1-digital", "h-info-1-assyuku", "h-info-1-network", "h-info-1-computer"] }, { kinds: MARK, prefer: "single" }),
      tsec("第2問　{t}", "次の問いに答えよ。", 30, [3, 6], STD, [["情報デザイン", ["h-info-1-design", "h-info-1-hyogen"]], ["モデル化とシミュレーション", ["h-info-1-model", "h-info-1-system"]]], { kinds: MARK }),
      sec("第3問　アルゴリズムとプログラミング", "次の問いに答えよ。", 25, [3, 5], STD, { units: ["h-info-1-algorithm", "h-info-1-program"] }, { kinds: MARK }),
      sec("第4問　データの活用", "次の問いに答えよ。", 25, [3, 5], STD, { units: ["h-info-1-data"] }, { kinds: MARK, alsoTag: "joho-4" }),
    ],
  },
  "phyb": {
    name: "物理基礎型",
    scopeLabel: "物理基礎",
    subjectKey: "science",
    subject: "sci",
    minutes: 30,
    category: "理科",
    groups: ["物理基礎"],
    sections: [
      sec("第1問　小問集合", "次の問いに答えよ。", 16, [4, 4], BASIC, { units: ["h-sci-phyb-undo", "h-sci-phyb-hosoku", "h-sci-phyb-energy", "h-sci-phyb-netsu", "h-sci-phyb-nami", "h-sci-phyb-oto", "h-sci-phyb-denryu", "h-sci-phyb-koryu", "h-sci-phyb-riyo"] }, { kinds: MARK, prefer: "single" }),
      sec("第2問　運動とエネルギー（実験・探究）", "次の問いに答えよ。", 16, [4, 4], STD, { units: ["h-sci-phyb-undo", "h-sci-phyb-hosoku", "h-sci-phyb-energy"] }, { kinds: MARK }),
      tsec("第3問　{t}", "次の問いに答えよ。", 18, [5, 5], STD, [["熱", ["h-sci-phyb-netsu"]], ["波", ["h-sci-phyb-nami", "h-sci-phyb-oto"]], ["電気", ["h-sci-phyb-denryu", "h-sci-phyb-koryu", "h-sci-phyb-riyo"]]], { kinds: MARK }),
    ],
  },
  "chemb": {
    name: "化学基礎型",
    scopeLabel: "化学基礎",
    subjectKey: "science",
    subject: "sci",
    minutes: 30,
    category: "理科",
    groups: ["化学基礎"],
    sections: [
      sec("第1問　小問集合（物質の構成・物質の変化）", "次の問いに答えよ。", 30, [8, 10], STD, { units: ["h-sci-chemb-bunri", "h-sci-chemb-genso", "h-sci-chemb-genshi", "h-sci-chemb-ion", "h-sci-chemb-kyoyu", "h-sci-chemb-kinzoku", "h-sci-chemb-mol", "h-sci-chemb-hannoshiki", "h-sci-chemb-san", "h-sci-chemb-chuwa", "h-sci-chemb-sanka", "h-sci-chemb-denchi"] }, { kinds: MARK, prefer: "single" }),
      sec("第2問　物質の変化（身近な題材の総合問題）", "次の問いに答えよ。", 20, [3, 5], HARD, { units: ["h-sci-chemb-mol", "h-sci-chemb-hannoshiki", "h-sci-chemb-san", "h-sci-chemb-chuwa", "h-sci-chemb-sanka", "h-sci-chemb-denchi"] }, { kinds: MARK }),
    ],
  },
  "biob": {
    name: "生物基礎型",
    scopeLabel: "生物基礎",
    subjectKey: "science",
    subject: "sci",
    minutes: 30,
    category: "理科",
    groups: ["生物基礎"],
    sections: [
      tsec("第1問　{t}", "次の問いに答えよ。", 16, [4, 5], STD, [["生物の特徴", ["h-sci-biob-tayosei", "h-sci-biob-saibo", "h-sci-biob-taisha"]], ["遺伝子とそのはたらき", ["h-sci-biob-dna", "h-sci-biob-bunretsu", "h-sci-biob-hatsugen"]]], { kinds: MARK }),
      sec("第2問　ヒトのからだの調節", "次の問いに答えよ。", 18, [5, 6], STD, { units: ["h-sci-biob-taieki", "h-sci-biob-shinkei", "h-sci-biob-meneki"] }, { kinds: MARK }),
      sec("第3問　生物の多様性と生態系", "次の問いに答えよ。", 16, [4, 5], STD, { units: ["h-sci-biob-sento", "h-sci-biob-biome", "h-sci-biob-seitaikei", "h-sci-biob-hozen"] }, { kinds: MARK }),
    ],
  },
  "earthb": {
    name: "地学基礎型",
    scopeLabel: "地学基礎",
    subjectKey: "science",
    subject: "sci",
    minutes: 30,
    category: "理科",
    groups: ["地学基礎"],
    sections: [
      tsec("第1問　{t}", "次の問いに答えよ。", 20, [6, 7], STD, [["固体地球", ["h-sci-earthb-katachi", "h-sci-earthb-naibu", "h-sci-earthb-plate", "h-sci-earthb-jishin", "h-sci-earthb-kazan"]], ["地球の歴史", ["h-sci-earthb-chiso", "h-sci-earthb-rekishi"]]], { kinds: MARK }),
      sec("第2問　大気と海洋", "次の問いに答えよ。", 10, [3, 3], STD, { units: ["h-sci-earthb-taiki", "h-sci-earthb-junkan"] }, { kinds: MARK }),
      sec("第3問　宇宙", "次の問いに答えよ。", 10, [3, 3], STD, { units: ["h-sci-earthb-uchu", "h-sci-earthb-taiyokei"] }, { kinds: MARK }),
      sec("第4問　自然災害と環境", "次の問いに答えよ。", 10, [3, 3], STD, { units: ["h-sci-earthb-saigai", "h-sci-earthb-jishin", "h-sci-earthb-kazan", "h-sci-earthb-junkan"] }, { kinds: MARK }),
    ],
  },
  "phy": {
    name: "物理型",
    scopeLabel: "物理",
    subjectKey: "science",
    subject: "sci",
    minutes: 60,
    category: "理科",
    groups: ["物理"],
    sections: [
      sec("第1問　小問集合", "次の問いに答えよ。", 25, [4, 6], BASIC, { units: ["h-sci-phy-hoshabutsu", "h-sci-phy-goutai", "h-sci-phy-undoryo", "h-sci-phy-enundo", "h-sci-phy-tanshindo", "h-sci-phy-baninryoku", "h-sci-phy-kitai", "h-sci-phy-netsurikigaku", "h-sci-phy-hado", "h-sci-phy-doppler", "h-sci-phy-hikari", "h-sci-phy-denba", "h-sci-phy-condenser", "h-sci-phy-chokuryu", "h-sci-phy-jiba", "h-sci-phy-yudo", "h-sci-phy-koryu", "h-sci-phy-denshi", "h-sci-phy-genshi"] }, { kinds: MARK, prefer: "single" }),
      sec("第2問　力学", "次の問いに答えよ。", 25, [4, 6], STD, { units: ["h-sci-phy-hoshabutsu", "h-sci-phy-goutai", "h-sci-phy-undoryo", "h-sci-phy-enundo", "h-sci-phy-tanshindo", "h-sci-phy-baninryoku"] }, { kinds: MARK }),
      tsec("第3問　{t}", "次の問いに答えよ。", 25, [4, 6], STD, [["熱", ["h-sci-phy-kitai", "h-sci-phy-netsurikigaku"]], ["波", ["h-sci-phy-hado", "h-sci-phy-doppler", "h-sci-phy-hikari"]]], { kinds: MARK }),
      tsec("第4問　{t}", "次の問いに答えよ。", 25, [4, 6], STD, [["電磁気", ["h-sci-phy-denba", "h-sci-phy-condenser", "h-sci-phy-chokuryu", "h-sci-phy-jiba", "h-sci-phy-yudo", "h-sci-phy-koryu"]], ["原子", ["h-sci-phy-denshi", "h-sci-phy-genshi"]]], { kinds: MARK }),
    ],
  },
  "chem": {
    name: "化学型",
    scopeLabel: "化学",
    subjectKey: "science",
    subject: "sci",
    minutes: 60,
    category: "理科",
    groups: ["化学"],
    sections: [
      sec("第1問　物質の状態", "次の問いに答えよ。", 20, [4, 5], STD, { units: ["h-sci-chem-jotai", "h-sci-chem-kitai", "h-sci-chem-yoeki", "h-sci-chem-kesho"] }, { kinds: MARK }),
      tsec("第2問　{t}", "次の問いに答えよ。", 20, [4, 5], STD, [["反応とエネルギー", ["h-sci-chem-energy", "h-sci-chem-denchi", "h-sci-chem-denki"]], ["反応の速さと平衡", ["h-sci-chem-sokudo", "h-sci-chem-heiko", "h-sci-chem-denri"]]], { kinds: MARK }),
      sec("第3問　無機物質", "次の問いに答えよ。", 20, [4, 5], STD, { units: ["h-sci-chem-hikinzoku", "h-sci-chem-kinzoku"] }, { kinds: MARK }),
      tsec("第4問　{t}", "次の問いに答えよ。", 20, [4, 5], STD, [["有機化合物", ["h-sci-chem-yuki", "h-sci-chem-shibo", "h-sci-chem-hokozoku"]], ["高分子化合物", ["h-sci-chem-tennen", "h-sci-chem-gosei"]]], { kinds: MARK }),
      sec("第5問　総合問題（身のまわりの物質）", "次の問いに答えよ。", 20, [3, 4], HARD, { units: ["h-sci-chem-jotai", "h-sci-chem-kitai", "h-sci-chem-yoeki", "h-sci-chem-kesho", "h-sci-chem-energy", "h-sci-chem-denchi", "h-sci-chem-denki", "h-sci-chem-sokudo", "h-sci-chem-heiko", "h-sci-chem-denri", "h-sci-chem-hikinzoku", "h-sci-chem-kinzoku", "h-sci-chem-yuki", "h-sci-chem-shibo", "h-sci-chem-hokozoku", "h-sci-chem-tennen", "h-sci-chem-gosei"] }, { kinds: MARK }),
    ],
  },
  "bio": {
    name: "生物型",
    scopeLabel: "生物",
    subjectKey: "science",
    subject: "sci",
    minutes: 60,
    category: "理科",
    groups: ["生物"],
    sections: [
      tsec("第1問　{t}", "次の問いに答えよ。", 20, [4, 5], STD, [["生命の起源と進化", ["h-sci-bio-shinka"]], ["系統", ["h-sci-bio-keito"]]], { kinds: MARK }),
      sec("第2問　細胞と代謝", "次の問いに答えよ。", 20, [4, 5], STD, { units: ["h-sci-bio-tanpaku", "h-sci-bio-kokyu", "h-sci-bio-kogosei"] }, { kinds: MARK }),
      tsec("第3問　{t}", "次の問いに答えよ。", 20, [4, 5], STD, [["遺伝情報とその発現", ["h-sci-bio-chosetsu", "h-sci-bio-biotech", "h-sci-bio-genbun"]], ["発生", ["h-sci-bio-dobutsu-hassei", "h-sci-bio-shokubutsu-hassei"]]], { kinds: MARK }),
      sec("第4問　刺激の受容と環境応答", "次の問いに答えよ。", 20, [4, 5], STD, { units: ["h-sci-bio-juyo", "h-sci-bio-kodo", "h-sci-bio-oto"] }, { kinds: MARK }),
      sec("第5問　生態と環境", "次の問いに答えよ。", 20, [4, 5], STD, { units: ["h-sci-bio-kotaigun", "h-sci-bio-seitaikei"] }, { kinds: MARK }),
    ],
  },
  "earth": {
    name: "地学型",
    scopeLabel: "地学",
    subjectKey: "science",
    subject: "sci",
    minutes: 60,
    category: "理科",
    groups: ["地学"],
    sections: [
      sec("第1問　分野をまたぐ総合問題", "次の問いに答えよ。", 18, [4, 5], STD, { units: ["h-sci-earth-kozo", "h-sci-earth-plate", "h-sci-earth-henseki", "h-sci-earth-kobutsu", "h-sci-earth-chishi", "h-sci-earth-koseibutsu", "h-sci-earth-taiki", "h-sci-earth-kisho", "h-sci-earth-kaiyo", "h-sci-earth-wakusei", "h-sci-earth-kosei", "h-sci-earth-ginga"] }, { kinds: MARK, prefer: "single" }),
      sec("第2問　固体地球", "次の問いに答えよ。", 15, [3, 4], STD, { units: ["h-sci-earth-kozo", "h-sci-earth-plate", "h-sci-earth-henseki", "h-sci-earth-kobutsu"] }, { kinds: MARK }),
      tsec("第3問　{t}", "次の問いに答えよ。", 28, [6, 7], STD, [["地質", ["h-sci-earth-chishi"]], ["地球の歴史", ["h-sci-earth-koseibutsu"]]], { kinds: MARK }),
      tsec("第4問　{t}", "次の問いに答えよ。", 21, [5, 6], STD, [["大気", ["h-sci-earth-taiki", "h-sci-earth-kisho"]], ["海洋", ["h-sci-earth-kaiyo"]]], { kinds: MARK }),
      sec("第5問　宇宙", "次の問いに答えよ。", 18, [4, 5], STD, { units: ["h-sci-earth-wakusei", "h-sci-earth-kosei", "h-sci-earth-ginga"] }, { kinds: MARK }),
    ],
  },
  "geo": {
    name: "地理総合・地理探究型",
    scopeLabel: "地理総合・地理探究",
    subjectKey: "geohist",
    subject: "soc",
    minutes: 60,
    category: "地理歴史・公民",
    groups: ["地理総合", "地理探究"],
    sections: [
      tsec("第1問　地理総合：{t}", "次の問いに答えよ。", 13, [4, 4], STD, [["生活文化", ["h-geo-sogo-shukyo", "h-geo-sogo-musubi"]], ["地球的課題", ["h-geo-sogo-kankyo", "h-geo-sogo-shigen", "h-geo-sogo-jinko", "h-geo-sogo-toshi"]]], { kinds: MARK }),
      tsec("第2問　地理総合：{t}", "次の問いに答えよ。", 12, [4, 4], STD, [["地図", ["h-geo-sogo-gis", "h-geo-sogo-jisa"]], ["地域調査", ["h-geo-sogo-chosa"]], ["防災", ["h-geo-sogo-bosai"]]], { kinds: MARK }),
      sec("第3問　世界の自然環境と自然災害", "次の問いに答えよ。", 21, [5, 6], STD, { units: ["h-geo-sogo-chikei", "h-geo-sogo-kiko", "h-geo-tankyu-chikei", "h-geo-tankyu-kiko"] }, { kinds: MARK }),
      sec("第4問　資源と産業", "次の問いに答えよ。", 17, [4, 5], STD, { units: ["h-geo-tankyu-nogyo", "h-geo-tankyu-shigen", "h-geo-tankyu-kogyo", "h-geo-tankyu-kotsu"] }, { kinds: MARK }),
      tsec("第5問　{t}", "次の問いに答えよ。", 20, [5, 6], STD, [["人口", ["h-geo-tankyu-jinko"]], ["都市", ["h-geo-tankyu-toshi"]], ["生活文化", ["h-geo-tankyu-minzoku", "h-geo-tankyu-kokka"]]], { kinds: MARK }),
      tsec("第6問　{t}", "次の問いに答えよ。", 17, [4, 5], STD, [["世界の地誌", ["h-geo-tankyu-higashiasia", "h-geo-tankyu-minamiasia", "h-geo-tankyu-nishiasia", "h-geo-tankyu-europe", "h-geo-tankyu-russia", "h-geo-tankyu-america", "h-geo-tankyu-oceania"]], ["日本", ["h-geo-tankyu-nihon"]]], { kinds: MARK }),
    ],
  },
  "nihonshi": {
    name: "歴史総合・日本史探究型",
    scopeLabel: "歴史総合・日本史探究",
    subjectKey: "geohist",
    subject: "soc",
    minutes: 60,
    category: "地理歴史・公民",
    groups: ["歴史総合", "日本史探究"],
    sections: [
      sec("第1問　歴史総合（近現代の世界と日本）", "次の問いに答えよ。", 25, [6, 8], STD, { units: ["h-hist-sogo-18c", "h-hist-sogo-sangyo", "h-hist-sogo-kakumei", "h-hist-sogo-meiji", "h-hist-sogo-teikoku", "h-hist-sogo-nisshin", "h-hist-sogo-ww1", "h-hist-sogo-taishu", "h-hist-sogo-kyoko", "h-hist-sogo-ww2", "h-hist-sogo-sengo", "h-hist-sogo-reisen", "h-hist-sogo-datsu", "h-hist-sogo-kodo", "h-hist-sogo-global"] }, { kinds: MARK }),
      sec("第2問　テーマ史（時代をまたぐ問題）", "次の問いに答えよ。", 15, [4, 5], STD, { units: ["h-hist-jp-genshi", "h-hist-jp-kofun", "h-hist-jp-asuka", "h-hist-jp-nara", "h-hist-jp-heian", "h-hist-jp-insei", "h-hist-jp-kamakura", "h-hist-jp-muromachi", "h-hist-jp-shokuho", "h-hist-jp-edo-seiritsu", "h-hist-jp-edo-keizai", "h-hist-jp-edo-doyo", "h-hist-jp-bakumatsu", "h-hist-jp-meiji", "h-hist-jp-nichiro", "h-hist-jp-taisho", "h-hist-jp-senso", "h-hist-jp-senryo", "h-hist-jp-kodo", "h-hist-jp-gendai"] }, { kinds: MARK, prefer: "single" }),
      sec("第3問　古代", "次の問いに答えよ。", 15, [4, 5], STD, { units: ["h-hist-jp-genshi", "h-hist-jp-kofun", "h-hist-jp-asuka", "h-hist-jp-nara", "h-hist-jp-heian"] }, { kinds: MARK }),
      sec("第4問　中世", "次の問いに答えよ。", 15, [4, 5], STD, { units: ["h-hist-jp-insei", "h-hist-jp-kamakura", "h-hist-jp-muromachi", "h-hist-jp-shokuho"] }, { kinds: MARK }),
      sec("第5問　近世", "次の問いに答えよ。", 15, [4, 5], STD, { units: ["h-hist-jp-edo-seiritsu", "h-hist-jp-edo-keizai", "h-hist-jp-edo-doyo"] }, { kinds: MARK }),
      tsec("第6問　{t}", "次の問いに答えよ。", 15, [4, 5], STD, [["近代", ["h-hist-jp-bakumatsu", "h-hist-jp-meiji", "h-hist-jp-nichiro", "h-hist-jp-taisho", "h-hist-jp-senso"]], ["現代", ["h-hist-jp-senryo", "h-hist-jp-kodo", "h-hist-jp-gendai"]]], { kinds: MARK }),
    ],
  },
  "sekaishi": {
    name: "歴史総合・世界史探究型",
    scopeLabel: "歴史総合・世界史探究",
    subjectKey: "geohist",
    subject: "soc",
    minutes: 60,
    category: "地理歴史・公民",
    groups: ["歴史総合", "世界史探究"],
    sections: [
      sec("第1問　歴史総合（近現代の世界と日本）", "次の問いに答えよ。", 25, [6, 8], STD, { units: ["h-hist-sogo-18c", "h-hist-sogo-sangyo", "h-hist-sogo-kakumei", "h-hist-sogo-meiji", "h-hist-sogo-teikoku", "h-hist-sogo-nisshin", "h-hist-sogo-ww1", "h-hist-sogo-taishu", "h-hist-sogo-kyoko", "h-hist-sogo-ww2", "h-hist-sogo-sengo", "h-hist-sogo-reisen", "h-hist-sogo-datsu", "h-hist-sogo-kodo", "h-hist-sogo-global"] }, { kinds: MARK }),
      sec("第2問　古代の世界", "次の問いに答えよ。", 21, [5, 6], STD, { units: ["h-hist-w-orient", "h-hist-w-greece", "h-hist-w-india", "h-hist-w-china-kodai"] }, { kinds: MARK }),
      sec("第3問　中世のアジアとヨーロッパ", "次の問いに答えよ。", 18, [4, 5], STD, { units: ["h-hist-w-tou", "h-hist-w-yuboku", "h-hist-w-islam", "h-hist-w-chusei", "h-hist-w-sougen", "h-hist-w-minshin", "h-hist-w-teikoku"] }, { kinds: MARK }),
      tsec("第4問　{t}の世界", "次の問いに答えよ。", 18, [4, 5], STD, [["近世", ["h-hist-w-daikokai", "h-hist-w-shuken"]], ["近代", ["h-hist-w-kakumei", "h-hist-w-19c", "h-hist-w-teikokushugi"]]], { kinds: MARK }),
      sec("第5問　現代の世界", "次の問いに答えよ。", 18, [4, 5], STD, { units: ["h-hist-w-taisen", "h-hist-w-reisen", "h-hist-w-gendai"] }, { kinds: MARK }),
    ],
  },
  "rinri": {
    name: "公共・倫理型",
    scopeLabel: "公共・倫理",
    subjectKey: "civics",
    subject: "soc",
    minutes: 60,
    category: "地理歴史・公民",
    groups: ["公共", "倫理"],
    sections: [
      sec("第1問　公共（社会のしくみと私たち）", "次の問いに答えよ。", 12, [4, 4], STD, { units: ["h-civ-kokyo-seinen", "h-civ-kokyo-shiso", "h-civ-kokyo-kenpo", "h-civ-kokyo-jinken", "h-civ-kokyo-tosei", "h-civ-kokyo-chiho", "h-civ-kokyo-senkyo"] }, { kinds: MARK }),
      sec("第2問　公共（経済・国際社会と持続可能性）", "次の問いに答えよ。", 13, [4, 4], STD, { units: ["h-civ-kokyo-keiyaku", "h-civ-kokyo-shijo", "h-civ-kokyo-kinyu", "h-civ-kokyo-rodo", "h-civ-kokyo-kokusai-seiji", "h-civ-kokyo-kokusai-keizai", "h-civ-kokyo-jizoku"] }, { kinds: MARK }),
      tsec("第3問　源流思想（{t}）", "次の問いに答えよ。", 28, [8, 9], STD, [["ギリシア", ["h-civ-rinri-greece"]], ["宗教", ["h-civ-rinri-christ", "h-civ-rinri-islam", "h-civ-rinri-bukkyo"]], ["中国", ["h-civ-rinri-china"]]], { kinds: MARK, alsoTag: "rinri-genryu" }),
      sec("第4問　日本の思想", "次の問いに答えよ。", 15, [4, 5], STD, { units: ["h-civ-rinri-nihon", "h-civ-rinri-kindai-nihon"] }, { kinds: MARK, alsoTag: "rinri-nihon" }),
      sec("第5問　西洋近現代の思想", "次の問いに答えよ。", 16, [4, 5], STD, { units: ["h-civ-rinri-renaissance", "h-civ-rinri-keiken", "h-civ-rinri-keiyaku", "h-civ-rinri-kant", "h-civ-rinri-kori", "h-civ-rinri-jitsuzon", "h-civ-rinri-pragma", "h-civ-rinri-gendai"] }, { kinds: MARK }),
      sec("第6問　現代の課題と倫理", "次の問いに答えよ。", 16, [4, 5], STD, { units: ["h-civ-rinri-seinen", "h-civ-rinri-seimei", "h-civ-rinri-kankyo", "h-civ-rinri-joho"] }, { kinds: MARK }),
    ],
  },
  "seikei": {
    name: "公共・政治経済型",
    scopeLabel: "公共・政治・経済",
    subjectKey: "civics",
    subject: "soc",
    minutes: 60,
    category: "地理歴史・公民",
    groups: ["公共", "政治・経済"],
    sections: [
      sec("第1問　公共（社会のしくみと私たち）", "次の問いに答えよ。", 12, [4, 4], STD, { units: ["h-civ-kokyo-seinen", "h-civ-kokyo-shiso", "h-civ-kokyo-kenpo", "h-civ-kokyo-jinken", "h-civ-kokyo-tosei", "h-civ-kokyo-chiho", "h-civ-kokyo-senkyo"] }, { kinds: MARK }),
      sec("第2問　公共（経済・国際社会と持続可能性）", "次の問いに答えよ。", 13, [4, 4], STD, { units: ["h-civ-kokyo-keiyaku", "h-civ-kokyo-shijo", "h-civ-kokyo-kinyu", "h-civ-kokyo-rodo", "h-civ-kokyo-kokusai-seiji", "h-civ-kokyo-kokusai-keizai", "h-civ-kokyo-jizoku"] }, { kinds: MARK }),
      sec("第3問　民主政治と日本国憲法", "次の問いに答えよ。", 19, [5, 6], STD, { units: ["h-civ-seikei-genri", "h-civ-seikei-kenpo", "h-civ-seikei-jinken", "h-civ-seikei-kokkai", "h-civ-seikei-saiban", "h-civ-seikei-chiho", "h-civ-seikei-senkyo"] }, { kinds: MARK }),
      sec("第4問　経済のしくみ", "次の問いに答えよ。", 19, [5, 6], STD, { units: ["h-civ-seikei-taisei", "h-civ-seikei-shijo", "h-civ-seikei-shotoku", "h-civ-seikei-kinyu", "h-civ-seikei-zaisei", "h-civ-seikei-nihon"] }, { kinds: MARK }),
      tsec("第5問　{t}", "次の問いに答えよ。", 18, [5, 6], STD, [["国際政治", ["h-civ-seikei-kokuren", "h-civ-seikei-heiwa"]], ["国際経済", ["h-civ-seikei-boeki", "h-civ-seikei-togo"]]], { kinds: MARK }),
      tsec("第6問　{t}", "次の問いに答えよ。", 19, [5, 6], STD, [["労働", ["h-civ-seikei-rodo"]], ["社会保障", ["h-civ-seikei-shakaihosho"]]], { kinds: MARK, alsoTag: "seikei-6" }),
    ],
  },
};

// 「地理総合/歴史総合/公共」型: 3つの範囲から2つをえらぶ (共通テストの受験上の注意。各50点)。大問の分け方は目安 (公式の大問の数と同じではない)
const SOGO: Record<"geo" | "hist" | "kokyo", { name: string; parts: [string, string[]][] }> = {
  geo: { name: "地理総合", parts: [["地図と世界の生活文化・自然環境", ["h-geo-sogo-gis", "h-geo-sogo-jisa", "h-geo-sogo-shukyo", "h-geo-sogo-musubi", "h-geo-sogo-chikei", "h-geo-sogo-kiko"]], ["地球的課題と地域の調査・防災", ["h-geo-sogo-kankyo", "h-geo-sogo-shigen", "h-geo-sogo-jinko", "h-geo-sogo-toshi", "h-geo-sogo-chosa", "h-geo-sogo-bosai"]]] },
  hist: { name: "歴史総合", parts: [["近代化と私たち", ["h-hist-sogo-18c", "h-hist-sogo-sangyo", "h-hist-sogo-kakumei", "h-hist-sogo-meiji", "h-hist-sogo-teikoku", "h-hist-sogo-nisshin"]], ["国際秩序の変化・大衆化・グローバル化と私たち", ["h-hist-sogo-ww1", "h-hist-sogo-taishu", "h-hist-sogo-kyoko", "h-hist-sogo-ww2", "h-hist-sogo-sengo", "h-hist-sogo-reisen", "h-hist-sogo-datsu", "h-hist-sogo-kodo", "h-hist-sogo-global"]]] },
  kokyo: { name: "公共", parts: [["社会のしくみと私たち", ["h-civ-kokyo-seinen", "h-civ-kokyo-shiso", "h-civ-kokyo-kenpo", "h-civ-kokyo-jinken", "h-civ-kokyo-tosei", "h-civ-kokyo-chiho", "h-civ-kokyo-senkyo"]], ["経済・国際社会と持続可能性", ["h-civ-kokyo-keiyaku", "h-civ-kokyo-shijo", "h-civ-kokyo-kinyu", "h-civ-kokyo-rodo", "h-civ-kokyo-kokusai-seiji", "h-civ-kokyo-kokusai-keizai", "h-civ-kokyo-jizoku"]]] },
};
const sogoOf = (a: keyof typeof SOGO, b: keyof typeof SOGO): (typeof KYOTSU)[string] => ({
  name: `${SOGO[a].name}＋${SOGO[b].name}型`,
  scopeLabel: `${SOGO[a].name}・${SOGO[b].name}（「地理総合/歴史総合/公共」から2つ。大問の分け方は目安）`,
  subjectKey: a === "kokyo" || b === "kokyo" ? "civics" : "geohist",
  subject: "soc",
  minutes: 60,
  category: "地理歴史・公民",
  groups: [SOGO[a].name, SOGO[b].name],
  sections: [a, b].flatMap((k, i) => SOGO[k].parts.map(([t, units], j) => sec(`第${i * 2 + j + 1}問　${SOGO[k].name}（${t}）`, "次の問いに答えよ。", 25, [6, 7], STD, { units }, { kinds: MARK }))),
});
KYOTSU["sogo-geo-hist"] = sogoOf("geo", "hist");
KYOTSU["sogo-geo-kokyo"] = sogoOf("geo", "kokyo");
KYOTSU["sogo-hist-kokyo"] = sogoOf("hist", "kokyo");

// ---- モードの説明 ----

export const MODES: ModeInfo[] = [
  {
    id: "koritsu",
    name: "公立高校入試型",
    target: "中3向け",
    catch: "中学3年間の範囲から、5教科を各50分・100点で",
    lead: "中1〜中3の全範囲から、よく出る分野ごとに大問を組みます。数学は大問6題、ほかの教科は大問5題。時間になると自動で提出します。",
    notice: "都道府県ごとに実際の入試の形式・難しさはちがいます。ここでは一般的な公立入試の傾向を参考にした練習用の形式です。",
    pick: "subject",
    subjects: CHU_SUBJECTS.map((s) => ({ key: s.key, name: s.name })),
    minuteOptions: [],
  },
  {
    id: "kyotsu",
    name: "共通テスト型",
    target: "高校向け",
    catch: "マーク式の大問構成で、国語・数学・英語・情報Ⅰ・理科・地理歴史・公民",
    lead: "選択肢と数値の答えだけで解くマーク式の練習です。高校の範囲の問題が集まるほど、出題が充実していきます。",
    notice: "大学入学共通テストの公式の問題・形式ではありません。大問の分け方・時間は練習のための目安です。",
    pick: "subject",
    subjects: Object.entries(KYOTSU).map(([key, v]) => ({ key, name: v.name, category: v.category ?? "国語・数学・英語・情報" })),
    minuteOptions: [],
  },
  {
    id: "daigaku",
    name: "大学別型",
    target: "高校向け",
    catch: "早慶上智・MARCH・関関同立・国公立の出題形式に寄せて、英語・数学・国語・地歴・理科を",
    lead: "大学ごとの大問の数・時間・問い方（長文読解・英作文・現代文・古文・漢文・正誤判定・史料・記述・論述）に寄せた練習です。解くたびに問題の組み合わせが変わり、まちがえた単元は次の回に多めに出せます。",
    notice: "各大学の公式の問題・形式ではありません。公表・報道されている出題の傾向を参考にした練習用の「〜大学型」で、学部・年度によって実際の形式はちがいます。志望学部の過去問と募集要項で必ず確かめてください。",
    pick: "subject",
    subjects: UNIV_EXAMS.map((x) => ({ key: x.key, name: `${x.univ}型　${x.kamoku}`, category: x.tier })),
    minuteOptions: [],
  },
  {
    id: "shiritsu",
    name: "私立入試型",
    target: "中3向け",
    catch: "教科と範囲を自由にえらんで、標準〜発展を多めに",
    lead: "志望校の出題範囲に合わせて、教科と単元・時間をえらびます。基本・標準・応用・総合の4題で、公立入試型より発展の問題を多めにします。",
    notice: "特定の学校の入試を再現するものではありません。志望校の過去の出題傾向は、学校の募集要項や先生に確かめてください。",
    pick: "subject-units",
    subjects: CHU_SUBJECTS.map((s) => ({ key: s.key, name: s.name })),
    minuteOptions: [30, 45, 50, 60],
  },
  {
    id: "teiki",
    name: "定期テスト型",
    target: "小・中・高",
    catch: "学年・教科・単元と時間を自分で決める「テスト放題」",
    lead: "自習室のテスト放題。テスト範囲の単元をえらび、時間を決めて解きます。解くたびに数値や出る問題が変わるので、何回でも挑戦できます。",
    notice: "学校の定期テストの問題ではありません。範囲の単元から作ったオリジナルの練習問題です。",
    pick: "level-units",
    subjects: [],
    minuteOptions: [10, 20, 30, 50],
  },
];

export const getMode = (id: string): ModeInfo | undefined => MODES.find((m) => m.id === id);
export const isModeId = (id: string): id is ModeId => MODES.some((m) => m.id === id);

/** 定期テスト型の問題数 (時間から) */
export const teikiCount = (minutes: number) => Math.max(5, Math.min(24, Math.round(minutes * 0.42)));

const SHO_SUBJECT: Record<string, Subject> = { japanese: "ja", math: "sansu", science: "sci", social: "soc", english: "eng" };
const CHU_SUBJECT: Record<string, Subject> = { kokugo: "ja", math: "math", eigo: "eng", rika: "sci", shakai: "soc" };
const KO_SUBJECT: Record<string, Subject> = { kokugo: "ja", math: "math", english: "eng", science: "sci", geohist: "soc", civics: "soc", info: "math" };
export const subjectOf = (level: ExamScope["level"], subjectKey: string): Subject | undefined => (level === "sho" ? SHO_SUBJECT : level === "chu" ? CHU_SUBJECT : KO_SUBJECT)[subjectKey];

/**
 * えらんだもの → 1回分の仕様。えらび方がおかしい (教科がない・時間が範囲外) ときは null。
 * 範囲の単元は、ここでは地図にあるかまで見ない (build.ts が範囲の単元の集合と交わりをとる)。
 */
export function examSpecOf(mode: ModeId, c: ExamChoice, subjectName: (level: ExamScope["level"], key: string) => string | undefined): ExamSpec | null {
  if (mode === "koritsu") {
    const s = CHU_SUBJECTS.find((x) => x.key === c.subject);
    if (!s) return null;
    const sections = KORITSU[s.key];
    return { id: `koritsu:${s.key}`, mode, title: `公立高校入試型　${s.name}`, target: "中3", subject: s.subject, subjectName: s.name, scope: { level: "chu", subjectKey: s.key }, scopeLabel: "中1〜中3の全範囲", minutes: 50, total: sum(sections), sections };
  }
  if (mode === "kyotsu") {
    const v = c.subject ? KYOTSU[c.subject] : undefined;
    if (!v) return null;
    return { id: `kyotsu:${c.subject}`, mode, title: `共通テスト型　${v.name}`, target: "高校", subject: v.subject, subjectName: v.name, scope: { level: "ko", subjectKey: v.subjectKey, groups: v.groups }, scopeLabel: v.scopeLabel, minutes: v.minutes, total: sum(v.sections), sections: v.sections };
  }
  if (mode === "daigaku") {
    const u = c.subject ? getUnivExam(c.subject) : undefined;
    if (!u) return null;
    return { id: `daigaku:${u.key}`, mode, title: `${u.univ}型　${u.kamoku}`, target: "高校", subject: KAMOKU_SCOPE[u.kamoku].subject, subjectName: u.kamoku, scope: { level: "ko", subjectKey: KAMOKU_SCOPE[u.kamoku].subjectKey, groups: u.groups }, scopeLabel: u.groups.join("・"), minutes: u.minutes, total: sum(u.sections), sections: u.sections };
  }
  if (mode === "shiritsu") {
    const s = CHU_SUBJECTS.find((x) => x.key === c.subject);
    if (!s) return null;
    const minutes = c.minutes ?? 50;
    if (!getMode("shiritsu")!.minuteOptions.includes(minutes)) return null;
    const units = c.units?.length ? [...new Set(c.units)].sort() : undefined;
    const k = minutes / 50;
    const n = (a: number, b: number): [number, number] => [Math.max(2, Math.round(a * k)), Math.max(3, Math.round(b * k))];
    const sections = [
      sec("基本問題", ASK, 25, n(6, 8), [0.6, 0.4, 0], undefined, { prefer: "single" }),
      sec("標準問題", ASK, 30, n(5, 7), [0.1, 0.7, 0.2]),
      sec("応用問題", ASK, 25, n(3, 5), [0, 0.5, 0.5]),
      sec("総合問題", ASK, 20, n(3, 5), HARD, undefined, { prefer: "material" }),
    ];
    return {
      id: `shiritsu:${s.key}:${minutes}${units ? `:${hashList(units)}` : ""}`,
      mode,
      title: `私立入試型　${s.name}`,
      target: "中3",
      subject: s.subject,
      subjectName: s.name,
      scope: { level: "chu", subjectKey: s.key, units },
      scopeLabel: units ? `${units.length}単元` : "中1〜中3の全範囲",
      minutes,
      total: sum(sections),
      sections,
    };
  }
  // teiki
  const level = c.level;
  if (!level || !c.subject) return null;
  const subject = subjectOf(level, c.subject);
  const name = subjectName(level, c.subject);
  if (!subject || !name) return null;
  const minutes = c.minutes ?? 20;
  if (!getMode("teiki")!.minuteOptions.includes(minutes)) return null;
  if (!c.units?.length) return null;
  const units = [...new Set(c.units)].sort();
  const N = teikiCount(minutes);
  const a = Math.round(N * 0.4);
  const b = Math.round(N * 0.4);
  const d = Math.max(1, N - a - b);
  const sections = [
    sec("基本の問題", ASK, 40, [a, a + 2], [1, 0, 0]),
    sec("標準の問題", ASK, 40, [b, b + 2], [0, 1, 0]),
    sec("活用・発展の問題", ASK, 20, [d, d + 2], [0, 0.3, 0.7]),
  ];
  return {
    id: `teiki:${level}:${c.subject}:${minutes}:${hashList(units)}`,
    mode,
    title: `定期テスト型　${name}`,
    target: level === "sho" ? "小学校" : level === "chu" ? "中学校" : "高校",
    subject,
    subjectName: name,
    scope: { level, subjectKey: c.subject, units },
    scopeLabel: `${units.length}単元`,
    minutes,
    total: sum(sections),
    sections,
  };
}

const sum = (ss: DaimonSpec[]) => ss.reduce((a, s) => a + s.points, 0);
/** 単元の並びを短い記号に (結果の保存のキー用) */
function hashList(xs: string[]): string {
  let h = 0x811c9dc5;
  for (const ch of xs.join(",")) {
    h ^= ch.charCodeAt(0);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(36);
}

/** check-exam 用: 固定のモードのえらび方を全部 */
export function fixedChoices(): { mode: ModeId; choice: ExamChoice }[] {
  return [
    ...CHU_SUBJECTS.map((s) => ({ mode: "koritsu" as const, choice: { subject: s.key } })),
    ...Object.keys(KYOTSU).map((k) => ({ mode: "kyotsu" as const, choice: { subject: k } })),
    ...UNIV_EXAMS.map((u) => ({ mode: "daigaku" as const, choice: { subject: u.key } })),
  ];
}
