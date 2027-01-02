// 共通テスト対策コース：土台の回（第5〜13回）に出す、単元の一覧（2027-01-02）。
// 単元のまとまりは、高校の地図（lib/school）の、教科と科目のまとまり（「数学Ⅰ」「物理基礎」など）をそのまま使う。
// 学校の地図を読みこむので、サーバーのページ（生徒の回のページ・先生のしおり・点検）だけで使う。
// （lib/kyotsu-chokuzen の kyotsuUnits とは別もの。あちらは、直前チェックのまとめの単元の数）

import { LEVELS } from "@/lib/school";

const KO = LEVELS.find((l) => l.key === "ko");

export interface KyotsuUnit {
  id: string;
  name: string;
  /** 単元のページ（授業 → 練習 → 単元模試） */
  href: string;
}

export interface KyotsuGroup {
  /** 「教科の鍵:まとまりの名前」（例 math:数学Ⅰ） */
  key: string;
  /** 画面に出す名前（英語だけ、教科の名前を頭につける） */
  label: string;
  units: KyotsuUnit[];
}

/** まとまりの鍵 → 単元の一覧（地図に無ければ null） */
export function kyotsuGroup(key: string): KyotsuGroup | null {
  const i = key.indexOf(":");
  const subject = KO?.subjects.find((s) => s.key === key.slice(0, i));
  const group = subject?.groups.find((g) => g.title === key.slice(i + 1));
  if (!subject || !group) return null;
  return {
    key,
    label: subject.key === "english" ? `${subject.name}：${group.title}` : group.title,
    units: group.units.map((u) => ({ id: u.id, name: u.name, href: `/learn/lecture/${u.id}` })),
  };
}
