import type { Metadata } from "next";
import Link from "next/link";
import { SmartSignUpButton } from "@/components/SmartSignUpButton";
import {
  PassportDays,
  PassportSubjects,
  PassportTotals,
} from "@/components/station/PassportView";
import { StationShell } from "@/components/station/StationShell";
import { getCurrentUserId } from "@/lib/aoharu-entitlements";
import { JISHU } from "@/lib/station/brand";
import { NEXT } from "@/lib/station/gakushubin";
import {
  loadPassport,
  PASSPORT_SPANS,
  periodOfDays,
} from "@/lib/station/passport";
import { jishuNow, stHref } from "@/lib/station/preview";
import { getStationShare } from "@/lib/station/share-store";
import { TOC_LIVE } from "@/lib/toc/flags";
import { createStaffLinkAction, regenerateStaffLinkAction } from "./actions";

// /station/passport：アオハルパスポート。本人の学びの記録（学習ログ・ラーニングトレインの乗車・アオハルームの集中）を1ページで見る。
// いまある記録を読んで並べるだけで、新しい保存はしない（lib/station/passport.ts）。ログインした本人にだけ出る。
// 2026-12-28：新しい名前（アオハル オンライン自習室。スイッチが入っているか、確認用の /station/v2/passport で開いたとき）では、
//   「アオハルーム」を「自由席」と書き、列車の言葉（乗車）を使わない。本人のページなので、有料の案内（見守りコース）は出さない。
export const metadata: Metadata = TOC_LIVE.jishushitsu
  ? {
      title: `アオハルパスポート｜${JISHU.name}`,
      description: `アオハルラーンで学んだ単元と、${JISHU.free}で集中した時間を、1ページで見られる記録のページです。`,
      robots: { index: false, follow: false },
    }
  : {
  title: "アオハルパスポート｜アオハルステーション",
  description:
    "アオハルラーンで学んだ単元、ラーニングトレインの乗車、アオハルームで集中した時間を、1ページで見られる記録のページです。",
  robots: { index: false, follow: false },
};
export const dynamic = "force-dynamic";

const card =
  "rounded-[16px] border-[1.5px] border-[#15172B] bg-white p-4 sm:p-5";
const primary =
  "inline-flex min-h-[48px] items-center justify-center rounded-[14px] bg-[#1533B8] px-5 text-[15px] font-black text-white no-underline shadow-[0_4px_0_#0B1F7A]";
const secondary =
  "inline-flex min-h-[48px] items-center justify-center rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-5 text-[15px] font-black text-[#15172B] no-underline";
const BASE = "https://app.bluespring.co.jp";

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ days?: string }>;
}) {
  const sp = await searchParams;
  const userId = await getCurrentUserId();
  // 新しい名前で出すか。home：このページの道（確認用のときは /station/v2/passport）
  const jishu = jishuNow();
  const home = stHref("/station/passport");
  if (!userId) {
    return (
      <StationShell here="アオハルパスポート" notice={<></>}>
        <h1 className="m-0 text-[28px] font-black leading-snug">
          アオハルパスポート
        </h1>
        <p className="m-0 mt-2 max-w-[40em] text-[15px] leading-relaxed text-[#3A3D55]">
          {jishu
            ? `アプリの中の、あなたの記録のページです。アオハルラーンで学んだ単元と、${JISHU.free}で集中した時間が、日ごとに残ります。無料で使えます。`
            : "アプリの中の、あなたの記録のページです。アオハルラーンで学んだ単元、ラーニングトレインに乗った日、アオハルームで集中した時間が、日ごとに残ります。無料で使えます。"}
        </p>
        <div className={`${card} mt-5`}>
          <p className="m-0 text-[15px] font-black">
            記録を残すには、無料の登録が必要です。
          </p>
          <p className="m-0 mt-1 text-[14px] leading-relaxed text-[#3A3D55]">
            登録した日から、解いた問題の数が記録されます。登録より前の分は入りません。
          </p>
          <SmartSignUpButton
            redirectUrl={home}
            className={`${primary} mt-3`}
          >
            ログイン／無料で登録する
          </SmartSignUpButton>
        </div>
      </StationShell>
    );
  }

  const { days, from, to } = periodOfDays(sp.days);
  const [p, share] = await Promise.all([
    loadPassport(userId, from, to),
    getStationShare(userId),
  ]);
  const token = share.token;
  const name = p.member?.nick ? `${p.member.nick} さん` : "あなた";

  return (
    <StationShell here="アオハルパスポート" notice={<></>}>
      <h1 className="m-0 text-[28px] font-black leading-snug">
        アオハルパスポート
      </h1>
      <p className="m-0 mt-1 text-[14px] leading-relaxed text-[#4A4D63]">
        {name}の、この{days}日間の記録です
        {p.member?.grade ? `（${p.member.grade}）` : ""}。
      </p>

      <nav aria-label="期間" className="mt-3 flex flex-wrap gap-1.5">
        {PASSPORT_SPANS.map((n) => (
          <Link
            key={n}
            href={n === 28 ? home : `${home}?days=${n}`}
            aria-current={n === days ? "true" : undefined}
            className={`rounded-full border-[1.5px] border-[#15172B] px-3 py-1.5 text-[13px] font-black no-underline ${n === days ? "bg-[#15172B] text-white" : "bg-white text-[#15172B]"}`}
          >
            {n}日
          </Link>
        ))}
      </nav>

      {!p.ready ? (
        <p className={`${card} mt-4 text-[14px] leading-relaxed`}>
          いま、記録を読みこめません。少し時間をおいて、もう一度開いてください。
        </p>
      ) : (
        <>
          <div className="mt-4">
            <PassportTotals p={p} />
          </div>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link href="/learn" className={primary}>
              アオハルラーンで学ぶ
            </Link>
            {jishu ? (
              <>
                <Link href={stHref("/station/room")} className={secondary}>
                  {JISHU.free}に入る
                </Link>
                {/* 人が進行する回（旧称：ラーニングトレイン）は、募集しているあいだだけ入口を出す（lib/station/gakushubin.ts の NEXT.open） */}
                {NEXT.open ? (
                  <Link href="/station/gakushubin/ride" className={secondary}>
                    人が進行する回に入る
                  </Link>
                ) : null}
              </>
            ) : (
              <>
                <Link href="/station/room" className={secondary}>
                  アオハルームに入る
                </Link>
                <Link href="/station/gakushubin/ride" className={secondary}>
                  ラーニングトレインに乗車する
                </Link>
              </>
            )}
          </div>

          {p.subjects.length ? (
            <>
              <h2 className="m-0 mt-8 text-[20px] font-black">
                教科ごとのまとめ
              </h2>
              <div className="mt-3">
                <PassportSubjects p={p} />
              </div>
            </>
          ) : null}

          <h2 className="m-0 mt-8 text-[20px] font-black">日ごとの記録</h2>
          <div className="mt-3">
            <PassportDays p={p} showText />
          </div>
        </>
      )}

      <section className="mt-10 grid gap-3 sm:grid-cols-2">
        <div className={card}>
          <h2 className="m-0 text-[17px] font-black">学校に出す記録</h2>
          <p className="m-0 mt-1 text-[14px] leading-relaxed text-[#3A3D55]">
            この記録を、学校へ提出できる1枚の書類にします。期間をえらんで、印刷するか
            PDF
            で保存してください。出席の扱いは、在籍する学校の校長先生が判断します。
          </p>
          <Link href={stHref("/station/passport/record")} className={`${secondary} mt-3`}>
            学校に出す記録をつくる
          </Link>
        </div>
        <div className={card}>
          <h2 className="m-0 text-[17px] font-black">見守る大人に見せる</h2>
          <p className="m-0 mt-1 text-[14px] leading-relaxed text-[#3A3D55]">
            保護者の方や先生が、ログインなしで数字だけを見られるリンクです。あなたが書いた文（今日やること）は出ません。リンクを知っている人はだれでも開けるので、見せたい人にだけ送ってください。
          </p>
          {!share.ready ? (
            <p className="m-0 mt-3 rounded-[10px] bg-[#F3F0E6] px-3 py-2 text-[13.5px] font-black">
              共有リンクは準備中です。もうしばらくお待ちください。
            </p>
          ) : token ? (
            <>
              <p className="m-0 mt-3 break-all rounded-[10px] bg-[#F3F0E6] px-3 py-2 font-mono text-[13px]">{`${BASE}/station/staff/view/${token}`}</p>
              <form action={regenerateStaffLinkAction}>
                <button
                  type="submit"
                  className="mt-2 cursor-pointer border-0 bg-transparent p-0 text-[13px] font-black text-[#1533B8] underline"
                >
                  リンクを作り直す（前のリンクは開けなくなります）
                </button>
              </form>
              <p className="m-0 mt-1 text-[12.5px] leading-relaxed text-[#4A4D63]">
                このリンクで見られるのは、この学習の記録だけです。
              </p>
            </>
          ) : (
            <form action={createStaffLinkAction}>
              <button
                type="submit"
                className={`${secondary} mt-3 cursor-pointer`}
              >
                リンクをつくる
              </button>
            </form>
          )}
        </div>
      </section>
    </StationShell>
  );
}
