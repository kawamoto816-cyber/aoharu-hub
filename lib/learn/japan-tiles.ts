// 日本地図（タイルの形）のデータ。過去問チャレンジ・大学別模試の「えらぶ」画面で使う（components/picker/JapanTiles.tsx）。
// 1県＝1マス。横12マス・たて11マスあまり。スマホの幅でも全体が見えるように、位置は少しつめてある（正確な地図ではない）。
// 左上のあいた所には、画面の側で「えらんだ県」のふきだしを置く。

export type TileRegion = "北海道・東北" | "関東" | "中部" | "近畿" | "中国" | "四国" | "九州・沖縄";
export const TILE_REGIONS: TileRegion[] = ["北海道・東北", "関東", "中部", "近畿", "中国", "四国", "九州・沖縄"];

/** 地方の色（うすい色＝マスの地、こい色＝ふち・えらんだ地方のしるし） */
export const REGION_COLOR: Record<TileRegion, { fill: string; deep: string }> = {
  "北海道・東北": { fill: "#CFE8FF", deep: "#1D6FB8" },
  関東: { fill: "#FFD9E4", deep: "#C2255C" },
  中部: { fill: "#D6F5D0", deep: "#2B8A3E" },
  近畿: { fill: "#FFE8B0", deep: "#B26A00" },
  中国: { fill: "#E5DBFF", deep: "#6741D9" },
  四国: { fill: "#FFE0CC", deep: "#C2500A" },
  "九州・沖縄": { fill: "#FFD4D4", deep: "#C92A2A" },
};

export interface PrefTile {
  /** 正式な名前（東京都・京都府・北海道） */
  name: string;
  /** マスに書く短い名前（2文字） */
  short: string;
  region: TileRegion;
  x: number;
  y: number;
  /** 横のマスの数（北海道だけ2） */
  w?: number;
}

const t = (name: string, short: string, region: TileRegion, x: number, y: number, w?: number): PrefTile => ({ name, short, region, x, y, w });

export const PREF_TILES: PrefTile[] = [
  t("北海道", "北海道", "北海道・東北", 10, 0, 2),
  t("青森県", "青森", "北海道・東北", 11, 1),
  t("秋田県", "秋田", "北海道・東北", 10, 2),
  t("岩手県", "岩手", "北海道・東北", 11, 2),
  t("山形県", "山形", "北海道・東北", 10, 3),
  t("宮城県", "宮城", "北海道・東北", 11, 3),
  t("福島県", "福島", "北海道・東北", 10, 4),
  t("茨城県", "茨城", "関東", 11, 6),
  t("栃木県", "栃木", "関東", 11, 5),
  t("群馬県", "群馬", "関東", 10, 5),
  t("埼玉県", "埼玉", "関東", 10, 6),
  t("千葉県", "千葉", "関東", 11, 7),
  t("東京都", "東京", "関東", 10, 7),
  t("神奈川県", "神奈", "関東", 10, 8),
  t("新潟県", "新潟", "中部", 9, 4),
  t("富山県", "富山", "中部", 8, 4),
  t("石川県", "石川", "中部", 7, 4),
  t("福井県", "福井", "中部", 6, 4),
  t("山梨県", "山梨", "中部", 9, 6),
  t("長野県", "長野", "中部", 9, 5),
  t("岐阜県", "岐阜", "中部", 8, 5),
  t("静岡県", "静岡", "中部", 9, 7),
  t("愛知県", "愛知", "中部", 8, 6),
  t("三重県", "三重", "近畿", 7, 6),
  t("滋賀県", "滋賀", "近畿", 7, 5),
  t("京都府", "京都", "近畿", 6, 5),
  t("大阪府", "大阪", "近畿", 5, 6),
  t("兵庫県", "兵庫", "近畿", 5, 5),
  t("奈良県", "奈良", "近畿", 6, 6),
  t("和歌山県", "和歌", "近畿", 6, 7),
  t("鳥取県", "鳥取", "中国", 4, 5),
  t("島根県", "島根", "中国", 3, 5),
  t("岡山県", "岡山", "中国", 4, 6),
  t("広島県", "広島", "中国", 3, 6),
  t("山口県", "山口", "中国", 2, 6),
  t("徳島県", "徳島", "四国", 4, 9),
  t("香川県", "香川", "四国", 4, 8),
  t("愛媛県", "愛媛", "四国", 3, 8),
  t("高知県", "高知", "四国", 3, 9),
  t("福岡県", "福岡", "九州・沖縄", 1, 6),
  t("佐賀県", "佐賀", "九州・沖縄", 0, 6),
  t("長崎県", "長崎", "九州・沖縄", 0, 7),
  t("熊本県", "熊本", "九州・沖縄", 0, 8),
  t("大分県", "大分", "九州・沖縄", 1, 7),
  t("宮崎県", "宮崎", "九州・沖縄", 1, 8),
  t("鹿児島県", "鹿児", "九州・沖縄", 0, 9),
  t("沖縄県", "沖縄", "九州・沖縄", 0, 10.3),
];

export const TILE_COLS = 12;
export const TILE_ROWS = 11.3;

const BY_NAME = new Map(PREF_TILES.map((p) => [p.name, p]));
export const prefTile = (name: string): PrefTile | undefined => BY_NAME.get(name);

/** 「東京都立高校」「京都府公立高校」のような名前の先頭から、都道府県の名前を取る（なければ null） */
export function prefOf(text: string): string | null {
  for (const p of PREF_TILES) if (text.startsWith(p.name)) return p.name;
  return null;
}

/** 県の名前から「都・府・県」を取った呼び名（北海道はそのまま） */
export const prefLabel = (name: string): string => (name === "北海道" ? name : name.replace(/[都府県]$/, ""));

/** えらんだ都道府県を、この端末におぼえておく鍵（3つの「えらぶ」画面で共通。サーバーには送らない） */
export const PREF_STORE_KEY = "aoharu.picker.pref";
