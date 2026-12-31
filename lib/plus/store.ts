import { getSetting, setSetting } from "@/lib/social/store";
import { trialEndsFor, type PlusRecord } from "./rules";

// プラスルームの記録（お試し・期限・月払いの写し）。保存先は app_settings（key/value。新しいテーブルは作らない）：
//   plus:<ユーザーID> → PlusRecord（JSON）
// お子さんの本名・学校名は持たない（ニックネームと学年は、自習室の登録 station_members を使う）。

const recKey = (userId: string) => `plus:${userId}`;

export async function getPlus(userId: string): Promise<PlusRecord | null> {
  const raw = await getSetting(recKey(userId));
  if (!raw) return null;
  try {
    const r = JSON.parse(raw) as Partial<PlusRecord>;
    if (!r || typeof r !== "object" || r.userId !== userId) return null;
    return {
      userId,
      createdAt: typeof r.createdAt === "string" ? r.createdAt : new Date(0).toISOString(),
      trialEnds: typeof r.trialEnds === "string" ? r.trialEnds : null,
      passEnds: typeof r.passEnds === "string" ? r.passEnds : null,
      passKind: r.passKind === "year" || r.passKind === "shogaku" || r.passKind === "otameshi" || r.passKind === "family" ? r.passKind : null,
      sub: r.sub && typeof r.sub === "object" && typeof r.sub.subId === "string" ? r.sub : null,
    };
  } catch {
    return null;
  }
}

export async function savePlus(rec: PlusRecord): Promise<void> {
  await setSetting(recKey(rec.userId), JSON.stringify(rec));
}

/** お試しを始める（もう始めていたら、そのまま返す）。accountCreatedAtMs＝アカウントを作った時刻 */
export async function ensureTrial(userId: string, accountCreatedAtMs: number, now: number = Date.now()): Promise<PlusRecord> {
  const cur = await getPlus(userId);
  if (cur?.trialEnds) return cur;
  const rec: PlusRecord = {
    userId,
    createdAt: cur?.createdAt ?? new Date(now).toISOString(),
    trialEnds: trialEndsFor(accountCreatedAtMs, now),
    passEnds: cur?.passEnds ?? null,
    passKind: cur?.passKind ?? null,
    sub: cur?.sub ?? null,
  };
  await savePlus(rec);
  return rec;
}
