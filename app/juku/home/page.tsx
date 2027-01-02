import type { Metadata } from "next";
import { getCurrentUserId, getOrCreateSubscription } from "@bluespring/aoharu-entitlements";
import { JukuHomeView, type JukuHomeState } from "@/components/juku/JukuHomeView";
import { studentKadai } from "@/lib/team-pass/kadai-store";
import { dateLabel } from "@/lib/team-pass/schedule";
import { courseOpen, getTeamPass, roleOf, TEAM_METADATA_KIND } from "@/lib/team-pass/store";

// /juku/home：塾・教室の生徒のホーム（2026-12-26）。
// 招待コードを入れた生徒が、ここだけ開けば「きょうすること」（総合型選抜コースのつぎの回・教科の単元・よく使うAI）に行ける。
// 先生は、この URL を生徒さんに配る（先生用のページに書いてある）。料金の話は出さない。
// だれの塾かは、本人の利用権（subscriptions の stripe_price_id ＝ team_pass:<コード>）から読む。読めないときも、ページは開く。
// 教室版の席（lib/team-pass/seats.ts）で、出すものを変える：教科の席は教科の学習、総合型選抜の席は総合型選抜コースとAI、両方の席は全部。

export const metadata: Metadata = {
  title: "塾・教室のホーム｜アオハルOS",
  description: "塾・教室から招待コードを受け取った生徒のページです。総合型選抜コースのつぎの回、教科の単元、よく使うAIを、ここから開けます。",
  robots: { index: false, follow: false },
};
export const dynamic = "force-dynamic";

const nowMs = () => Date.now();

async function loadState(): Promise<JukuHomeState> {
  let userId: string | null = null;
  try {
    userId = await getCurrentUserId();
  } catch {
    userId = null;
  }
  if (!userId) return { kind: "guest" };
  try {
    const row = await getOrCreateSubscription(userId);
    const prefix = `${TEAM_METADATA_KIND}:`;
    const code = row.stripe_price_id?.startsWith(prefix) ? row.stripe_price_id.slice(prefix.length) : "";
    const pass = code ? await getTeamPass(code) : null;
    if (!pass || !pass.users.includes(userId)) return { kind: "nocode" };
    const ended = Date.parse(pass.endsAt) < nowMs();
    // 課題が読めなくても、ページは開く
    const kadai = ended
      ? []
      : await studentKadai(pass, userId).catch((e) => {
          console.error("[juku/home] kadai", e instanceof Error ? e.message : e);
          return [];
        });
    return { kind: "member", org: pass.org ?? "", until: dateLabel(pass.endsAt), ended, seat: roleOf(pass, userId), course: courseOpen(pass, userId), kadai };
  } catch (e) {
    console.error("[juku/home]", e instanceof Error ? e.message : e);
    return { kind: "unknown" };
  }
}

export default async function JukuHomePage() {
  return <JukuHomeView state={await loadState()} />;
}
