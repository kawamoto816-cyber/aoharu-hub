import type { Metadata } from "next";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { LearnShell } from "@/components/learn/LearnShell";
import { ParentPage, type ParentView } from "@/components/plus/ParentPage";
import { getCurrentUserId } from "@/lib/aoharu-entitlements";
import { isAdminUser } from "@/lib/metrics/admin-auth";
import { plusAccess } from "@/lib/plus/access";
import { PLUS } from "@/lib/plus/config";
import { familyView } from "@/lib/plus/code-store";
import { maskMail } from "@/lib/plus/mail";
import { MAILREG } from "@/lib/plus/parent-mail";
import { pendingParentMail } from "@/lib/plus/parent-mail-store";
import { subAlive } from "@/lib/plus/rules";
import { getPlusByKey } from "@/lib/plus/store";
import { watchKids } from "@/lib/plus/watch-store";
import { ensureForSession, healPlus } from "@/lib/plus/stripe";
import { TOC_LIVE } from "@/lib/toc/flags";

// /plus/hogosha：アオハル プラスルームの、保護者の方のページ（2026-12-31。docs/plus-room.md の「保護者のページと支払い」）。
// 値段と申し込みは、このページにだけ出す（生徒の画面には出さない）。申し込みは、お子さんが使うアカウントにログインした状態で、保護者の方が行う。
// 解約・カードの変更は、保護者の方に届いたメールのリンク（/plus/hogosha/k/<鍵>）を開いたときだけ、このページに出る。
// 公開の前（TOC_LIVE.plusRoom が false）は、管理者にだけ見える。公開まで、検索には出さない。
export const dynamic = "force-dynamic";

// 公開のあとは、検索に出す（設定ページ・支払いから戻った画面は、URL に「?」が付くので、正規のURLをこのページにそろえる）
const DESC = `保護者の方へ：${PLUS.full}（${PLUS.tagline}）のご案内です。学習の記録を残し、目標を決めて続けるための、お子さんの部屋。月${PLUS.price.monthly.toLocaleString("ja-JP")}円（税込）・家族プラン 月${PLUS.price.family.toLocaleString("ja-JP")}円・1年パス ${PLUS.price.year.toLocaleString("ja-JP")}円。はじめの${PLUS.trialDays}日は、お試しです（カードの登録は要りません）。`;
export const metadata: Metadata = {
  title: `保護者の方へ｜${PLUS.full}（${PLUS.tagline}）`,
  description: DESC,
  alternates: { canonical: `${PLUS.site}${PLUS.parentPath}` },
  robots: { index: TOC_LIVE.plusRoom, follow: TOC_LIVE.plusRoom },
  openGraph: { title: `保護者の方へ｜${PLUS.full}（${PLUS.tagline}）`, description: DESC, url: `${PLUS.site}${PLUS.parentPath}` },
};

/** 期限が、まだ先か（リクエストのたびに見る） */
const stillOn = (iso: string | null): iso is string => !!iso && Date.parse(iso) > Date.now();

export default async function PlusParentPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  // 設定ページ（メールのリンクを開いた保護者の方）は、公開の前でも見られる（公開の前に、ためしに申し込んだ分の解約ができるように）
  const jar = await cookies();
  const rec = await getPlusByKey(jar.get(PLUS.cookie)?.value).catch(() => null);
  // 確認のメールのリンクを開いた人（保護者の方のメールアドレスの登録。あいことばは、30分だけクッキーにある）
  const pend = await pendingParentMail(jar.get(MAILREG.cookie)?.value).catch(() => null);
  if (!TOC_LIVE.plusRoom && !rec && !pend && !(await isAdminUser().catch(() => ({ ok: false }))).ok) notFound();
  const sp = await searchParams;
  const one = (v: string | string[] | undefined) => (typeof v === "string" ? v : "");

  // 支払いから戻ってきた：Webhook より先に着いても、ここで記録に写す
  let paid: ParentView["paid"] = null;
  if (one(sp.checkout) === "success" && one(sp.session_id)) {
    const r = await ensureForSession(one(sp.session_id)).catch((e) => {
      console.error("[plus] return", e instanceof Error ? e.message : e);
      return null;
    });
    paid = r ? { state: r.state, plan: r.plan } : { state: "unknown", plan: null };
  } else if (one(sp.checkout) === "cancel") paid = { state: "cancel", plan: null };

  const userId = await getCurrentUserId().catch(() => null);
  // 支払いが済んでいるのに写せていない分があれば、ここで写す（支払いのあと、このページに戻らずに閉じたとき）
  if (userId && !paid) await healPlus(userId).catch(() => false);
  const access = userId ? await plusAccess(userId).catch(() => null) : null;
  // 設定ページのアカウントが、いまプラスルームを使えているか（お申し込みが無くても、お試しなどで使えていることがある）
  const recAccess = rec ? await plusAccess(rec.userId).catch(() => null) : null;

  const view: ParentView = {
    preview: !TOC_LIVE.plusRoom,
    signedIn: !!userId,
    paid,
    linkState: one(sp.m) === "x" ? "bad" : rec ? "open" : "none",
    confirm: pend ? { mail: maskMail(pend.mail) } : null,
    confirmBad: !pend && one(sp.c) === "x",
    account: access ? { ok: access.ok, via: access.via, endsAt: access.endsAt, monthly: subAlive(access.rec?.sub ?? null), hasLink: !!(access.rec?.key && access.rec.mail) } : null,
    manage: rec
      ? {
          plan: rec.sub?.plan ?? null,
          status: rec.sub?.status ?? null,
          periodEnd: rec.sub?.periodEnd ?? null,
          cancelAtPeriodEnd: rec.sub?.cancelAtPeriodEnd ?? false,
          passEnds: stillOn(rec.passEnds) ? rec.passEnds : null,
          passKind: !stillOn(rec.passEnds) ? null : rec.passKind === "year" ? "year" : "code",
          mail: maskMail(rec.mail),
          reportOff: rec.reportOff === true,
          newsOff: rec.newsOff === true,
          access: recAccess ? { ok: recAccess.ok, via: recAccess.via, endsAt: recAccess.endsAt } : null,
          // お申し込み（月払い・家族プラン・1年パス）が続いているあいだは、送り先の登録を消せない
          canDrop: !subAlive(rec.sub) && !(rec.passKind === "year" && stillOn(rec.passEnds)),
          family: subAlive(rec.sub) && rec.sub?.plan === "family" ? familyView(rec) : null,
          // 見守りの設定（お申し込みが続いているあいだ。読めなかったときは、出さない）
          watch: await watchKids(rec).catch(() => []),
        }
      : null,
  };

  return (
    <LearnShell crumbs={[{ href: "/learn", label: "まなぶ" }, { href: PLUS.path, label: PLUS.name }, { label: "保護者の方へ" }]}>
      <ParentPage view={view} />
    </LearnShell>
  );
}
