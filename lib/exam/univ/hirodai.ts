import type { UnivExam } from "./types";
import { PARTS, fromParts } from "./parts";

// 「型の部品」方式の大学別型 (lib/exam/univ/parts.ts)。大問の中身は旧帝大・神戸大の型と共通で、
// 時間・大問の並び・配点・題だけをこの大学の傾向に合わせている。
// 形式は受験情報サイトの公開情報（下の参考）を参考にした。正確な時間・配点は各大学の募集要項で確かめること。

// 広島大学型 英語（国公立・2次）。参考: https://jyuke-labo.com/daigakujyukentaisaku/hiroshimadaigaku/eigo/
export const U_HIRODAI_EIGO: UnivExam = fromParts({
  key: "hirodai-eigo",
  univ: "広島大学",
  kamoku: "英語",
  tier: "国公立",
  order: 121,
  basis: "前期日程の個別学力検査「英語」（全学部共通・120分）の傾向を参考。配点は学部で異なるため200点満点にした。各大問は旧帝大・神戸大の型と共通の部品で組んでいる",
  format: "120分・大問4題。記述中心の長文読解2題、会話文、自由英作文。",
  minutes: 120,
  groups: ["語彙", "文法", "技能"],
  daimon: [
    { title: "第1問　長文読解（論説）", points: 60, parts: ["hokudai-eigo:1", "tohoku-eigo:1", "nagoya-eigo:1", "kyushu-eigo:1", "kobe-eigo:1"], count: [5, 5] },
    { title: "第2問　長文読解（論説・要約）", points: 60, parts: ["hokudai-eigo:2", "tohoku-eigo:2", "nagoya-eigo:2", "kyushu-eigo:2", "kobe-eigo:2"], count: [5, 5] },
    { title: "第3問　会話文", points: 40, parts: PARTS.eigoTalk },
    { title: "第4問　自由英作文", points: 40, parts: PARTS.eigoEssay },
  ],
});

// 広島大学型 数学（文系）（国公立・2次）。参考: https://jyuke-labo.com/daigakujyukentaisaku/hiroshimadaigaku/suugaku/
export const U_HIRODAI_SUGAKU_BUN: UnivExam = fromParts({
  key: "hirodai-sugaku-bun",
  univ: "広島大学",
  kamoku: "数学（文系）",
  tier: "国公立",
  order: 221,
  basis: "前期日程の個別学力検査「数学」文系（120分・大問4題・記述式）の傾向を参考。配点は学部で異なるため200点満点にした。大問は旧帝大・神戸大の型と共通の部品で組んでいる",
  format: "120分・大問4題のすべて記述式。数学Ⅱ・Bが多め。微分・積分、図形と方程式、数列、確率。",
  minutes: 120,
  groups: ["数学Ⅰ", "数学A", "数学Ⅱ", "数学B", "数学C"],
  daimon: [
    { title: "第1問　微分・積分", points: 50, parts: PARTS.bunCalc },
    { title: "第2問　図形と方程式・ベクトル", points: 50, parts: [...PARTS.bunCoord, ...PARTS.bunVector] },
    { title: "第3問　数列・整数", points: 50, parts: PARTS.bunSeq },
    { title: "第4問　場合の数・確率", points: 50, parts: PARTS.bunProb },
  ],
});

// 広島大学型 数学（理系）（国公立・2次）。参考: https://jyuke-labo.com/daigakujyukentaisaku/hiroshimadaigaku/suugaku/
export const U_HIRODAI_SUGAKU_RI: UnivExam = fromParts({
  key: "hirodai-sugaku-ri",
  univ: "広島大学",
  kamoku: "数学（理系）",
  tier: "国公立",
  order: 321,
  basis: "前期日程の個別学力検査「数学」理系（150分・大問5題・記述式）の傾向を参考。配点は学部で異なるため200点満点にした。大問は旧帝大・神戸大の型と共通の部品で組んでいる",
  format: "150分・大問5題のすべて記述式。微分・積分、確率、数列が中心。複素数平面・ベクトルも。",
  minutes: 150,
  groups: ["数学Ⅰ", "数学A", "数学Ⅱ", "数学B", "数学Ⅲ", "数学C"],
  daimon: [
    { title: "第1問　微分法とその応用", points: 40, parts: PARTS.riDiff },
    { title: "第2問　積分法とその応用", points: 40, parts: PARTS.riInt },
    { title: "第3問　確率", points: 40, parts: PARTS.riProb },
    { title: "第4問　数列・極限", points: 40, parts: [...PARTS.riSeq, ...PARTS.riLimit] },
    { title: "第5問　複素数平面・ベクトル", points: 40, parts: [...PARTS.riComplex, ...PARTS.riVector] },
  ],
});

// 広島大学型 物理（国公立・2次）。大問は旧帝大・神戸大の型と共通の部品で組んでいる。
// 試験時間・大問の数・配点は大学の募集要項で確かめていない（理科1科目75分・大問3題・100点はアオハルの目安）。
export const U_HIRODAI_BUTSURI: UnivExam = fromParts({
  key: "hirodai-butsuri",
  univ: "広島大学",
  kamoku: "物理",
  tier: "国公立",
  order: 290,
  basis: "前期日程の個別学力検査「物理」を想定。試験時間・大問の数・配点は確かめていないため、理科1科目ぶんの75分・大問3題・100点はアオハルの目安。大問は旧帝大・神戸大の型と共通の部品で組んでいる",
  format: "75分・大問3題（目安）。力学・電磁気・波動または熱力学を1題ずつ、誘導にしたがって式を立てて解く記述式。",
  minutes: 75,
  groups: ["物理基礎", "物理"],
  daimon: [
    { title: "第1問　力学", points: 35, parts: PARTS.phyMech },
    { title: "第2問　電磁気", points: 35, parts: PARTS.phyEM },
    { title: "第3問　波動・熱力学", points: 30, parts: PARTS.phyWaveHeat },
  ],
});

// 広島大学型 化学（国公立・2次）。大問は旧帝大・神戸大の型と共通の部品で組んでいる。
// 試験時間・大問の数・配点は大学の募集要項で確かめていない（理科1科目75分・大問3題・100点はアオハルの目安）。
export const U_HIRODAI_KAGAKU: UnivExam = fromParts({
  key: "hirodai-kagaku",
  univ: "広島大学",
  kamoku: "化学",
  tier: "国公立",
  order: 291,
  basis: "前期日程の個別学力検査「化学」を想定。試験時間・大問の数・配点は確かめていないため、理科1科目ぶんの75分・大問3題・100点はアオハルの目安。大問は旧帝大・神戸大の型と共通の部品で組んでいる",
  format: "75分・大問3題（目安）。理論・無機・有機を1題ずつ。計算は式も書かせる記述式。",
  minutes: 75,
  groups: ["化学基礎", "化学"],
  daimon: [
    { title: "第1問　理論", points: 35, parts: PARTS.chemTheory },
    { title: "第2問　無機", points: 30, parts: PARTS.chemInorg },
    { title: "第3問　有機", points: 35, parts: PARTS.chemOrg },
  ],
});

// 広島大学型 生物（国公立・2次）。大問は旧帝大・神戸大の型と共通の部品で組んでいる。
// 試験時間・大問の数・配点は大学の募集要項で確かめていない（理科1科目75分・大問3題・100点はアオハルの目安）。
export const U_HIRODAI_SEIBUTSU: UnivExam = fromParts({
  key: "hirodai-seibutsu",
  univ: "広島大学",
  kamoku: "生物",
  tier: "国公立",
  order: 298,
  basis: "前期日程の個別学力検査「生物」を想定。試験時間・大問の数・配点は確かめていないため、理科1科目ぶんの75分・大問3題・100点はアオハルの目安。大問は旧帝大・神戸大の型と共通の部品で組んでいる",
  format: "75分・大問3題（目安）。細胞と代謝・遺伝と発生・体のはたらきと生態を1題ずつ。実験の結果を読み、理由を文で説明させる。",
  minutes: 75,
  groups: ["生物基礎", "生物"],
  daimon: [
    { title: "第1問　細胞と代謝", points: 35, parts: PARTS.bioCell },
    { title: "第2問　遺伝と発生", points: 30, parts: PARTS.bioGene },
    { title: "第3問　体のはたらきと生態", points: 35, parts: PARTS.bioBodyEco },
  ],
});
