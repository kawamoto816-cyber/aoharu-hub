import "server-only";
import { getSupabaseAdmin } from "@/lib/aoharu-entitlements/supabase/client";
import { gakkoData } from "@/lib/gakko";
import type { DashData } from "@/lib/gakko/dashboard";
import { GAKKO_GRADES } from "@/lib/gakko/timetable";
import { hasUnitMoshi } from "@/lib/moshi/unit";
import { OSHIERU_UNITS } from "@/lib/oshieru";
import { getSetting, setSetting } from "@/lib/social/store";
import { getRoomMember } from "@/lib/station/room-store";
import { plusAccess } from "./access";
import { subAlive, type PlusRecord } from "./rules";
import { rowKey } from "./save-server";
import { claimOnce, getPlus, listMailUsers, releaseOnce } from "./store";
import { sendPlusMail } from "./stripe";
import { watchWeek } from "./watch-store";
import { weeklyDue, weeklyMail, weeklyPlan, type WeekKid, type WeekSpan } from "./weekly";
import { WEEKLY_KEYS, weekFacts, type WeeklySaved } from "./weekly-facts";

// 保護者の方への「週のまとめ」を送る（月曜の朝7時〜。決まりと文は lib/plus/weekly.ts）。5分ごとの定時処理 app/internal/jishu/run から呼ぶ。
// 送り先のある（＝申し込みのあった・保護者の方のページで登録した）アカウントを順に見て、いまプラスルームを使えていて、止めていない人に送る。同じ週のメールは、二度送らない（plus_once:weekly:<ユーザーID>:<月曜>）。
// 家族プランは、つないであるきょうだいの分も、同じ1通に入れる。
// 保存先：plus_weekly:<ユーザーID> → { monday, quiet }（さいごに決めた週と、その週に記録が無かったか）／plus_weekly_done → 送り終わった週の月曜。

const PER_RUN = 30;

/** その人の、週のまとめに使う記録（サーバーに写してあるもの）を読む */
async function savedOf(userId: string): Promise<WeeklySaved> {
  const names = Object.values(WEEKLY_KEYS).map((k) => rowKey(userId, k));
  const { data, error } = await getSupabaseAdmin().from("app_settings").select("key,value").in("key", names);
  if (error) throw new Error(`app_settings select: ${error.message}`);
  const rows = new Map(((data ?? []) as { key: string; value: string }[]).map((r) => [r.key, r.value]));
  const out = {} as WeeklySaved;
  for (const [name, k] of Object.entries(WEEKLY_KEYS) as [keyof WeeklySaved, string][]) {
    let v: string | null = null;
    const raw = rows.get(rowKey(userId, k));
    if (raw) {
      try {
        const p = (JSON.parse(raw) as { v?: unknown }).v;
        if (typeof p === "string") v = p;
      } catch {
        // こわれた行は、記録なしとして数える
      }
    }
    out[name] = v;
  }
  return out;
}

/** 報告の送り先があって、止めていない人か（このあと、いまプラスルームを使えているかを見る） */
function wants(rec: PlusRecord | null): rec is PlusRecord & { mail: string; key: string } {
  return !!rec?.mail && !!rec.key && !rec.reportOff;
}

async function lastQuiet(userId: string, span: WeekSpan): Promise<boolean> {
  try {
    const v = JSON.parse((await getSetting(`plus_weekly:${userId}`)) ?? "{}") as { monday?: string; quiet?: boolean };
    return v.quiet === true && typeof v.monday === "string" && v.monday < span.monday;
  } catch {
    return false;
  }
}

export interface WeeklyRun {
  due: string | null;
  sent: number;
  quiet: number;
  skipped: number;
  errors: string[];
  more: boolean;
}

export async function runPlusWeekly(nowMs: number = Date.now()): Promise<WeeklyRun> {
  const span = weeklyDue(nowMs);
  const out: WeeklyRun = { due: span?.monday ?? null, sent: 0, quiet: 0, skipped: 0, errors: [], more: false };
  if (!span || !process.env.RESEND_API_KEY) return out;
  if ((await getSetting("plus_weekly_done").catch(() => null)) === span.monday) return out;
  const users = await listMailUsers();
  if (!users.length) return out;
  let ctx: { data: DashData; oshieru: string[] } | null = null;
  let handled = 0;
  for (const userId of users) {
    if (handled >= PER_RUN) {
      out.more = true;
      break;
    }
    const mark = `weekly:${userId}:${span.monday}`;
    try {
      const rec = await getPlus(userId);
      if (!wants(rec)) continue;
      // いまプラスルームを使えている人にだけ送る（お申し込みのある人のほか、保護者の方のページで送り先を登録した、お試し中の人など。lib/plus/parent-mail.ts）
      if (!(await plusAccess(userId, nowMs)).ok) continue;
      if (!(await claimOnce(mark))) continue;
      handled++;
      try {
        if (!ctx) {
          const base = gakkoData();
          ctx = { data: { ...base, moshi: Object.keys(base.units).filter(hasUnitMoshi) }, oshieru: OSHIERU_UNITS };
        }
        const ids = [userId, ...(subAlive(rec.sub) && rec.sub!.plan === "family" ? (rec.kids ?? []) : [])];
        const kids: WeekKid[] = [];
        for (const id of ids) {
          const member = await getRoomMember(id);
          const grade = GAKKO_GRADES.includes(member?.grade ?? "") ? (member!.grade as string) : "";
          // 見守りの設定で、その週に予定があったときは「予定◯回のうち、◯回に入室」を足す（読めなかったら、その行を出さないだけ）
          const watch = await watchWeek(userId, id, span.monday).catch(() => null);
          kids.push({ nick: member?.nick ?? "", facts: weekFacts(await savedOf(id), { ...ctx, grade }, span), watch });
        }
        const plan = weeklyPlan(kids, await lastQuiet(userId, span));
        if (plan === "skip") out.skipped++;
        else {
          if (!(await sendPlusMail(rec.mail, weeklyMail(kids, span, rec.key, plan === "quiet")))) throw new Error("メールを送れませんでした");
          if (plan === "quiet") out.quiet++;
          else out.sent++;
        }
        await setSetting(`plus_weekly:${userId}`, JSON.stringify({ monday: span.monday, quiet: plan !== "send" }));
      } catch (e) {
        await releaseOnce(mark).catch(() => null);
        throw e;
      }
    } catch (e) {
      out.errors.push(e instanceof Error ? e.message : String(e));
    }
  }
  // 全員を見終わって、失敗も無ければ、この週は終わり（次の5分からは、一覧を読まずに帰る）
  if (!out.more && !out.errors.length) await setSetting("plus_weekly_done", span.monday).catch(() => null);
  return out;
}
