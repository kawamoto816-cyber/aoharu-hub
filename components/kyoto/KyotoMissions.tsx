"use client";

import { useState } from "react";
import Link from "next/link";
import { useAuth } from "@clerk/nextjs";
import { addStamp, stampDate } from "@/lib/kyoto/stamp";
import type { KyotoMission } from "@/lib/kyoto/types";
import { KyotoStampSync, StampSeal, pushStamps, useStamps } from "./KyotoStamp";

// 寺社ページの「現場ミッション」。現地で見つけて答えると、その寺社のスタンプがもらえる（無料）。
// 写真は端末の中で表示するだけで、どこにも送らない。

const KIND = { find: "見つける", count: "数える", read: "読む" } as const;

function Mission({
  spot,
  m,
  no,
  cleared,
}: {
  spot: string;
  m: KyotoMission;
  no: number;
  cleared: boolean;
}) {
  const { isSignedIn } = useAuth();
  const [wrong, setWrong] = useState<number | null>(null);
  const [photo, setPhoto] = useState<string | null>(null);
  return (
    <li
      className={`rounded-[14px] border-[1.5px] px-4 pb-4 pt-3.5 ${cleared ? "border-[#C8321E] bg-[#FFF5F1]" : "border-[#15172B] bg-white"}`}
    >
      <p className="m-0 text-[12px] font-black text-[#C8321E]">
        ミッション{no}・{KIND[m.kind]}
        {cleared ? "　✓ クリア" : ""}
      </p>
      <p className="m-0 mt-1 text-[15.5px] font-bold leading-relaxed">
        {m.task}
      </p>
      <div className="mt-2.5 flex flex-wrap gap-2">
        {m.choices.map((c, i) => {
          const isAns = i === m.answer;
          return (
            <button
              key={c}
              type="button"
              disabled={cleared}
              onClick={() => {
                if (isAns) {
                  const at = new Date().toISOString();
                  addStamp(spot, m.id, at);
                  setWrong(null);
                  if (isSignedIn)
                    void pushStamps([{ spot, mission: m.id, at }]);
                } else setWrong(i);
              }}
              className={`min-h-[44px] rounded-[10px] border-[1.5px] px-3.5 py-2 text-[14.5px] font-bold ${
                cleared && isAns
                  ? "border-[#C8321E] bg-[#C8321E] text-white"
                  : wrong === i
                    ? "border-[#9A9DB0] bg-[#EEEDE6] text-[#5A5D73]"
                    : "border-[#15172B] bg-white text-[#15172B]"
              }`}
            >
              {c}
            </button>
          );
        })}
      </div>
      {wrong !== null && !cleared ? (
        <p className="m-0 mt-2 text-[13.5px] text-[#5A5D73]">
          ちがうようです。もういちど現地で確かめてみよう。
        </p>
      ) : null}
      {cleared ? <p className="m-0 mt-2 text-[14px]">{m.reveal}</p> : null}
      <div className="mt-2.5">
        <label className="inline-flex min-h-[40px] cursor-pointer items-center rounded-[10px] border border-[#D9D6C8] bg-[#F7F6F1] px-3 text-[13px] font-bold">
          📷 見つけたものを撮る
          <input
            type="file"
            accept="image/*"
            capture="environment"
            className="sr-only"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (!f) return;
              if (photo) URL.revokeObjectURL(photo);
              setPhoto(URL.createObjectURL(f));
            }}
          />
        </label>
        {photo ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={photo}
              alt="あなたが撮った写真"
              className="mt-2 block max-h-[220px] rounded-[10px] border border-[#D9D6C8]"
            />
            <p className="m-0 mt-1 text-[11.5px] text-[#5A5D73]">
              この写真は、いまの画面に表示しているだけです。サイトには送られず、保存もされません。
            </p>
          </>
        ) : null}
      </div>
    </li>
  );
}

export function KyotoMissions({
  spot,
  name,
  missions,
  stampHref,
}: {
  spot: string;
  name: string;
  missions: KyotoMission[];
  stampHref: string;
}) {
  const book = useStamps();
  const mine = book[spot] ?? {};
  const n = missions.filter((m) => mine[m.id]).length;
  return (
    <div>
      <KyotoStampSync />
      <div className="flex items-center gap-3.5 rounded-[14px] border-[1.5px] border-[#C8321E] bg-white px-4 py-3">
        <StampSeal
          name={name}
          date={stampDate(mine)}
          got={n > 0}
          done={n === missions.length}
          size={84}
        />
        <div className="min-w-0 text-[13.5px] leading-relaxed">
          <b className="block text-[15px]">
            {n === 0
              ? "1つ正解すると、スタンプがもらえます"
              : n === missions.length
                ? "ぜんぶクリア！ 二重わくのスタンプです"
                : `スタンプをもらいました（${n}／${missions.length}）`}
          </b>
          現地で見つけて、答えを確かめよう。
          <Link
            href={stampHref}
            className="ml-1 font-bold text-[#1533B8] underline"
          >
            スタンプ帳を見る →
          </Link>
        </div>
      </div>
      <ol className="m-0 mt-3 grid list-none gap-3 p-0">
        {missions.map((m, i) => (
          <Mission
            key={m.id}
            spot={spot}
            m={m}
            no={i + 1}
            cleared={!!mine[m.id]}
          />
        ))}
      </ol>
      <p className="m-0 mt-2 text-[12px] text-[#5A5D73]">
        立入禁止の場所には入らず、撮影禁止の場所では撮らないでください。歩きながらの操作はやめましょう。
      </p>
    </div>
  );
}
