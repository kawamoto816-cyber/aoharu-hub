"use client";

import { useEffect, useMemo, useSyncExternalStore } from "react";
import { useAuth } from "@clerk/nextjs";
import {
  STAMP_EVENT,
  STAMP_KEY,
  mergeStamps,
  readStamps,
  type StampBook,
} from "@/lib/kyoto/stamp";

// アオハルスタンプラリーの共通部品：端末の記録を読むフック、アカウントとの同期、スタンプの絵。

function subscribe(cb: () => void) {
  window.addEventListener(STAMP_EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(STAMP_EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}
const snap = () => {
  try {
    return window.localStorage.getItem(STAMP_KEY) ?? "{}";
  } catch {
    return "{}";
  }
};

export function useStamps(): StampBook {
  const raw = useSyncExternalStore(subscribe, snap, () => "{}");
  return useMemo(() => {
    try {
      const v = JSON.parse(raw);
      return v && typeof v === "object" ? (v as StampBook) : {};
    } catch {
      return {};
    }
  }, [raw]);
}

function allRows(b: StampBook) {
  return Object.entries(b).flatMap(([spot, m]) =>
    Object.entries(m).map(([mission, at]) => ({ spot, mission, at })),
  );
}

export async function pushStamps(
  rows: { spot: string; mission: string; at: string }[],
) {
  if (!rows.length) return;
  try {
    await fetch("/api/learn/kyoto/stamp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ stamps: rows }),
      keepalive: true,
    });
  } catch {
    // 送れなくても端末には残っている
  }
}

/** 登録している人だけ：アカウントの記録を端末に足し、端末の記録をアカウントに送る（見た目は出さない） */
export function KyotoStampSync() {
  const { isLoaded, isSignedIn } = useAuth();
  useEffect(() => {
    if (!isLoaded || !isSignedIn) return;
    let stopped = false;
    (async () => {
      try {
        const res = await fetch("/api/learn/kyoto/stamp", {
          cache: "no-store",
        });
        const j = (await res.json()) as {
          stamps?: { spot: string; mission: string; at: string }[];
        };
        if (stopped) return;
        if (Array.isArray(j.stamps)) mergeStamps(j.stamps);
      } catch {
        // 読めなくても続ける
      }
      if (!stopped) await pushStamps(allRows(readStamps()));
    })();
    return () => {
      stopped = true;
    };
  }, [isLoaded, isSignedIn]);
  return null;
}

/** 朱色のスタンプ。done=ぜんぶのミッションに正解（二重の枠） */
export function StampSeal({
  name,
  date,
  got,
  done,
  size = 96,
}: {
  name: string;
  date?: string;
  got: boolean;
  done?: boolean;
  size?: number;
}) {
  const chars = [...name].slice(0, 6);
  const fs = chars.length <= 3 ? 22 : chars.length <= 4 ? 18 : 14;
  const step = fs + 2;
  const top = 50 - ((chars.length - 1) * step) / 2 - (date ? 5 : 0);
  const c = got ? "#C8321E" : "#C9C6B8";
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      role="img"
      aria-label={
        got
          ? `${name}のスタンプ${date ? `（${date}）` : ""}`
          : `${name}（まだ）`
      }
      style={{ transform: got ? "rotate(-4deg)" : undefined }}
    >
      <rect
        x="6"
        y="6"
        width="88"
        height="88"
        rx="12"
        fill={got ? "#FFF5F1" : "#F7F6F1"}
        stroke={c}
        strokeWidth={got ? 4 : 2}
        strokeDasharray={got ? undefined : "5 5"}
      />
      {got && done ? (
        <rect
          x="13"
          y="13"
          width="74"
          height="74"
          rx="8"
          fill="none"
          stroke={c}
          strokeWidth="1.5"
        />
      ) : null}
      {chars.map((ch, i) => (
        <text
          key={i}
          x="50"
          y={top + i * step + fs * 0.36}
          textAnchor="middle"
          fontSize={fs}
          fontWeight="900"
          fill={c}
        >
          {ch}
        </text>
      ))}
      {got && date ? (
        <text x="50" y="86" textAnchor="middle" fontSize="8.5" fill={c}>
          {date}
        </text>
      ) : null}
    </svg>
  );
}
