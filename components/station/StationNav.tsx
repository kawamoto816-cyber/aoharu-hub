"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { JISHU, jishuHomeHref, jishuHref, jishuLive, jishuLivePath } from "@/lib/station/brand";
import { balance, useStation } from "@/lib/station/store";
import { paidWatch } from "@/lib/station/paid";

// 駅の中の案内。ラーニングトレインの案内ページは別の外枠 BinDoc で開く。募集中のときだけ hot で目立たせる。
// 2026-11-29：学習便を「ラーニングトレイン（ラートレ）」に改名。実験室はナビから外し、入口のいちばん下から行く（コインは実験室の中でだけ出す）。
// 入口（/station）は保護者が読むページなので、案内は少なくする。準備中の試作は「実験室」1つにまとめた（2026-11-23）。
const LAB = ["/station/lab", "/station/board", "/station/circle", "/station/stage", "/station/ranking", "/station/shelf"];
const ROOMS: { href: string; label: string; hot?: boolean }[] = [
  { href: "/station", label: "駅の入口" },
  { href: "/station/gakushubin", label: "ラーニングトレイン（次は春）" },
  { href: "/station/room", label: "アオハルーム（無料）" },
  { href: "/station/passport", label: "パスポート" },
  { href: "/station/staff", label: "職員室" },
  { href: "/station/course", label: "直前コース" },
  { href: "/station/guide", label: "使い方" },
];
// 新しい名前（アオハル自習室。lib/station/brand.ts）のときの案内。駅・列車の言葉は使わない。
// 人が進行する回（旧称：ラーニングトレイン）のご案内は、入口のページの下から行く。
const PAID = paidWatch();
const ROOMS_JISHU: { href: string; label: string; hot?: boolean }[] = [
  { href: jishuHomeHref(), label: "入口" },
  { href: JISHU.room, label: `${JISHU.free}（無料）` },
  // 保護者の方のページ（公開の前＝見守りコース／アオハル プラスルームの公開のあと＝プラスルームの保護者の方のページ。lib/station/paid.ts）
  { href: PAID.href, label: `${PAID.name}（保護者の方）` },
  { href: "/station/passport", label: "パスポート" },
  { href: "/station/staff", label: "職員室" },
  { href: "/station/course", label: "直前コース" },
  { href: "/station/guide", label: "使い方" },
];

export function StationNav({ preview = false }: { /** 確認用のページでは、スイッチの前でも新しい名前で見せる */ preview?: boolean }) {
  // 確認用の道（/station/v2/…）で開いているときも、「いまここ」は本番の道（/station/…）でくらべる
  const path = jishuLivePath(usePathname());
  const s = useStation();
  const jishu = jishuLive(preview);
  return (
    <nav aria-label={jishu ? `${JISHU.short}の中の案内` : "駅の中の案内"} className="flex flex-wrap items-center gap-1.5">
      {(jishu ? ROOMS_JISHU : ROOMS).map((r) => {
        const inLab = LAB.some((l) => path.startsWith(l));
        const on = r.href === "/station" || r.href === "/station/v2" ? path === "/station" : r.href === "/station/lab" ? inLab : path.startsWith(r.href);
        return (
          <Link
            key={r.href}
            // 確認用のページでは、行き先も確認用の道にする（切りかえたあと・本番のページでは、そのまま）
            href={jishuHref(r.href, preview)}
            aria-current={on ? "page" : undefined}
            className={`inline-flex min-h-[44px] items-center rounded-full border-[1.5px] border-[#15172B] px-3 py-1.5 text-[13px] font-black no-underline ${on ? "bg-[#1533B8] text-white" : r.hot ? "bg-[#FFE45C] text-[#15172B] hover:bg-[#FFD400]" : "bg-white text-[#15172B] hover:bg-[#E6EAFB]"}`}
          >
            {r.label}
          </Link>
        );
      })}
      {/* ブルーコインは試作なので、実験室とその中のページでだけ出す */}
      {LAB.some((l) => path.startsWith(l)) ? (
        <span className="ml-auto rounded-full bg-[#15172B] px-3 py-1.5 text-[13px] font-black text-white" title="ブルーコイン（換金できない感謝のしるし）">
          <Coin /> {balance(s)}
        </span>
      ) : null}
    </nav>
  );
}

export function Coin({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" aria-label="ブルーコイン" role="img" className="inline-block align-[-2px]">
      <circle cx="10" cy="10" r="9" fill="#2F6BFF" stroke="#0B2A8C" strokeWidth="1.5" />
      <path d="M7 6h4a2 2 0 0 1 0 4H7zM7 10h4.5a2 2 0 0 1 0 4H7z" fill="none" stroke="#fff" strokeWidth="1.6" />
    </svg>
  );
}

/** わかった星（0〜3）。とった星は ★、まだの分は ☆ で出す（色だけの差にすると、どの授業も★★★に見えてしまうため） */
export function Stars({ n, size = 15 }: { n: number; size?: number }) {
  return (
    <span role="img" aria-label={n ? `わかった星 ${n}つ（3つが最高）` : "わかった星はまだ"} className="whitespace-nowrap" style={{ fontSize: size, letterSpacing: 1 }}>
      {n ? <span className="text-[#E0A800]">{"★".repeat(n)}</span> : null}
      <span className="text-[#8A8C9C]">{"☆".repeat(3 - n)}</span>
    </span>
  );
}
