// 締切のあるコース（定期テスト・入試・検定・さかのぼり）のデータの型（2026-12-16 戦略キュー S04）。
// 進み具合はサーバーに保存しない（localStorage）。未成年の個人情報は入れない。

export type CourseGoal = "teiki" | "nyushi" | "kentei" | "sakanobori";

/** 1日にやること。unit = 単元を読む・ためす／moshi = 単元模試でまとめて解く／link = 教材を開く／test = 級の練習テスト */
export type CourseStep =
  | { kind: "unit"; unit: string; name: string }
  | { kind: "moshi"; units: string[] }
  | { kind: "link"; href: string; label: string; note?: string }
  | { kind: "test"; href: string };

export interface CourseDay {
  /** YYYY-MM-DD（日本時間） */
  date: string;
  /** 1 から */
  day: number;
  steps: CourseStep[];
}

export interface CoursePlan {
  goal: CourseGoal;
  title: string;
  days: CourseDay[];
  /** 1日の単元が3つ以上になる日がある（範囲をしぼるか、早めに始める） */
  heavy: boolean;
}
