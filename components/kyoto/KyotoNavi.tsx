"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { trackEvent } from "@/lib/analytics";
import {
  ARRIVE_M,
  bearingDeg,
  dirWord,
  distWord,
  distanceM,
  type KyotoGeo,
} from "@/lib/kyoto/geo";

// 「ここへ行く」：行き先を1つえらぶと、いまいる場所からの方角（大きな矢印）と距離を出す。地図アプリを使わない人のための案内。
// - 道順は出さない（まっすぐの方角と距離だけ）。遠いときは、まず最寄りの駅・バス停の案内文を見せる。
// - 位置はこの画面の中で使うだけで、どこにも送らない・保存しない。
// - 画面を開いているあいだだけ動く。

export type NaviTarget = {
  id: string;
  name: string;
  href: string;
  access?: string;
  geo: KyotoGeo;
};

type Pos = { lat: number; lng: number; acc: number };
type OrientationEventLike = DeviceOrientationEvent & {
  webkitCompassHeading?: number;
};

const FAR_M = 2500;

export function KyotoNaviButton({
  target,
  className,
}: {
  target: NaviTarget;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        onClick={() => {
          setOpen(true);
          trackEvent("kyoto_navi_open", { spot: target.id });
        }}
        className={
          className ??
          "mt-1 inline-flex min-h-[44px] w-full items-center justify-center rounded-[10px] border-[1.5px] border-[#1533B8] bg-white px-2 text-[14px] font-black text-[#1533B8]"
        }
      >
        ここへ行く
      </button>
      {open && <KyotoNavi target={target} onClose={() => setOpen(false)} />}
    </>
  );
}

function KyotoNavi({
  target,
  onClose,
}: {
  target: NaviTarget;
  onClose: () => void;
}) {
  const [pos, setPos] = useState<Pos | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [heading, setHeading] = useState<number | null>(null);
  const [voice, setVoice] = useState(false);
  const lastSpoken = useRef<{ at: number; bucket: number }>({
    at: 0,
    bucket: -1,
  });

  // いまいる場所を追いかける（この画面を開いているあいだだけ）
  useEffect(() => {
    if (!("geolocation" in navigator)) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- 位置情報が使えない端末だと、開いた時点でわかる
      setErr("この端末では、位置情報が使えません。");
      return;
    }
    const id = navigator.geolocation.watchPosition(
      (p) => {
        setErr(null);
        setPos({
          lat: p.coords.latitude,
          lng: p.coords.longitude,
          acc: p.coords.accuracy,
        });
      },
      (e) => {
        setErr(
          e.code === e.PERMISSION_DENIED
            ? "位置情報がゆるされていません。スマホの設定で、このサイトの「位置情報」をゆるしてから、もう一度ひらいてください。"
            : "いまいる場所がわかりません。空の見える場所で、少し待ってみてください。",
        );
      },
      { enableHighAccuracy: true, maximumAge: 5000, timeout: 20000 },
    );
    return () => navigator.geolocation.clearWatch(id);
  }, []);

  // スマホの向き（コンパス）。iPhone は、ボタンを押してゆるしてもらう必要がある
  const onOrient = useCallback((ev: Event) => {
    const e = ev as OrientationEventLike;
    if (typeof e.webkitCompassHeading === "number")
      setHeading(e.webkitCompassHeading);
    else if (e.absolute && typeof e.alpha === "number")
      setHeading((360 - e.alpha) % 360);
  }, []);
  const startCompass = useCallback(async () => {
    try {
      const D = window.DeviceOrientationEvent as unknown as
        { requestPermission?: () => Promise<string> } | undefined;
      if (D?.requestPermission) {
        const r = await D.requestPermission();
        if (r !== "granted") return;
      }
      window.addEventListener("deviceorientationabsolute", onOrient, true);
      window.addEventListener("deviceorientation", onOrient, true);
      trackEvent("kyoto_navi_compass", { spot: target.id });
    } catch {
      // コンパスが使えなくても、方角のことばと距離は出る
    }
  }, [onOrient, target.id]);
  useEffect(
    () => () => {
      window.removeEventListener("deviceorientationabsolute", onOrient, true);
      window.removeEventListener("deviceorientation", onOrient, true);
      window.speechSynthesis?.cancel();
    },
    [onOrient],
  );

  const dist = pos ? distanceM(pos, target.geo) : null;
  const bearing = pos ? bearingDeg(pos, target.geo) : null;
  const arrived = dist !== null && dist <= ARRIVE_M;
  const far = dist !== null && dist > FAR_M;
  // 矢印の向き：コンパスがあれば「体の向き」に合わせ、なければ「画面の上が北」
  const arrow =
    bearing === null
      ? 0
      : heading === null
        ? bearing
        : (bearing - heading + 360) % 360;

  const say = useCallback((text: string) => {
    try {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "ja-JP";
      u.rate = 0.9;
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(u);
    } catch {
      // 読み上げが使えない端末では何もしない
    }
  }, []);

  const sentence =
    dist === null || bearing === null
      ? ""
      : arrived
        ? `${target.name}に、着きました。`
        : `${target.name}は、${dirWord(bearing)}の方向、あと${distWord(dist)}です。`;

  // 声の案内：100メートル（遠いときは500メートル）進むごとに。少なくとも20秒あける
  useEffect(() => {
    if (!voice || dist === null || !sentence) return;
    const bucket = arrived ? 0 : Math.ceil(dist / (dist > 1500 ? 500 : 100));
    const now = Date.now();
    if (
      bucket !== lastSpoken.current.bucket &&
      now - lastSpoken.current.at > 20000
    ) {
      lastSpoken.current = { at: now, bucket };
      say(sentence);
    }
  }, [voice, dist, arrived, sentence, say]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${target.name}へ行く`}
      className="fixed inset-0 z-50 overflow-y-auto bg-[#FFFDF5] text-left text-[#15172B]"
    >
      <div className="mx-auto flex min-h-full max-w-[520px] flex-col px-4 pb-8 pt-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="m-0 text-[14px] font-black text-[#C8321E]">行き先</p>
            <p className="m-0 text-[28px] font-black leading-tight">
              {target.name}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[52px] shrink-0 rounded-[12px] border-[2px] border-[#15172B] bg-white px-4 text-[17px] font-black"
          >
            とじる
          </button>
        </div>

        {err ? (
          <p className="m-0 mt-6 rounded-[14px] border-[2px] border-[#C8321E] bg-white p-4 text-[18px] font-bold leading-relaxed">
            {err}
          </p>
        ) : dist === null || bearing === null ? (
          <p className="m-0 mt-10 text-center text-[20px] font-bold leading-relaxed">
            いまいる場所を、しらべています…
            <span className="mt-2 block text-[15px] font-normal text-[#5A5D73]">
              「位置情報をゆるしますか」と出たら、「ゆるす（許可）」を押してください。
            </span>
          </p>
        ) : arrived ? (
          <div className="mt-8 text-center">
            <p className="m-0 text-[40px] font-black leading-tight text-[#C8321E]">
              着きました
            </p>
            <p className="m-0 mt-2 text-[18px] font-bold">
              {target.name}のすぐ近くにいます。
            </p>
            <Link
              href={target.href}
              className="mt-6 inline-flex min-h-[64px] w-full items-center justify-center rounded-[14px] bg-[#C8321E] px-4 text-[21px] font-black text-white no-underline"
            >
              現場ミッションにすすむ
            </Link>
          </div>
        ) : (
          <>
            <div className="mt-5 flex justify-center" aria-hidden="true">
              <svg
                viewBox="-110 -110 220 220"
                className="h-[min(62vw,280px)] w-[min(62vw,280px)]"
              >
                <circle
                  r="104"
                  fill="#FFFFFF"
                  stroke="#15172B"
                  strokeWidth="4"
                />
                {heading === null && (
                  <text
                    y="-78"
                    textAnchor="middle"
                    fontSize="20"
                    fontWeight="900"
                    fill="#5A5D73"
                  >
                    北
                  </text>
                )}
                <g transform={`rotate(${arrow})`}>
                  <polygon
                    points="0,-88 46,10 16,2 16,70 -16,70 -16,2 -46,10"
                    fill="#C8321E"
                    stroke="#15172B"
                    strokeWidth="4"
                    strokeLinejoin="round"
                  />
                </g>
              </svg>
            </div>
            <p className="m-0 mt-3 text-center text-[22px] font-black">
              {dirWord(bearing)}の方向
            </p>
            <p className="m-0 text-center text-[52px] font-black leading-tight tabular-nums">
              <span className="mr-1 text-[22px]">あと</span>
              {distWord(dist)}
            </p>
            <p className="m-0 mt-1 text-center text-[14px] text-[#5A5D73]">
              {heading === null
                ? "いまは、画面の上が「北」です。"
                : "矢印は、スマホを向けた方向に合わせて動きます。"}
              （位置のずれ：およそ{Math.round(pos?.acc ?? 0)}メートル）
            </p>

            {far && (
              <div className="mt-4 rounded-[14px] border-[2px] border-[#B8892E] bg-white p-4">
                <p className="m-0 text-[18px] font-black">
                  歩くには遠い距離です
                </p>
                <p className="m-0 mt-1 text-[16px] leading-relaxed">
                  電車やバスで近くまで行き、降りてから、もう一度この矢印を見てください。
                </p>
                {target.access && (
                  <p className="m-0 mt-2 text-[16px] font-bold leading-relaxed">
                    {target.access}
                  </p>
                )}
              </div>
            )}

            <div className="mt-5 grid gap-3">
              {heading === null && (
                <button
                  type="button"
                  onClick={startCompass}
                  className="min-h-[60px] rounded-[14px] border-[2px] border-[#15172B] bg-white px-4 text-[18px] font-black"
                >
                  矢印を、体の向きに合わせる
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  const next = !voice;
                  setVoice(next);
                  if (next) {
                    lastSpoken.current = { at: Date.now(), bucket: -1 };
                    say(sentence);
                    trackEvent("kyoto_navi_voice", { spot: target.id });
                  } else window.speechSynthesis?.cancel();
                }}
                aria-pressed={voice}
                className={`min-h-[60px] rounded-[14px] border-[2px] border-[#15172B] px-4 text-[18px] font-black ${voice ? "bg-[#15172B] text-white" : "bg-white"}`}
              >
                {voice ? "声の案内：入（押すと止まります）" : "声で案内を聞く"}
              </button>
            </div>
          </>
        )}

        <ul className="m-0 mt-auto grid gap-1 pl-5 pt-8 text-[14px] leading-relaxed text-[#5A5D73]">
          <li>
            矢印は、まっすぐの方角です。道にそって、歩ける道をえらんで進んでください。
          </li>
          <li>歩きながら画面を見つづけず、立ち止まって確かめてください。</li>
          <li>
            いまいる場所は、この画面の中で使うだけです。サイトには送られず、保存もされません。
          </li>
        </ul>
      </div>
    </div>
  );
}
