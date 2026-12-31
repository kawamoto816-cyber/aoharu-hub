"use client";

import Link from "next/link";
import { useAuth } from "@clerk/nextjs";
import { SmartSignUpButton } from "@/components/SmartSignUpButton";
import type { KyotoGeo } from "@/lib/kyoto/geo";
import { stampDate } from "@/lib/kyoto/stamp";
import { KyotoNaviButton } from "./KyotoNavi";
import { KyotoStampSync, StampSeal, useStamps } from "./KyotoStamp";
import { KeepNote } from "@/components/plus/KeepNote";

// スタンプ帳（自分だけのページ）。スタンプは端末に残り、登録するとアカウントにも残る。無料。

export function KyotoStampBook({
  spots,
  here,
}: {
  spots: {
    id: string;
    name: string;
    href: string;
    missions: number;
    geo?: KyotoGeo;
    access?: string;
  }[];
  here: string;
}) {
  const { isLoaded, isSignedIn } = useAuth();
  const book = useStamps();
  const got = spots.filter((s) => Object.keys(book[s.id] ?? {}).length > 0);
  const done = spots.filter(
    (s) => Object.keys(book[s.id] ?? {}).length >= s.missions,
  );
  return (
    <div>
      <KyotoStampSync />
      <div className="rounded-[14px] border-[1.5px] border-[#C8321E] bg-white px-4 py-3.5">
        <p className="m-0 text-[12px] font-black tracking-wider text-[#C8321E]">
          あつめたスタンプ
        </p>
        <p className="m-0 text-[38px] font-black leading-tight tabular-nums">
          {got.length}
          <span className="ml-1 text-[15px] font-bold text-[#5A5D73]">
            ／ {spots.length}か所（ぜんぶクリア {done.length}か所）
          </span>
        </p>
        {isLoaded && !isSignedIn ? (
          <div className="mt-2 text-[13.5px] leading-relaxed">
            <p className="m-0">
              <KeepNote what="登録していないあいだのスタンプ" before="いまは、この端末の中だけに残っています" k="aoharu.kyoto.stamp.v1" />無料の登録をすると、機種をかえてもスタンプが残ります。
            </p>
            <SmartSignUpButton
              className="mt-2 min-h-[44px] rounded-[10px] bg-[#1533B8] px-4 text-[14.5px] font-black text-white"
              analyticsLocation="kyoto_stamp"
              redirectUrl={here}
            >
              無料で登録して、スタンプを残す
            </SmartSignUpButton>
          </div>
        ) : isSignedIn ? (
          <p className="m-0 mt-1 text-[13px] text-[#5A5D73]">
            登録ずみです。スタンプはアカウントにも残ります。
          </p>
        ) : null}
      </div>
      <ul className="m-0 mt-4 grid list-none grid-cols-3 gap-x-2 gap-y-4 p-0 sm:grid-cols-4">
        {spots.map((s) => {
          const mine = book[s.id] ?? {};
          const n = Object.keys(mine).length;
          return (
            <li key={s.id} className="min-w-0 text-center">
              <Link href={s.href} className="inline-block no-underline">
                <StampSeal
                  name={s.name}
                  date={stampDate(mine)}
                  got={n > 0}
                  done={n >= s.missions}
                  size={92}
                />
                <span className="block text-[12px] font-bold text-[#15172B]">
                  {s.name}
                </span>
                <span className="block text-[11px] text-[#5A5D73]">
                  {n}／{s.missions}
                </span>
              </Link>
              {s.geo && (
                <KyotoNaviButton
                  target={{
                    id: s.id,
                    name: s.name,
                    href: s.href,
                    access: s.access,
                    geo: s.geo,
                  }}
                />
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
