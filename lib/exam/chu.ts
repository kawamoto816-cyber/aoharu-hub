import type { Subject } from "@/lib/moshi/types";
import type { DaimonSpec } from "./types";

// 中学の単元のまとまりと、大問を書くための小さな部品。公立高校入試型 (modes.ts) と、県別の型 (koko/) で使う。

// ---- 中学の単元のまとまり (公立・私立の大問の出題元) ----

export const M_KAZU = ["j-math-1-seifu", "j-math-1-moji", "j-math-1-hoteishiki", "j-math-2-shiki", "j-math-2-renritsu", "j-math-3-tenkai", "j-math-3-heihokon", "j-math-3-niji-hoteishiki"];
export const M_KANSU = ["j-math-1-hirei", "j-math-2-ichiji-kansu", "j-math-3-kansu-ax2"];
export const M_ZUKEI = ["j-math-1-heimen", "j-math-1-kukan", "j-math-2-heiko-godo", "j-math-2-sankaku-shikaku", "j-math-3-sojii", "j-math-3-en", "j-math-3-sanheiho"];
export const M_DATA = ["j-math-1-data", "j-math-2-kakuritsu", "j-math-2-hakohige", "j-math-3-hyohon"];

export const S_BUTSURI = ["j-sci-1-hikari", "j-sci-1-oto", "j-sci-1-chikara", "j-sci-2-denryu", "j-sci-2-jikai", "j-sci-2-seidenki", "j-sci-3-suiatsu", "j-sci-3-goryoku", "j-sci-3-undo", "j-sci-3-shigoto", "j-sci-3-kagaku-gijutsu"];
export const S_KAGAKU = ["j-sci-1-busshitsu", "j-sci-1-kitai", "j-sci-1-suiyoeki", "j-sci-1-jotai", "j-sci-2-genshi", "j-sci-2-kagaku-henka", "j-sci-2-shitsuryo", "j-sci-3-ion", "j-sci-3-denchi", "j-sci-3-chuwa"];
export const S_SEIBUTSU = ["j-sci-1-shokubutsu-bunrui", "j-sci-1-dobutsu-bunrui", "j-sci-2-saibo", "j-sci-2-shokubutsu", "j-sci-2-dobutsu", "j-sci-2-shigeki", "j-sci-3-saibo-bunretsu", "j-sci-3-iden", "j-sci-3-shinka", "j-sci-3-seitaikei"];
export const S_CHIGAKU = ["j-sci-1-kazan", "j-sci-1-jishin", "j-sci-1-chiso", "j-sci-2-kisho", "j-sci-2-tenki", "j-sci-2-nihon-kisho", "j-sci-3-tentai", "j-sci-3-taiyokei"];

export const E_GOI = ["j-en-1-onsei", "j-en-1-tango", "j-en-2-tango", "j-en-3-tango"];
export const E_BUNPO = [
  "j-en-1-be", "j-en-1-ippan", "j-en-1-meishi", "j-en-1-daimeishi", "j-en-1-gimonshi", "j-en-1-meirei", "j-en-1-can", "j-en-1-shinkokei", "j-en-1-kakokei",
  "j-en-2-kako-shinko", "j-en-2-mirai", "j-en-2-jodoshi", "j-en-2-setsuzokushi", "j-en-2-there", "j-en-2-futeishi", "j-en-2-domeishi", "j-en-2-bunkei", "j-en-2-hikaku", "j-en-2-ukemi",
  "j-en-3-kanryo", "j-en-3-kanryo-shinko", "j-en-3-futeishi", "j-en-3-bunshi", "j-en-3-kankei", "j-en-3-kansetsu", "j-en-3-katei",
];
export const E_DOKKAI = ["j-en-3-chobun", "j-en-1-listening", "j-en-2-listening", "j-en-3-listening"];
export const E_SAKUBUN = ["j-en-1-eisakubun", "j-en-2-eisakubun", "j-en-3-eisakubun"];

export const J_KANJI = ["j-ja-1-kanji", "j-ja-1-goi", "j-ja-2-kanji", "j-ja-2-goi", "j-ja-3-kanji", "j-ja-3-goi"];
export const J_BUNPO = ["j-ja-1-bunpo-tani", "j-ja-1-bunpo-seibun", "j-ja-1-bunpo-hinshi", "j-ja-2-bunpo-yogen", "j-ja-2-bunpo-fuzoku", "j-ja-2-keigo", "j-ja-3-bunpo"];
export const J_SETSUMEI = ["j-ja-1-setsumei", "j-ja-2-setsumei", "j-ja-3-ronsetsu", "j-ja-1-kaku", "j-ja-2-ikenbun", "j-ja-3-hihyo", "j-ja-1-hanasu", "j-ja-2-hanasu", "j-ja-3-hanasu"];
export const J_BUNGAKU = ["j-ja-1-monogatari", "j-ja-1-shi", "j-ja-2-tanka", "j-ja-2-shosetsu", "j-ja-3-haiku", "j-ja-3-shosetsu"];
export const J_KOTEN = ["j-ja-1-kobun", "j-ja-1-kanbun", "j-ja-2-kobun", "j-ja-2-kanshi", "j-ja-3-kobun", "j-ja-3-kanbun"];

export const SO_SEKAI = ["j-soc-geo-sekai-sugata", "j-soc-geo-seikatsu", "j-soc-geo-asia", "j-soc-geo-europe", "j-soc-geo-africa", "j-soc-geo-north-america", "j-soc-geo-south-america", "j-soc-geo-oceania"];
export const SO_NIHON = ["j-soc-geo-nihon-sugata", "j-soc-geo-chiiki-chosa", "j-soc-geo-nihon-tokushoku", "j-soc-geo-kyushu", "j-soc-geo-chugoku-shikoku", "j-soc-geo-kinki", "j-soc-geo-chubu", "j-soc-geo-kanto", "j-soc-geo-tohoku", "j-soc-geo-hokkaido"];
export const SO_KODAI = ["j-soc-hist-toraekata", "j-soc-hist-bunmei", "j-soc-hist-nihon-naritachi", "j-soc-hist-kodai-kokka", "j-soc-hist-heian", "j-soc-hist-kamakura", "j-soc-hist-muromachi", "j-soc-hist-tenka-toitsu", "j-soc-hist-edo-seiritsu", "j-soc-hist-edo-tenkai"];
export const SO_KINDAI = ["j-soc-hist-kaikoku", "j-soc-hist-meiji-ishin", "j-soc-hist-rikken", "j-soc-hist-taisho", "j-soc-hist-sekai-taisen", "j-soc-hist-sengo", "j-soc-hist-gendai"];

/** 単元のまとまり (check-exam が、地図にある単元かを確かめる) */
export const UNIT_GROUPS: Record<string, string[]> = { M_KAZU, M_KANSU, M_ZUKEI, M_DATA, S_BUTSURI, S_KAGAKU, S_SEIBUTSU, S_CHIGAKU, E_GOI, E_BUNPO, E_DOKKAI, E_SAKUBUN, J_KANJI, J_BUNPO, J_SETSUMEI, J_BUNGAKU, J_KOTEN, SO_SEKAI, SO_NIHON, SO_KODAI, SO_KINDAI };

export const BASIC: [number, number, number] = [0.7, 0.3, 0];
export const STD: [number, number, number] = [0.3, 0.5, 0.2];
export const HARD: [number, number, number] = [0, 0.4, 0.6];

export const sec = (title: string, lead: string, points: number, count: [number, number], mix: [number, number, number], from?: DaimonSpec["from"], extra: Partial<DaimonSpec> = {}): DaimonSpec => ({ title, lead, points, count, mix, from, ...extra });
/**
 * 題に分野の名前を並べる大問 (「平面図形・空間図形」)。題は、じっさいに出た小問の分野だけで作る (lib/exam/build.ts の daimonTitle)。
 * template の {t} に分野の名前を「・」でつないで入れる。title (一覧・選ぶ画面に出す題) は全分野を入れたもの。
 * same を渡すと、分野の単元をあわせたものが same と同じか確かめる (単元のまとまりと書きわすれがないように)
 */
export function tsec(template: string, lead: string, points: number, count: [number, number], mix: [number, number, number], topics: [string, string[]][], extra: Partial<DaimonSpec> = {}, same?: string[]): DaimonSpec {
  const units = topics.flatMap(([, us]) => us);
  if (same && (same.length !== units.length || same.some((u) => !units.includes(u)))) throw new Error(`tsec「${template}」: 分野の単元が ${same.join(",")} と合わない`);
  const ts = topics.map(([label, us]) => ({ label, units: us }));
  return { ...sec(template.replace("{t}", ts.map((t) => t.label).join("・")), lead, points, count, mix, { units }, extra), topics: ts, titleTemplate: template };
}
export const ASK = "次の問いに答えなさい。";

// ---- 中学の5教科 (地図の教科 key → 模試の教科) ----

export const CHU_SUBJECTS: { key: string; subject: Subject; name: string }[] = [
  { key: "math", subject: "math", name: "数学" },
  { key: "rika", subject: "sci", name: "理科" },
  { key: "eigo", subject: "eng", name: "英語" },
  { key: "kokugo", subject: "ja", name: "国語" },
  { key: "shakai", subject: "soc", name: "社会" },
];
