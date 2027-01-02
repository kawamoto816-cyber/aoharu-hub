import { SEAT_KEYS, SEATS, type SeatCount, type SeatKey } from "./pricing";

// 教室版の「席」の決まりだけ（Stripe も DB もさわらない。画面とサーバーの両方で使う）。
//
// 席＝先生の名簿に載る生徒1人。教科の教材は、席がなくても、だれでも同じものを無料で使える。
//   教科の席      … 先生のページに教科の記録が出る。教科のAIの回数がふえる（個人の Pro と同じ）。
//   総合型選抜の席 … 先生のページに添削・面接練習の記録が出る。総合型選抜のAIを回数の制限なく使える。
//   両方の席      … 上の2つの両方（前の「1人 月980円」と同じ中身）。
//   コースの席    … 両方の席の中身に、コースのしくみ（コースの名簿・先生カード・出願日からの逆算・先生のチェック）を足したもの（2027-01-02）。
//   先生          … 無料で1人分。中身は両方の席と同じ。
// 席の種類がないコード（無料お試し・1回払いのシーズンプラン・開始日の前）は、全員が「両方の席」と同じ。コースのしくみも、全員が使える（lib/team-pass/store.ts の courseOpen）。

export type SeatRole = SeatKey | "teacher";
/** 割り当てるときの順（安い順。先生の席は最後） */
export const SEAT_ROLES = [...SEAT_KEYS, "teacher"] as const;

/** 先生用に足す人数（料金はかからない） */
export const TEACHER_SEATS = 1;

export const ROLE_NAME: Record<SeatRole, string> = {
  kyoka: SEATS.kyoka.name,
  sogo: SEATS.sogo.name,
  both: SEATS.both.name,
  course: SEATS.course.name,
  teacher: "先生（無料）",
};

export const isSeatRole = (v: unknown): v is SeatRole =>
  typeof v === "string" && (SEAT_ROLES as readonly string[]).includes(v);

/** 先生のページに、教科の記録が出る席か */
export const coversKyoka = (r: SeatRole) => r !== "sogo";
/** 先生のページに、添削・面接練習の記録が出る席か */
export const coversSogo = (r: SeatRole) => r !== "kyoka";
/** コースのしくみ（コースの名簿・先生カード・逆算・先生のチェック）を使える席か。席の種類がないコードは、lib/team-pass/store.ts の courseOpen が見る */
export const coversCourse = (r: SeatRole) => r === "course";

export type RoleCount = Record<SeatRole, number>;

/** 契約の数（先生の分を足したもの） */
export const capacityOf = (plan: SeatCount): RoleCount => ({ ...plan, teacher: TEACHER_SEATS });

export function countRoles(roles: SeatRole[]): RoleCount {
  const out: RoleCount = { kyoka: 0, sogo: 0, both: 0, course: 0, teacher: 0 };
  for (const r of roles) out[r]++;
  return out;
}

/** 新しく入る人の席。空いている席を、安い順にえらぶ（最後は先生の席）。空きがなければ null */
export function pickSeat(plan: SeatCount, used: RoleCount): SeatRole | null {
  const cap = capacityOf(plan);
  return SEAT_ROLES.find((r) => used[r] < cap[r]) ?? null;
}

/** 割り当てが契約の数におさまっているか。おさまらなければ、足りない席の名前と数 */
export function overSeats(plan: SeatCount, roles: SeatRole[]): { role: SeatRole; have: number; want: number } | null {
  const cap = capacityOf(plan);
  const used = countRoles(roles);
  const role = SEAT_ROLES.find((r) => used[r] > cap[r]);
  return role ? { role, have: cap[role], want: used[role] } : null;
}

/**
 * 引きついだ人たちに、席をならべて入れる（契約したときに1回だけ）。
 * 先に決まっている席はそのまま使い、決まっていない人は、空いている席に安い順で入れる。
 */
export function fillSeats(
  plan: SeatCount,
  users: string[],
  current: Record<string, SeatRole> = {},
): { seatOf: Record<string, SeatRole>; auto: string[] } {
  const seatOf: Record<string, SeatRole> = {};
  const used: RoleCount = { kyoka: 0, sogo: 0, both: 0, course: 0, teacher: 0 };
  const cap = capacityOf(plan);
  const auto: string[] = [];
  const rest: string[] = [];
  for (const u of users) {
    const r = current[u];
    if (r && used[r] < cap[r]) {
      seatOf[u] = r;
      used[r]++;
    } else rest.push(u);
  }
  for (const u of rest) {
    // 契約の数より人が多いことは、申し込みのときに止めている。念のため、あふれたら先生の席と同じあつかいにしない（教科の席）
    const r = pickSeat(plan, used) ?? "kyoka";
    seatOf[u] = r;
    used[r]++;
    auto.push(u);
  }
  return { seatOf, auto };
}
