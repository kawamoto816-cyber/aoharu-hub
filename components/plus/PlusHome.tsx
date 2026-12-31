"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { SmartSignUpButton } from "@/components/SmartSignUpButton";
import { PlusRoom } from "@/components/plus/PlusRoom";
import { SaveStatus } from "@/components/plus/SaveStatus";
import type { DashData } from "@/lib/gakko/dashboard";
import { PLUS } from "@/lib/plus/config";
import { PREVIEW_KEY } from "@/lib/plus/save";
import { untilLabel, viaLabel, type PlusVia } from "@/lib/plus/rules";

// /plus の入口（とびら）。いまの状態（使えるか・いつまでか）を見て、開いていれば部屋（components/plus/PlusRoom.tsx）を出す。
// 生徒が見る画面なので、値段と申し込みは出さない。

interface Me {
  live: boolean;
  signedIn: boolean;
  access: { ok: boolean; via: PlusVia; endsAt: string | null; canStartTrial: boolean; keepUntil: string | null } | null;
  member: { nick: string; grade: string } | null;
}

const card = "rounded-[20px] border-2 border-[#15172B] bg-white p-5 shadow-[5px_5px_0_#15172B]";
const btn = "inline-flex min-h-[48px] cursor-pointer items-center justify-center rounded-[14px] border-2 border-[#15172B] bg-[#FFE45C] px-6 text-[15.5px] font-black text-[#15172B] no-underline shadow-[3px_3px_0_#15172B]";
const sub = "inline-flex min-h-[44px] items-center justify-center rounded-[14px] border-2 border-[#15172B] bg-white px-5 text-[14px] font-black text-[#15172B] no-underline";

export function PlusHome({ preview, data, oshieru }: { preview: boolean; data: DashData; oshieru: string[] }) {
  const [me, setMe] = useState<Me | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let alive = true;
    fetch("/api/plus/me", { cache: "no-store" })
      .then((res) => (res.ok ? (res.json() as Promise<Me>) : Promise.reject(new Error(String(res.status)))))
      .then((j) => {
        if (!alive) return;
        setMe(j);
        // 公開の前：管理者として開いた端末でだけ、「セーブ」の同期をためせるように印を付ける（components/plus/PlusSync.tsx）
        if (preview && j.signedIn) {
          try {
            window.localStorage.setItem(PREVIEW_KEY, "1");
          } catch {
            // 書けなくても、画面はそのまま使える
          }
        }
      })
      .catch(() => {
        if (alive) setError("いまの状態を読みこめませんでした。少し待って、もう一度ひらいてください。");
      });
    return () => {
      alive = false;
    };
  }, [preview]);

  const start = async () => {
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/plus/me", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "start" }) });
      const j = (await res.json().catch(() => ({}))) as { ok?: boolean; access?: Me["access"] };
      if (!res.ok || !j.ok || !j.access) throw new Error(String(res.status));
      setMe((m) => (m ? { ...m, access: j.access ?? null } : m));
    } catch {
      setError("お試しを始められませんでした。少し待って、もう一度ためしてください。");
    } finally {
      setBusy(false);
    }
  };

  const a = me?.access ?? null;
  const notice = preview && (
    <p className="m-0 rounded-[12px] border-[1.5px] border-dashed border-[#15172B] bg-[#FFFBE6] px-3 py-2 text-[12.5px] font-bold leading-relaxed">公開の前の確認用です。このページは、管理者にだけ見えています。</p>
  );

  // とびらが開いている：部屋（ダッシュボード）を出す
  if (me?.signedIn && a?.ok)
    return (
      <div className="mx-auto max-w-[860px]">
        {notice}
        <div className="mb-3 mt-3 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <h1 className="m-0 text-[22px] font-black leading-tight">
            {PLUS.name}
            <span className="ml-2 text-[12.5px] font-bold text-[#3A3D55]">{PLUS.tagline}</span>
          </h1>
          <p className="m-0 text-[12px] font-bold text-[#11643A]">
            とびらは、開いています：{viaLabel(a.via)}
            {a.endsAt ? `（${untilLabel(a.endsAt)}）` : ""}
          </p>
        </div>
        <PlusRoom data={data} oshieru={oshieru} nick={me.member?.nick || null} memberGrade={me.member?.grade || null} />
        <SaveStatus />
        {/* お試し中だけ：おうちの人に見せるページへの入口（値段は、このページには出さない） */}
        {a.via === "trial" && (
          <p className="m-0 mt-3 text-center text-[12.5px] font-bold text-[#3A3D55]">
            おうちの人へ：
            <Link href={PLUS.parentPath} className="text-[#1533B8]">
              {PLUS.name}の説明のページ
            </Link>
          </p>
        )}
      </div>
    );

  return (
    <div className="mx-auto max-w-[720px]">
      {notice}
      <h1 className="m-0 mt-4 text-center text-[28px] font-black leading-tight">{PLUS.name}</h1>
      <p className="m-0 mt-1.5 text-center text-[14.5px] font-bold text-[#3A3D55]">{PLUS.tagline}</p>

      <section className={`${card} mt-5`} aria-live="polite">
        {error && <p className="m-0 text-[14px] font-bold text-[#B3261E]">{error}</p>}
        {!me && !error && <p className="m-0 text-[14px] font-bold text-[#5A5D73]">読みこんでいます…</p>}

        {me && !me.signedIn && (
          <>
            <h2 className="m-0 text-[18px] font-black">とびらを開けるには、登録が要ります</h2>
            <p className="m-0 mt-1.5 text-[14px] leading-relaxed text-[#3A3D55]">
              登録すると、お試し（{PLUS.trialDays}日）が始まります。カードは要りません。登録には、おうちの人のメールアドレスを使ってください。
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <SmartSignUpButton className={btn} analyticsLocation="plus_door" redirectUrl={PLUS.path}>
                登録して、とびらを開ける
              </SmartSignUpButton>
              <Link href="/learn/myjuku" className={sub}>
                中の見本を見る
              </Link>
            </div>
          </>
        )}

        {me?.signedIn && a && !a.ok && a.canStartTrial && (
          <>
            <h2 className="m-0 text-[18px] font-black">お試しを始めますか</h2>
            <p className="m-0 mt-1.5 text-[14px] leading-relaxed text-[#3A3D55]">{PLUS.trialDays}日のあいだ、記録が残り、どの端末でも続きから使えます。カードは要りません。</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <button type="button" onClick={start} disabled={busy} className={`${btn} disabled:opacity-60`}>
                {busy ? "始めています…" : "お試しを始める"}
              </button>
              <Link href="/learn/myjuku" className={sub}>
                中の見本を見る
              </Link>
            </div>
          </>
        )}

        {me?.signedIn && a && !a.ok && !a.canStartTrial && (
          <>
            <h2 className="m-0 text-[18px] font-black">とびらは、いま閉じています</h2>
            <p className="m-0 mt-1.5 text-[14px] leading-relaxed text-[#3A3D55]">
              授業・ドリル・模試は、これまでどおり全部使えます。
              {a.keepUntil ? `これまでの記録は、${untilLabel(a.keepUntil).replace("まで", "")}までとってあります。` : ""}
              とびらをもう一度開けるには、おうちの人に、下のページを見せてください。
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link href={PLUS.parentPath} className={btn}>
                おうちの人に見せる
              </Link>
              <Link href="/learn/myjuku" className={sub}>
                中の見本を見る
              </Link>
            </div>
          </>
        )}
      </section>
    </div>
  );
}
