// お正月の学習あそび（2026-12-24 冬休みの提案の9番）。住所と、すごろくのマスの決まりだけ（画面にも外にも触らない）。
export const OSHOGATSU = "/learn/oshogatsu";
export const SUGOROKU_KEYS = ["sho1", "sho2", "sho3", "sho4", "sho5", "sho6", "chu1", "chu2", "chu3"] as const;
export const sugorokuHref = (key: string) => `${OSHOGATSU}/sugoroku/${key}`;

/** 5列×6段＝30マス。0＝スタート、29＝ゴール。問題でないマス（学年の漢字の負担を避けて、ひらがな多め） */
export const COLS = 5;
export const ROWS = 6;
export const SPECIAL: Record<number, string> = {
  4: "おとしだま！ 2つ すすむ",
  9: "右の人に 1つ ほめて もらう",
  13: "はつゆめを 話す",
  17: "ねぼう… 1つ もどる",
  21: "すきな 単元を 1つ おしえる",
  25: "もう 1回 サイコロ",
};
export const QUIZ_CELLS = Array.from({ length: COLS * ROWS - 2 }, (_, i) => i + 1).filter((n) => !(n in SPECIAL));

/** 左右にくねくね進む並び：マスの番号 → 段と列（いちばん下の段から上へ） */
export const cellAt = (row: number, col: number) => {
  const up = ROWS - 1 - row;
  return up * COLS + (up % 2 === 0 ? col : COLS - 1 - col);
};
