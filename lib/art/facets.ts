// アート鑑賞の技法のトップ（図鑑）で使う「切り口」。作品ファイルの基本データ（時代・形・所蔵）から機械的に分ける。
// 新しい事実は足さない。分け方は目安なので、画面では「目安」と書く。
import { KATA_LABEL, type ArtWork, type ViewKata } from "./types";

export type Era =
  | "jomon"
  | "asuka"
  | "heian"
  | "kamakura"
  | "muromachi"
  | "edo"
  | "c15"
  | "c17"
  | "c19";

export const ERA_LABEL: Record<Era, string> = {
  jomon: "古代（縄文〜古墳）",
  asuka: "飛鳥・奈良",
  heian: "平安",
  kamakura: "鎌倉",
  muromachi: "室町・桃山",
  edo: "江戸",
  c15: "〜16世紀（海外）",
  c17: "17〜18世紀（海外）",
  c19: "19世紀（海外）",
};
export const ERA_ORDER: Era[] = [
  "jomon",
  "asuka",
  "heian",
  "kamakura",
  "muromachi",
  "edo",
  "c15",
  "c17",
  "c19",
];

export type Genre =
  "butsuzo" | "emaki" | "byobu" | "kaiga" | "sho" | "kogei" | "other";

export const GENRE_LABEL: Record<Genre, string> = {
  butsuzo: "仏像・彫刻",
  emaki: "絵巻",
  byobu: "屏風・障壁画",
  kaiga: "絵画（掛軸・油彩など）",
  sho: "書",
  kogei: "工芸",
  other: "そのほか",
};
export const GENRE_ORDER: Genre[] = [
  "butsuzo",
  "kaiga",
  "byobu",
  "emaki",
  "sho",
  "kogei",
  "other",
];

export type Region = "nara" | "kyoto" | "tokyo" | "japan" | "abroad";

export const REGION_LABEL: Record<Region, string> = {
  nara: "奈良",
  kyoto: "京都",
  tokyo: "東京",
  japan: "日本のほかの地域",
  abroad: "海外",
};
export const REGION_ORDER: Region[] = [
  "nara",
  "kyoto",
  "tokyo",
  "japan",
  "abroad",
];

const get = (w: ArtWork, label: string) =>
  w.data.find(([k]) => k === label)?.[1] ?? "";

const JP_ERA: [RegExp, Era][] = [
  [/縄文|古墳/, "jomon"],
  [/飛鳥|奈良時代|白鳳|天平/, "asuka"],
  [/平安/, "heian"],
  [/鎌倉/, "kamakura"],
  [/室町|桃山/, "muromachi"],
  [/江戸/, "edo"],
];

/** 時代の目安（日本は時代名、海外は世紀）。並べ替え用の年も返す */
export function eraOf(w: ArtWork): { era: Era; year: number } {
  const t = get(w, "時代") || get(w, "制作");
  // 日本の時代名がいちばん早く出てくるものを使う（例「室町〜安土桃山」→室町）
  let best: { at: number; era: Era } | null = null;
  for (const [re, era] of JP_ERA) {
    const m = t.match(re);
    if (m && m.index !== undefined && (!best || m.index < best.at))
      best = { at: m.index, era };
  }
  const y4 = t.match(/(\d{3,4})/);
  const cent = t.match(/(\d{1,2})世紀/);
  const year = /年前(?!後)/.test(t)
    ? -3000
    : y4
      ? Number(y4[1])
      : cent
        ? (Number(cent[1]) - 1) * 100 + 50
        : best
          ? {
              jomon: -2000,
              asuka: 700,
              heian: 1000,
              kamakura: 1250,
              muromachi: 1500,
              edo: 1700,
              c15: 1500,
              c17: 1650,
              c19: 1870,
            }[best.era]
          : 1500;
  if (best && w.group === "kokuho") return { era: best.era, year };
  if (best && !/中国|北宋|南宋/.test(t)) return { era: best.era, year };
  if (w.group === "kokuho" || regionOf(w) !== "abroad") {
    // 日本の時代名がない日本の作品（中国でつくられたものなど）は年で分ける
    if (year < 600) return { era: "jomon", year };
    if (year < 794) return { era: "asuka", year };
    if (year < 1185) return { era: "heian", year };
    if (year < 1336) return { era: "kamakura", year };
    if (year < 1603) return { era: "muromachi", year };
    return { era: "edo", year };
  }
  if (year < 1600) return { era: "c15", year };
  if (year < 1800) return { era: "c17", year };
  return { era: "c19", year };
}

/** 形の目安 */
export function genreOf(w: ArtWork): Genre {
  const form = get(w, "形");
  const t = `${form} ${get(w, "材料")}`;
  if (/絵巻/.test(form)) return "emaki";
  if (
    /^書|手紙|経/.test(form) ||
    (w.kata.includes("sho") && !/画帖/.test(form))
  )
    return "sho";
  if (/屏風|障壁|壁貼付|襖/.test(form)) return "byobu";
  if (/茶碗|茶壺|硯箱|手箱|香炉|太刀|厨子|印 1顆|土器/.test(form))
    return "kogei";
  if (/掛軸|画帖|カンヴァス|油彩|版画|壁画|絹本|紙本|テンペラ|板/.test(t))
    return "kaiga";
  if (/像|軀|躯|体|磨崖|埴輪|木造|銅造|乾漆|塑造|土製/.test(t))
    return "butsuzo";
  return "other";
}

/** どこで見られるかの目安（所蔵先の書き方から） */
export function regionOf(w: ArtWork): Region {
  const t = get(w, "所蔵");
  if (
    /パリ|ニューヨーク|シカゴ|フィレンツェ|ハーグ|台北|ロンドン|MoMA|メトロポリタン|ルーヴル|ウフィツィ|マウリッツハイス/.test(
      t,
    )
  )
    return "abroad";
  if (
    /奈良|斑鳩|宇陀|桜井|東大寺|興福寺|唐招提寺|薬師寺|法隆寺|新薬師寺|円成寺|室生寺|聖林寺|中宮寺|朝護孫子寺/.test(
      t,
    )
  )
    return "nara";
  if (
    /京都|宇治|木津川|三十三間堂|蓮華王院|東寺|神護寺|高山寺|知恩院|建仁寺|退蔵院|智積院|北野/.test(
      t,
    )
  )
    return "kyoto";
  if (/東京|三井|根津|出光|サントリー|静嘉堂|三の丸|日本橋|南青山/.test(t))
    return "tokyo";
  return "japan";
}

/** 作者名から（とされる）などのかっこを除く。作者不詳はまとめない */
export function artistKey(w: ArtWork): string | null {
  const a = w.artist.replace(/（.*?）/g, "").trim();
  if (!a || /不詳|不明/.test(a)) return null;
  return a;
}

export const kataLabel = (k: ViewKata) => KATA_LABEL[k];
