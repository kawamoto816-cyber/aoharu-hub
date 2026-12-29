import { UNIV_EXAMS } from "./index";
import type { UnivExam, UnivKamoku } from "./types";

// 大学別模試の「大学をえらぶ」画面 (/learn/daigaku-moshi) と、大学ごとのページ (/learn/daigaku-moshi/<slug>) の並べ方。
// slug は模試の key の先頭 (todai-eigo → todai)。大学を足したら AREA_OF にも足す (scripts/check-univ-pool.ts が抜けを見る)。

export type UnivKind = "国立" | "公立" | "私立";
export const AREAS = ["北海道・東北", "関東", "甲信越・北陸", "東海", "近畿", "中国・四国", "九州・沖縄"] as const;
export type UnivArea = (typeof AREAS)[number];

/** slug → [地方, 種別, 都道府県, 読みと通称 (検索用。空白区切り)]。都道府県は大学の本部のある所 */
const AREA_OF: Record<string, [UnivArea, UnivKind, string, string]> = {
  hokudai: ["北海道・東北", "国立", "北海道", "ほっかいどう 北大 ほくだい"],
  muroran: ["北海道・東北", "国立", "北海道", "むろらんこうぎょう 室工大"],
  kitami: ["北海道・東北", "国立", "北海道", "きたみこうぎょう"],
  hokkyodai: ["北海道・東北", "国立", "北海道", "ほっかいどうきょういく 北教大"],
  otaru: ["北海道・東北", "国立", "北海道", "おたるしょうか 樽商 商大"],
  asahikawai: ["北海道・東北", "国立", "北海道", "あさひかわいか 旭医"],
  sapporoi: ["北海道・東北", "公立", "北海道", "さっぽろいか 札医"],
  hirosaki: ["北海道・東北", "国立", "青森県", "ひろさき"],
  iwate: ["北海道・東北", "国立", "岩手県", "いわて"],
  tohoku: ["北海道・東北", "国立", "宮城県", "とうほく とんぺい"],
  akita: ["北海道・東北", "国立", "秋田県", "あきた"],
  yamagata: ["北海道・東北", "国立", "山形県", "やまがた"],
  fukushima: ["北海道・東北", "国立", "福島県", "ふくしま"],
  fukushimai: ["北海道・東北", "公立", "福島県", "ふくしまけんりついか 福島医大"],
  ibaraki: ["関東", "国立", "茨城県", "いばらき 茨大"],
  tsukuba: ["関東", "国立", "茨城県", "つくば"],
  utsunomiya: ["関東", "国立", "栃木県", "うつのみや 宇大"],
  gunma: ["関東", "国立", "群馬県", "ぐんま"],
  takasakikeizai: ["関東", "公立", "群馬県", "たかさきけいざい 高経"],
  saitama: ["関東", "国立", "埼玉県", "さいたま 埼大"],
  chiba: ["関東", "国立", "千葉県", "ちば"],
  todai: ["関東", "国立", "東京都", "とうきょう 東大 とうだい"],
  hitotsubashi: ["関東", "国立", "東京都", "ひとつばし"],
  kagakudai: ["関東", "国立", "東京都", "とうきょうかがく 東科大 東工大 とうこうだい 医科歯科"],
  ochanomizu: ["関東", "国立", "東京都", "おちゃのみずじょし お茶大"],
  tufs: ["関東", "国立", "東京都", "とうきょうがいこくご 東京外大 とうきょうがいだい"],
  gakugei: ["関東", "国立", "東京都", "とうきょうがくげい 学大"],
  tuat: ["関東", "国立", "東京都", "とうきょうのうこう 農工大"],
  uec: ["関東", "国立", "東京都", "でんきつうしん 電通大 でんつうだい"],
  kaiyodai: ["関東", "国立", "東京都", "とうきょうかいよう 海洋大"],
  toritsu: ["関東", "公立", "東京都", "とうきょうとりつ 都立大 首都大"],
  waseda: ["関東", "私立", "東京都", "わせだ 早大"],
  keio: ["関東", "私立", "東京都", "けいおうぎじゅく 慶大 慶応"],
  sophia: ["関東", "私立", "東京都", "じょうち ソフィア"],
  meiji: ["関東", "私立", "東京都", "めいじ 明大"],
  aoyama: ["関東", "私立", "東京都", "あおやまがくいん 青学"],
  rikkyo: ["関東", "私立", "東京都", "りっきょう 立大"],
  chuo: ["関東", "私立", "東京都", "ちゅうおう 中大"],
  hosei: ["関東", "私立", "東京都", "ほうせい 法大"],
  gakushuin: ["関東", "私立", "東京都", "がくしゅういん"],
  rikadai: ["関東", "私立", "東京都", "とうきょうりか 理科大 りかだい"],
  nichidai: ["関東", "私立", "東京都", "にほん 日大 にちだい"],
  kokugakuin: ["関東", "私立", "東京都", "こくがくいん 国学院 國學院"],
  komazawa: ["関東", "私立", "東京都", "こまざわ 駒大"],
  seikei: ["関東", "私立", "東京都", "せいけい"],
  seijo: ["関東", "私立", "東京都", "せいじょう"],
  meigaku: ["関東", "私立", "東京都", "めいじがくいん 明学 めいがく"],
  musashi: ["関東", "私立", "東京都", "むさし"],
  senshu: ["関東", "私立", "東京都", "せんしゅう 専大"],
  dokkyo: ["関東", "私立", "埼玉県", "どっきょう 独協"],
  kanagawa: ["関東", "私立", "神奈川県", "かながわ 神大"],
  shibaura: ["関東", "私立", "東京都", "しばうらこうぎょう 芝浦工大 しばうらこうだい"],
  hokkaigakuen: ["北海道・東北", "私立", "北海道", "ほっかいがくえん 学園大"],
  nanzan: ["東海", "私立", "愛知県", "なんざん"],
  meijo: ["東海", "私立", "愛知県", "めいじょう"],
  chukyo: ["東海", "私立", "愛知県", "ちゅうきょう"],
  kyotojoshi: ["近畿", "私立", "京都府", "きょうとじょし 京女 きょうじょ"],
  setsunan: ["近畿", "私立", "大阪府", "せつなん"],
  fukudai: ["九州・沖縄", "私立", "福岡県", "ふくおか 福大 ふくだい"],
  toyo: ["関東", "私立", "東京都", "とうよう"],
  yokokoku: ["関東", "国立", "神奈川県", "よこはまこくりつ 横国 よここく"],
  yokoichi: ["関東", "公立", "神奈川県", "よこはましりつ 横市 よこいち"],
  niigata: ["甲信越・北陸", "国立", "新潟県", "にいがた"],
  toyama: ["甲信越・北陸", "国立", "富山県", "とやま"],
  kanadai: ["甲信越・北陸", "国立", "石川県", "かなざわ 金大"],
  fukui: ["甲信越・北陸", "国立", "福井県", "ふくい"],
  yamanashi: ["甲信越・北陸", "国立", "山梨県", "やまなし"],
  tsuru: ["甲信越・北陸", "公立", "山梨県", "つるぶんか"],
  shinshu: ["甲信越・北陸", "国立", "長野県", "しんしゅう"],
  gifu: ["東海", "国立", "岐阜県", "ぎふ"],
  shizuoka: ["東海", "国立", "静岡県", "しずおか"],
  hamamatsui: ["東海", "国立", "静岡県", "はままついか 浜医"],
  shizuokakenritsu: ["東海", "公立", "静岡県", "しずおかけんりつ"],
  nagoya: ["東海", "国立", "愛知県", "なごや 名大 めいだい"],
  aichikyoiku: ["東海", "国立", "愛知県", "あいちきょういく 愛教"],
  nitech: ["東海", "国立", "愛知県", "なごやこうぎょう 名工大 めいこうだい"],
  nagoyashi: ["東海", "公立", "愛知県", "なごやしりつ 名市大 めいしだい"],
  aichikenritsu: ["東海", "公立", "愛知県", "あいちけんりつ"],
  mie: ["東海", "国立", "三重県", "みえ"],
  shiga: ["近畿", "国立", "滋賀県", "しが"],
  shigai: ["近畿", "国立", "滋賀県", "しがいか 滋賀医"],
  kyodai: ["近畿", "国立", "京都府", "きょうと 京大 きょうだい"],
  kyokyo: ["近畿", "国立", "京都府", "きょうときょういく 京教"],
  kit: ["近畿", "国立", "京都府", "きょうとこうげいせんい 京都工繊 こうせん"],
  kyotofu: ["近畿", "公立", "京都府", "きょうとふりつ"],
  kpum: ["近畿", "公立", "京都府", "きょうとふりついか 府立医大"],
  handai: ["近畿", "国立", "大阪府", "おおさか 阪大 はんだい"],
  osakakyoiku: ["近畿", "国立", "大阪府", "おおさかきょういく 大教"],
  omu: ["近畿", "公立", "大阪府", "おおさかこうりつ 大阪市立 大阪府立 公大"],
  kobe: ["近畿", "国立", "兵庫県", "こうべ 神大"],
  doshisha: ["近畿", "私立", "京都府", "どうししゃ 同大"],
  ritsumei: ["近畿", "私立", "京都府", "りつめいかん 立命"],
  kansai: ["近畿", "私立", "大阪府", "かんさい 関大 かんだい"],
  kwansei: ["近畿", "私立", "兵庫県", "かんせいがくいん 関学 かんがく"],
  kyosan: ["近畿", "私立", "京都府", "きょうとさんぎょう 京産 きょうさん"],
  kindai: ["近畿", "私立", "大阪府", "きんき 近大 きんだい"],
  konan: ["近畿", "私立", "兵庫県", "こうなん"],
  ryukoku: ["近畿", "私立", "京都府", "りゅうこく 龍大"],
  hyogokenritsu: ["近畿", "公立", "兵庫県", "ひょうごけんりつ"],
  narajo: ["近畿", "国立", "奈良県", "ならじょし 奈良女"],
  naraidai: ["近畿", "公立", "奈良県", "ならけんりついか 奈良医大"],
  wakayama: ["近畿", "国立", "和歌山県", "わかやま"],
  wakayamai: ["近畿", "公立", "和歌山県", "わかやまけんりついか 和医大"],
  tottori: ["中国・四国", "国立", "鳥取県", "とっとり"],
  shimane: ["中国・四国", "国立", "島根県", "しまね"],
  okayama: ["中国・四国", "国立", "岡山県", "おかやま 岡大"],
  okayamakenritsu: ["中国・四国", "公立", "岡山県", "おかやまけんりつ"],
  hirodai: ["中国・四国", "国立", "広島県", "ひろしま 広大 ひろだい"],
  hiroshimashi: ["中国・四国", "公立", "広島県", "ひろしましりつ"],
  yamaguchi: ["中国・四国", "国立", "山口県", "やまぐち"],
  tokushima: ["中国・四国", "国立", "徳島県", "とくしま"],
  kagawa: ["中国・四国", "国立", "香川県", "かがわ"],
  ehime: ["中国・四国", "国立", "愛媛県", "えひめ"],
  kochi: ["中国・四国", "国立", "高知県", "こうち"],
  kyushu: ["九州・沖縄", "国立", "福岡県", "きゅうしゅう 九大"],
  fukkyo: ["九州・沖縄", "国立", "福岡県", "ふくおかきょういく 福教"],
  kyutech: ["九州・沖縄", "国立", "福岡県", "きゅうしゅうこうぎょう 九工大"],
  kitakyushu: ["九州・沖縄", "公立", "福岡県", "きたきゅうしゅうしりつ"],
  saga: ["九州・沖縄", "国立", "佐賀県", "さが"],
  nagasaki: ["九州・沖縄", "国立", "長崎県", "ながさき"],
  nagasakikenritsu: ["九州・沖縄", "公立", "長崎県", "ながさきけんりつ"],
  kumamoto: ["九州・沖縄", "国立", "熊本県", "くまもと"],
  kumamotokenritsu: ["九州・沖縄", "公立", "熊本県", "くまもとけんりつ"],
  oita: ["九州・沖縄", "国立", "大分県", "おおいた"],
  miyazaki: ["九州・沖縄", "国立", "宮崎県", "みやざき"],
  kagoshima: ["九州・沖縄", "国立", "鹿児島県", "かごしま"],
  ryukyu: ["九州・沖縄", "国立", "沖縄県", "りゅうきゅう 琉大"],
};

export interface UnivEntry {
  slug: string;
  univ: string;
  area: UnivArea;
  kind: UnivKind;
  pref: string;
  /** 検索用の読み・通称 */
  yomi: string;
  kamoku: UnivKamoku[];
}

export const slugOf = (key: string) => key.split("-")[0];

/** AREA_OF に書いていない大学 (点検用。ここに出た大学は、一覧に出ない) */
export const UNLISTED = [...new Set(UNIV_EXAMS.map((e) => slugOf(e.key)))].filter((s) => !AREA_OF[s]);

/** 北から南 (AREA_OF に書いた順) */
export const UNIV_LIST: UnivEntry[] = Object.entries(AREA_OF).flatMap(([slug, [area, kind, pref, yomi]]) => {
  const exams = univExamsOf(slug);
  return exams.length ? [{ slug, univ: exams[0].univ, area, kind, pref, yomi, kamoku: [...new Set(exams.map((e) => e.kamoku))] }] : [];
});

export function univExamsOf(slug: string): UnivExam[] {
  return UNIV_EXAMS.filter((e) => slugOf(e.key) === slug);
}

const SHORT: Record<string, string> = { "数学（文系）": "数学", "数学（理系）": "数学" };

/** 「大学をえらぶ」部品 (components/exam/UnivPicker) に渡す形 */
export const pickList = () =>
  UNIV_LIST.map((u) => {
    const subjects: { name: string; key: string }[] = [];
    for (const e of univExamsOf(u.slug)) {
      const name = SHORT[e.kamoku] ?? e.kamoku;
      if (!subjects.some((s) => s.name === name)) subjects.push({ name, key: e.key });
    }
    return { slug: u.slug, name: u.univ.replace(/大学$/, ""), univ: u.univ, area: u.area as string, kind: u.kind as string, pref: u.pref, yomi: u.yomi, subjects };
  });
