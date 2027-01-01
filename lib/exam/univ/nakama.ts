import type { UnivExam } from "./types";
import type { ExamPoolSection } from "../pool/types";
import { eigoTasu2 } from "./eigo-kokuritsu-tasu";
import { EIGO_KIJUTSU_2 } from "./eigo-kijutsu-2";
import { addNokori } from "./nokori-tasu";
import { addKumiawase } from "./rekishi-kumiawase";

// 旧帝大・神戸・東京科学大の 理科・地理・地学・英語 は、1つの大問に題が2〜3つずつしかなく、第3回からは同じ題がくり返していた (2026-12-29)。
// どの大学の題もアオハルの書き下ろしで、問いの数と形がそろっているので、同じ分野の大問どうしで題を貸し合う（題がふえるだけで、時間・大問の並び・配点は変わらない）。
//   - 仲間 (GROUPS) = 同じ分野の大問の poolTag。":" のあとに / で、題の名前の条件を書ける
//   - 1つの模試の中で、同じ題を2つの大問に入れない。同じ名前の題も入れない
//   - 国公立47の「部品方式」(parts.ts) は、もとの題から組むので、ここの影響を受けない

const HEAT = /気体|熱/;
const WAVE = /干渉|回折|弦|気柱|ドップラー/;
type M = string | [string, RegExp];
/** in: 題を借りる大問（省略＝from と同じ）、from: 題を貸す大問、kinds: 借りる設問の答え方（省略＝全部） */
const GROUPS: { in?: M[]; from: M[]; kinds?: string[] }[] = [
  // 物理
  { from: ["todai-butsuri:1", "handai-butsuri:1", "hokudai-butsuri:1", "kagakudai-butsuri:1", "kobe-butsuri:1", "kyushu-butsuri:1", "nagoya-butsuri:1", "tohoku-butsuri:1"] },
  { from: ["todai-butsuri:2", "handai-butsuri:2", "hokudai-butsuri:2", "kagakudai-butsuri:2", "kobe-butsuri:2", "kyodai-butsuri:2", "kyushu-butsuri:2", "nagoya-butsuri:2", "tohoku-butsuri:2"] },
  { from: ["todai-butsuri:3", "handai-butsuri:3", "hokudai-butsuri:3", "kyushu-butsuri:3", "nagoya-butsuri:3", "tohoku-butsuri:3"] },
  { in: ["kobe-butsuri:3", "kyodai-butsuri:3"], from: [["handai-butsuri:3", HEAT], ["hokudai-butsuri:3", HEAT], ["kyushu-butsuri:3", HEAT], ["nagoya-butsuri:3", HEAT], ["tohoku-butsuri:3", HEAT]] },
  { in: ["kagakudai-butsuri:3"], from: [["handai-butsuri:3", WAVE], ["hokudai-butsuri:3", WAVE], ["kyushu-butsuri:3", WAVE], ["nagoya-butsuri:3", WAVE], ["tohoku-butsuri:3", WAVE]] },
  // 化学
  { from: ["todai-kagaku:1", "handai-kagaku:1", "handai-kagaku:2", "hokudai-kagaku:1", "kagakudai-kagaku:1", "kobe-kagaku:1", "kyodai-kagaku:1", "kyodai-kagaku:2", "kyushu-kagaku:1", "nagoya-kagaku:1", "tohoku-kagaku:1"] },
  { from: ["todai-kagaku:2", "handai-kagaku:3", "hokudai-kagaku:2", "kagakudai-kagaku:2", "kobe-kagaku:2", "kyodai-kagaku:3", "kyushu-kagaku:2", "nagoya-kagaku:2", "tohoku-kagaku:2"] },
  { from: ["todai-kagaku:3", "handai-kagaku:4", "hokudai-kagaku:3", "kagakudai-kagaku:3", "kobe-kagaku:3", "kyodai-kagaku:4", "kyushu-kagaku:3", "nagoya-kagaku:3", "tohoku-kagaku:3"] },
  // 生物
  { from: ["kyodai-seibutsu:1", "kyushu-seibutsu:1", "nagoya-seibutsu:1"] },
  { from: ["todai-seibutsu:1", "handai-seibutsu:1", "kobe-seibutsu:2", "kyodai-seibutsu:2", "kyushu-seibutsu:2", "nagoya-seibutsu:2", "hokudai-seibutsu:1"] },
  { from: ["handai-seibutsu:2", "hokudai-seibutsu:2", "kobe-seibutsu:1", "kyodai-seibutsu:4", ["kyushu-seibutsu:3", /血糖/], "tohoku-seibutsu:1"] },
  { from: ["todai-seibutsu:2", "handai-seibutsu:3", "tohoku-seibutsu:2"] },
  { from: ["todai-seibutsu:3", "handai-seibutsu:4", "hokudai-seibutsu:3", "kobe-seibutsu:4", "nagoya-seibutsu:3", "tohoku-seibutsu:3", ["kyushu-seibutsu:3", /窒素/]] },
  { from: ["kobe-seibutsu:3", "kyodai-seibutsu:3"] },
  // 地学
  { from: ["todai-chigaku:3", "hokudai-chigaku:1", "kobe-chigaku:1", "kyushu-chigaku:1", "nagoya-chigaku:1", "tohoku-chigaku:1", "kyodai-chigaku:3"] },
  { from: ["todai-chigaku:2", "hokudai-chigaku:2", "kobe-chigaku:3", "kyushu-chigaku:2", "nagoya-chigaku:2", "tohoku-chigaku:2"] },
  { from: ["todai-chigaku:1", "hokudai-chigaku:3", "kyushu-chigaku:3", "kyodai-chigaku:1", "tohoku-chigaku:3"] },
  { from: ["kobe-chigaku:2", "kyodai-chigaku:4", ["hokudai-chigaku:1", /マグマ/]] },
  { in: ["kyodai-chigaku:4"], from: [["kyushu-chigaku:1", /カルデラ/]] }, // 2027-01-02：題が5つ → 6つ（火山とマグマの題を、もう1つ借りる）
  { from: ["nagoya-chigaku:3", ["hokudai-chigaku:3", /歴史/], ["kobe-chigaku:2", /歴史/], ["todai-chigaku:3", /地層/]] },
  // 地理
  { from: ["todai-chiri:1", "hokudai-chiri:1", "kyushu-chiri:1", "nagoya-chiri:1", "kyodai-chiri:2"] },
  { from: ["todai-chiri:2", "hokudai-chiri:2", "kyushu-chiri:2", "nagoya-chiri:3"] },
  { from: ["todai-chiri:3", "hokudai-chiri:3", "kyushu-chiri:3", "nagoya-chiri:2"] },
  { from: ["hokudai-chiri:4", "kyushu-chiri:4", "nagoya-chiri:4", "kyodai-chiri:4"] },
  // 日本史・世界史 (小問3つの大問どうし)
  { in: ["hokudai-nihonshi:1"], from: ["kyushu-nihonshi:1", "kyushu-nihonshi:2", "nagoya-nihonshi:2"] },
  { in: ["kyushu-nihonshi:1"], from: [["nagoya-nihonshi:2", /律令/], ["hokudai-nihonshi:1", /律令/]] },
  { in: ["kyushu-nihonshi:2"], from: [["nagoya-nihonshi:2", /武家/], ["hokudai-nihonshi:1", /戦国/]] },
  { in: ["nagoya-nihonshi:2"], from: ["kyushu-nihonshi:1", "kyushu-nihonshi:2", "hokudai-nihonshi:1"] },
  { from: ["hokudai-nihonshi:2", "kyushu-nihonshi:3", "nagoya-nihonshi:3"] },
  { in: ["hokudai-nihonshi:3"], from: [["kyushu-nihonshi:4", /憲法/], ["nagoya-nihonshi:4", /大正/]] },
  { in: ["hokudai-nihonshi:4"], from: [["kyushu-nihonshi:4", /成長/], ["nagoya-nihonshi:4", /占領/]] },
  { in: ["kyushu-nihonshi:4", "nagoya-nihonshi:4"], from: ["hokudai-nihonshi:3", "hokudai-nihonshi:4", "kyushu-nihonshi:4", "nagoya-nihonshi:4"] },
  { from: ["kyushu-sekaishi:3", "nagoya-sekaishi:3"] },
  { in: ["hokudai-sekaishi:3", "nagoya-sekaishi:4"], from: ["hokudai-sekaishi:3", "nagoya-sekaishi:4", ["kyushu-sekaishi:4", /東南/]] },
  { in: ["kyushu-sekaishi:4", "hokudai-sekaishi:4"], from: ["hokudai-sekaishi:4", "nagoya-sekaishi:4", "kyushu-sekaishi:4"] },
  { in: ["nagoya-sekaishi:2"], from: [["kyushu-sekaishi:2", /宗教改革/]] },
  { in: ["hokudai-sekaishi:2"], from: ["kyushu-sekaishi:2", "nagoya-sekaishi:2", ["kyushu-sekaishi:4", /南北戦争/]] },
  { in: ["kyushu-sekaishi:2"], from: [["hokudai-sekaishi:2", /フランス/], ["nagoya-sekaishi:2", /荘園/]] },
  { in: ["hokudai-sekaishi:1"], from: [["hokudai-sekaishi:4", /第二次/], ["nagoya-sekaishi:4", /冷戦/]] },
  { in: ["kyushu-sekaishi:1"], from: [["hokudai-sekaishi:3", /オスマン/], ["nagoya-sekaishi:2", /ローマ/]] },
  // 化学・物理 (2題しかなかった大問)
  { in: ["kobe-kagaku:4"], from: [["kyushu-kagaku:3", /糖|アミノ/], ["kyodai-kagaku:4", /高分子/], ["hokudai-kagaku:3", /高分子/], ["kagakudai-kagaku:3", /ナイロン/]] },
  { in: ["kyodai-butsuri:1"], from: ["kobe-butsuri:1", "handai-butsuri:1", "tohoku-butsuri:1"] },
  // 英語 (長文の論説・和文英訳)
  { in: ["tohoku-eigo:1", "kyushu-eigo:1", "nagoya-eigo:1", "kobe-eigo:1"], from: ["tohoku-eigo:1", "kyushu-eigo:1", "nagoya-eigo:1"] },
  { in: ["tohoku-eigo:2", "kyushu-eigo:2", "nagoya-eigo:2", "kobe-eigo:2"], from: ["tohoku-eigo:2", "nagoya-eigo:2"] },
  { in: ["tohoku-eigo:4", "kyushu-eigo:5", "hokudai-eigo:3"], from: ["tohoku-eigo:4", "kyushu-eigo:5", "hokudai-eigo:3", "kyodai-eigo:3", "handai-eigo:4"] },
  // 英語（和訳と内容説明の長文）。3題しかない大問に、同じ形の題を貸す
  { in: ["hokudai-eigo:1"], from: ["tohoku-eigo:1", "nagoya-eigo:1", "kyushu-eigo:1"] },
  { in: ["kyodai-eigo:1"], from: ["hokudai-eigo:1", "nagoya-eigo:1"] },
  { in: ["kyodai-eigo:2"], from: ["tohoku-eigo:1", "kyushu-eigo:1"] },
  { in: ["hitotsubashi-eigo:1"], from: ["handai-eigo:2", "hokudai-eigo:1"] },
  { in: ["kyushu-eigo:4"], from: ["handai-eigo:3"] },
  // 同じ大学の、別の日程・学部の型
  { in: ["handai-eigo-gaikokugo:1"], from: ["handai-eigo:1"] },
  { in: ["handai-eigo-gaikokugo:2"], from: ["handai-eigo:2"] },
  { in: ["handai-eigo-gaikokugo:3"], from: ["handai-eigo:3"] },
  { in: ["handai-eigo-gaikokugo:4", "kaiyodai-eigo:1", "kaiyodai-eigo:2"], from: ["handai-eigo:4", "kyodai-eigo:3"] },
  { in: ["handai-kokugo-hfje:1", "handai-kokugo-hfje:2"], from: ["handai-kokugo:1", "handai-kokugo-hfje:1", "handai-kokugo-hfje:2"] },
  { in: ["handai-kokugo-hfje:3"], from: ["handai-kokugo:3"] },
  { in: ["todai-kokugo-ri:1"], from: ["todai-kokugo:1"] },
  { in: ["todai-kokugo-ri:2"], from: ["todai-kokugo:2"] },
  { in: ["todai-kokugo-ri:3"], from: ["todai-kokugo:3"] },
  // 私大の英語
  { in: ["kyosan-eigo:4"], from: ["kansai-eigo:2"] },
  { in: ["rikkyo-eigo:3"], from: ["chuo-eigo:6"] },
  { in: ["chuo-eigo:6"], from: ["rikkyo-eigo:3"] },
  { in: ["waseda-eigo:4"], from: ["meiji-eigo:3", "aoyama-eigo:4", "rikkyo-eigo:4"] },
  { in: ["seikei-eigo:1"], from: ["chuo-eigo:7", "rikkyo-eigo:1"] },
  // 私大の歴史（語句と選択だけの大問どうし）
  { in: ["sophia-nihonshi:1"], from: ["keio-nihonshi:1", "waseda-nihonshi:1", "waseda-nihonshi:2"] },
  { in: ["sophia-nihonshi:2"], from: ["keio-nihonshi:2", "waseda-nihonshi:3", "waseda-nihonshi:4"] },
  { in: ["sophia-sekaishi:1"], from: ["waseda-sekaishi:2", "waseda-sekaishi:3", "waseda-sekaishi:1"] },
  { in: ["waseda-nihonshi:6"], from: [["gakushuin-nihonshi:2", /文化/]], kinds: ["term", "choice"] },
  { in: ["waseda-sekaishi:5"], from: [["gakushuin-sekaishi:3", /19世紀|恐慌|アメリカ/]], kinds: ["term", "choice"] },
  // 私大の日本史（史料を読んで、選択式の問い8つに答える大問どうし。問いの数・配点・形が同じ）(2027-01-02)
  { from: ["kwansei-nihonshi:4", "kansai-nihonshi:4"] },
  // 国語の古文・漢文（設問の数がちょうど同じで、自動の貸し合いに入らない分）
  { in: ["kyushu-kokugo:3"], from: ["kobe-kokugo:2"] },
  { in: ["kyushu-kokugo:4"], from: ["handai-kokugo:4"] },
  { in: ["sophia-kokugo:3"], from: [["waseda-kokugo:4", /韓非子/]] },
  // 国公立の歴史（語句だけを答える大問どうし）
  { in: ["todai-sekaishi:3"], from: ["kyodai-sekaishi:4", "kyodai-sekaishi:2"], kinds: ["term"] },
  { in: ["kyodai-sekaishi:2"], from: [["todai-sekaishi:3", /中国/]], kinds: ["term"] },
  { in: ["kyodai-sekaishi:4"], from: [["todai-sekaishi:3", /地中海/]], kinds: ["term"] },
  { in: ["kyodai-nihonshi:2"], from: ["ritsumei-nihonshi:1", "ritsumei-nihonshi:2", "ritsumei-nihonshi:3"], kinds: ["term"] },
  // 旧帝大の数学（自動の貸し合いで足りなかった大問）
  { in: ["kyushu-sugaku-ri:1"], from: ["tohoku-sugaku-ri:1", "kobe-sugaku-ri:2", "nagoya-sugaku-ri:1"] },
  { in: ["tohoku-sugaku-bun:1"], from: ["kyushu-sugaku-bun:2", "hitotsubashi-sugaku-bun:2"] },
  { in: ["tohoku-sugaku-ri:5"], from: ["hokudai-sugaku-ri:1"] },
  { in: ["kyodai-sugaku-ri:6"], from: ["hokudai-sugaku-ri:5", "kyushu-sugaku-ri:4"] },
  // 私大の数学（文系）
  { in: ["meiji-sugaku-bun:1", "aoyama-sugaku-bun:1", "rikkyo-sugaku-bun:1", "sophia-sugaku-bun:3"], from: ["meiji-sugaku-bun:1", "aoyama-sugaku-bun:1", "rikkyo-sugaku-bun:1", "doshisha-sugaku-bun:1"] },
  { in: ["aoyama-sugaku-bun:2", "keio-sugaku-bun:2"], from: ["aoyama-sugaku-bun:2", "keio-sugaku-bun:2", ["kwansei-sugaku-bun:3", /確率/]] },
  { in: ["hosei-sugaku-bun:2"], from: [["kwansei-sugaku-bun:3", /確率/]] },
  { in: ["hosei-sugaku-bun:1"], from: [["doshisha-sugaku-bun:2", /図形|ベクトル/]] },
  { in: ["hosei-sugaku-bun:3"], from: ["doshisha-sugaku-bun:3", ["ritsumei-sugaku-bun:2", /指数/]] },
  { in: ["sophia-sugaku-bun:1"], from: [["doshisha-sugaku-bun:3", /微分/], ["kansai-sugaku-bun:1", /二次/]] },
  { in: ["sophia-sugaku-bun:2"], from: [["kwansei-sugaku-bun:2", /数列|ベクトル/]] },
  { in: ["aoyama-sugaku-bun:3"], from: [["meiji-sugaku-bun:2", /放物線/], ["doshisha-sugaku-bun:3", /微分/]] },
  { in: ["aoyama-sugaku-bun:4"], from: [["meiji-sugaku-bun:2", /漸化式/], ["keio-sugaku-bun:3", /数列|漸化式/], ["doshisha-sugaku-bun:3", /数列/]] },
  { in: ["meiji-sugaku-bun:2"], from: ["aoyama-sugaku-bun:3", ["aoyama-sugaku-bun:4", /漸化式/], "doshisha-sugaku-bun:3"] },
  { in: ["keio-sugaku-bun:3"], from: [["aoyama-sugaku-bun:4", /漸化式/], ["meiji-sugaku-bun:2", /漸化式/]] },
  { in: ["meiji-sugaku-bun:3"], from: ["keio-sugaku-bun:6", "keio-sugaku-bun:5", ["aoyama-sugaku-bun:5", /ピタゴラス/]] },
  { in: ["aoyama-sugaku-bun:5"], from: [["rikkyo-sugaku-bun:2", /桁数/], ["meiji-sugaku-bun:3", /累乗/], ["keio-sugaku-bun:6", /階乗/]] },
  { in: ["rikkyo-sugaku-bun:2"], from: ["keio-sugaku-bun:6", ["aoyama-sugaku-bun:5", /相加/]] },
  { in: ["rikkyo-sugaku-bun:3", "keio-sugaku-bun:4", "waseda-sugaku-bun:2"], from: ["rikkyo-sugaku-bun:3", "keio-sugaku-bun:4"] },
  { in: ["keio-sugaku-bun:5"], from: [["meiji-sugaku-bun:3", /ベクトル/], ["waseda-sugaku-bun:3", /三角形/]] },
  { in: ["keio-sugaku-bun:6"], from: [["meiji-sugaku-bun:3", /カード|累乗/], ["rikkyo-sugaku-bun:2", /漸化式/], ["waseda-sugaku-bun:2", /漸化式|整数/]] },
  { in: ["waseda-sugaku-bun:3"], from: ["keio-sugaku-bun:5", ["keio-sugaku-bun:6", /パス/]] },
  { in: ["chuo-sugaku-bun:1"], from: [["rikkyo-sugaku-bun:2", /sin|桁数/], ["keio-sugaku-bun:4", /3次関数/]] },
  { in: ["chuo-sugaku-bun:2"], from: [["keio-sugaku-bun:6", /和/], ["waseda-sugaku-bun:2", /漸化式/], ["keio-sugaku-bun:3", /共通な項/]] },
  { in: ["chuo-sugaku-bun:3"], from: [["meiji-sugaku-bun:3", /カード/], ["rikkyo-sugaku-bun:2", /パス/], ["waseda-sugaku-bun:3", /さいころ/]] },
  { in: ["chuo-sugaku-bun:4"], from: [["keio-sugaku-bun:5", /三角形|六角形/], "rikkyo-sugaku-bun:3"] },
  // 私大の数学（理系）
  { in: ["waseda-sugaku-ri:1"], from: ["chuo-sugaku-ri:3"] },
  { in: ["waseda-sugaku-ri:2"], from: ["chuo-sugaku-ri:4"] },
  { in: ["waseda-sugaku-ri:3"], from: ["chuo-sugaku-ri:1"] },
  { in: ["waseda-sugaku-ri:4"], from: ["chuo-sugaku-ri:2"] },
  { in: ["waseda-sugaku-ri:5"], from: [["keio-sugaku-ri:5", /双曲線/], ["rikadai-sugaku-ri:3", /楕円/]] },
  { in: ["keio-sugaku-ri:5"], from: ["waseda-sugaku-ri:4", "waseda-sugaku-ri:5"] },
  { in: ["rikadai-sugaku-ri:2"], from: [["keio-sugaku-ri:2", /漸化式|級数/], "keio-sugaku-ri:3"] },
  { in: ["rikadai-sugaku-ri:3"], from: ["waseda-sugaku-ri:5", "waseda-sugaku-ri:2"] },
];
const MAX = 4;

// 手で組を書かない分: 数学 (旧帝大など) と、私大の日本史・世界史は、「題の単元」が自分の大問と同じ題を、ほかの大学から借りる。
//   - 自分の大問に出てくる答え方 (選択・語句・論述…) だけでできた題にかぎる。論述・史料が売りの大問 (AUTO_NOT) は借りない
const KYUTEI = /^(todai|kyodai|hitotsubashi|handai|kagakudai|hokudai|tohoku|nagoya|kyushu|kobe)-sugaku/;
const SHIDAI_SHI = /^(waseda|keio|meiji|aoyama|rikkyo|chuo|hosei|gakushuin|doshisha|ritsumei|kansai|kwansei)-(nihonshi|sekaishi)$/;
const AUTO_NOT = /論述|史料|歴史総合|美術|一問一答/;
const SECTION_NOT = /文化史|美術/;
const FULL = 6;
/** 大問の題に合わない単元をのぞく（空間図形の大問に、回転体の積分の題は入れない、など） */
const fits = (title: string, unit: string) => (/空間/.test(title) ? /kukan/.test(unit) : /微分/.test(title) && !/積分/.test(title) ? !/sekibun/.test(unit) : true);
const SOGO = /^h-hist-sogo/;
const sogo = (ps: ExamPoolSection[]) => ps.some((p) => p.section.questions.some((q) => SOGO.test(q.unit ?? p.unit)));
const autoGroup = (key: string) => (KYUTEI.test(key) ? "math" : SHIDAI_SHI.test(key) ? "shi" : null);
const kindsOf = (p: ExamPoolSection) => p.section.questions.map((q) => (q.type === "A" ? "a" : q.answer.kind));
/** 元の大問の「いくつ選ぶか」(pick) は、借りる側の設問の数に合わせる (小さいままだと、設問が足りずに組めない) */
const pickFor = (p: ExamPoolSection, count: readonly [number, number]) => (p.section.pick !== undefined && p.section.pick < count[1] ? { pick: count[1] } : {});
const bare = (s?: string) => (s ?? "").replace(/^第\d+問　/, "");

// 国語: 同じ分野（評論・小説や随筆・古文・漢文）の文章を、近い大学どうしで借りる。
//   - 自分の大問にある答え方の設問だけを残して借りる（記述だけの大問には、記述の設問だけ）。残りが設問の数に足りない文章は借りない
//   - 同じ作品の同じ場面（「姨捨」など）は、1つの模試に2つ入れない
const KOKUGO_KYU = /^(todai|kyodai|hitotsubashi|handai|hokudai|tohoku|nagoya|kyushu|kobe)-kokugo/;
const KOKUGO_NAN = /^(waseda|sophia|keio)-kokugo$/;
const KOKUGO_SHI = /^(kokugakuin|seikei|nichidai|seijo|meigaku|musashi|senshu|toyo|komazawa|kindai|konan|ryukoku|kyosan)-kokugo$/;
const KOKUGO_CHU = /^(meiji|aoyama|rikkyo|chuo|hosei|gakushuin|doshisha|ritsumei|kansai|kwansei)-kokugo$/;
/** 借りる大学 → 貸す大学 */
const KOKUGO_FROM: [RegExp, RegExp[]][] = [[KOKUGO_KYU, [KOKUGO_KYU]], [KOKUGO_NAN, [KOKUGO_NAN, KOKUGO_CHU]], [KOKUGO_SHI, [KOKUGO_CHU]], [KOKUGO_CHU, [KOKUGO_CHU]]];
const genre = (t: string) => (/文語文|要約/.test(t) ? null : /漢文/.test(t) ? "漢文" : /古文/.test(t) ? "古文" : /評論/.test(t) ? "評論" : /小説/.test(t) ? "小説" : /随筆/.test(t) ? "随筆" : null);
const genreOf = (sec: string, p: ExamPoolSection) => (/小説|随筆/.test(sec) ? (/^小説/.test(bare(p.section.title)) ? "小説" : /^随筆/.test(bare(p.section.title)) ? "随筆" : genre(sec)) : genre(sec));
const sakuhin = (t: string) => t.match(/「(.+?)」/)?.[1] ?? t.replace(/[（）]/g, "　").trim().split("　").pop()!;

/** 1つの大問に、資料つきの題と資料なしの題がまざっているとき:
 *  - 資料が「各問いは独立している」のような注意書きだけなら、同じ注意書きを資料なしの題にも付ける (付けないと、1問ずつばらばらに分かれて選ばれない)
 *  - それ以外は、どちらも同じように選ぶ (「資料つきを先に」のままだと、資料なしの題が1回も出ない) */
const NOTE = /^(各問いは独立|文頭に来る語)/;
const evenPrefer = (e: UnivExam): UnivExam => {
  let pool = e.pool;
  const sections = e.sections.map((s) => {
    const ps = pool.filter((p) => p.tag === s.poolTag);
    const m = ps.filter((p) => p.section.material?.length);
    if (!m.length || m.length === ps.length) return s;
    const note = m[0].section.material!;
    if (note.length === 1 && note[0].kind === "text" && NOTE.test(note[0].body)) {
      pool = pool.map((p) => (p.tag === s.poolTag && !p.section.material?.length ? { ...p, section: { ...p.section, material: note } } : p));
      return s;
    }
    return s.prefer ? { ...s, prefer: undefined } : s;
  });
  return { ...e, sections, pool };
};

export function lendQuestions(list: UnivExam[]): UnivExam[] {
  const exams = addNokori(addKumiawase(list)).map((e) => { const add = [...eigoTasu2(e.key), ...EIGO_KIJUTSU_2.filter((p) => p.tag.startsWith(`${e.key}:`))]; return add.length ? { ...e, pool: [...e.pool, ...add] } : e; });
  // 岡山大の「グラフ・データを英語で説明する」には、自由英作文ではなく、名古屋大の型の「表を読んで書く」問い（1つめ）を使う
  const data = exams.find((e) => e.key === "nagoya-eigo")!.pool.filter((p) => p.tag === "nagoya-eigo:4");
  const oka = exams.findIndex((e) => e.key === "okayama-eigo");
  if (oka >= 0 && data.length > 1) exams[oka] = { ...exams[oka], pool: [...exams[oka].pool.filter((p) => p.tag !== "okayama-eigo:3"), ...data.map((p) => ({ ...p, tag: "okayama-eigo:3", section: { ...p.section, id: `okayama-eigo-3-${p.section.id}`, pick: undefined, questions: p.section.questions.slice(0, 1) } }) as ExamPoolSection)] };
  const byTag = new Map<string, ExamPoolSection[]>();
  for (const e of exams) for (const p of e.pool) byTag.set(p.tag, [...(byTag.get(p.tag) ?? []), p]);
  const get = (m: M) => { const [tag, re] = typeof m === "string" ? [m, null] : m; return (byTag.get(tag) ?? []).filter((p) => !re || re.test(p.section.title ?? "")); };
  return exams.map((e) => {
    const titles = new Set(e.pool.map((p) => bare(p.section.title)));
    const used = new Set<ExamPoolSection>();
    const extra: ExamPoolSection[] = [];
    for (const s of e.sections) {
      const gs = GROUPS.filter((g) => (g.in ?? g.from).some((m) => (typeof m === "string" ? m : m[0]) === s.poolTag));
      const other = gs.flatMap((g) => g.from).filter((m) => !(typeof m === "string" ? m : m[0]).startsWith(`${e.key}:`));
      if (!other.length) continue;
      // 大学ごとに、ちがう所から順に借りる
      const at = exams.indexOf(e) % other.length;
      const lists = [...other.slice(at), ...other.slice(0, at)].map(get);
      const only = gs.find((g) => g.kinds)?.kinds;
      let k = 0;
      for (let i = 0; i < 6 && k < MAX; i++) {
        for (const xs of lists) {
          const p0 = xs[i];
          const p = p0 && only ? { ...p0, section: { ...p0.section, questions: p0.section.questions.filter((_, j) => only.includes(kindsOf(p0)[j])) } } : p0;
          if (!p || k >= MAX || used.has(p0) || p.section.questions.length < s.count[0] || titles.has(bare(p.section.title))) continue;
          used.add(p0);
          titles.add(bare(p.section.title));
          k++;
          extra.push({ ...p, tag: s.poolTag!, section: { ...p.section, ...pickFor(p, s.count), title: bare(p.section.title), id: `${e.key}-n-${p.section.id ?? p.section.title}` } });
        }
      }
    }
    const group = autoGroup(e.key);
    if (group) {
      const friends = exams.filter((x) => x !== e && x.kamoku === e.kamoku && autoGroup(x.key) === group);
      const at = exams.indexOf(e) % Math.max(1, friends.length);
      const ownSogo = sogo(e.pool);
      const others = [...friends.slice(at), ...friends.slice(0, at)];
      for (const s of e.sections) {
        if (AUTO_NOT.test(s.title) || SECTION_NOT.test(s.title)) continue;
        const own = e.pool.filter((p) => p.tag === s.poolTag);
        const units = new Set(own.map((p) => p.unit));
        const kinds = new Set(own.flatMap(kindsOf));
        let have = own.length + extra.filter((p) => p.tag === s.poolTag).length;
        for (let i = 0; i < 4 && have < FULL; i++) {
          for (const x of others) {
            const xs = x.pool.filter((p) => units.has(p.unit) && fits(s.title, p.unit) && (ownSogo || !sogo([p])) && !AUTO_NOT.test(p.section.title ?? "") && p.section.questions.length >= s.count[0] && kindsOf(p).every((k) => kinds.has(k)));
            const p = xs[i];
            if (!p || have >= FULL || used.has(p) || titles.has(bare(p.section.title))) continue;
            used.add(p);
            titles.add(bare(p.section.title));
            have++;
            extra.push({ ...p, tag: s.poolTag!, section: { ...p.section, ...pickFor(p, s.count), title: bare(p.section.title), id: `${e.key}-n-${p.section.id ?? p.section.title}` } });
          }
        }
      }
    }
    const froms = KOKUGO_FROM.find(([re]) => re.test(e.key))?.[1];
    if (froms) {
      const friends = exams.filter((x) => x !== e && froms.some((re) => re.test(x.key)));
      const at = exams.indexOf(e) % Math.max(1, friends.length);
      const others = [...friends.slice(at), ...friends.slice(0, at)];
      const ronri = e.groups.includes("論理国語");
      const works = new Set([...titles].map(sakuhin));
      for (const s of e.sections) {
        const own = [...e.pool, ...extra].filter((p) => p.tag === s.poolTag);
        const want = new Set(own.map((p) => genreOf(s.title, p)));
        const kinds = new Set(own.flatMap(kindsOf));
        let have = own.length;
        for (let i = 0; i < 6 && have < FULL; i++) {
          for (const x of others) {
            // 設問をちょうど使い切る文章は、もとの大学でも同じ数を出していた（＝答えのもれを点検ずみの）ときだけ借りる
            const cand = x.sections.flatMap((xs) => x.pool.filter((p) => p.tag === xs.poolTag && genreOf(xs.title, p) && want.has(genreOf(xs.title, p)) && (p.section.questions.length > s.count[0] + 1 || xs.count[0] >= s.count[0]) && (ronri || !p.section.questions.some((q) => /^h-jpn-(ronri|bungaku|koten)/.test(q.unit ?? p.unit)))));
            const p = cand[i];
            if (!p || have >= FULL || used.has(p) || works.has(sakuhin(bare(p.section.title)))) continue;
            const questions = p.section.questions.filter((q, k) => kinds.has(kindsOf(p)[k]) && q);
            if (questions.length < s.count[0]) continue;
            used.add(p);
            works.add(sakuhin(bare(p.section.title)));
            have++;
            extra.push({ ...p, tag: s.poolTag!, section: { ...p.section, ...pickFor(p, s.count), questions, title: bare(p.section.title), id: `${e.key}-n-${p.section.id ?? p.section.title}` } });
          }
        }
      }
    }
    return evenPrefer(extra.length ? { ...e, pool: [...e.pool, ...extra] } : e);
  });
}
