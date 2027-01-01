"use client";

import { useRef, useState } from "react";
import { trackEvent } from "@/lib/analytics";
import { PV, pvSrc, type PvId } from "@/lib/pv/list";

/**
 * 使い方の動画のカード（2027-01-01）。
 * はじめは、小さな絵と題だけを出す（動画は、押すまで読みこまない）。押すと、その場で開いて再生が始まる。
 * 音が出るので、勝手には再生しない。字幕（ナレーションの文）は、プレーヤーの字幕ボタンで出せる。
 * place＝置いた場所の名前（どこで再生されたかを数える：pv_play・pv_end）。
 * 値段が出てくる動画（保護者の方むけ・先生むけ）は、そのページにだけ置く（lib/pv/list.ts）。
 * compact：たたんだ形を、ボタン1つにする（漢字・計算・模試の入口。すぐ下の「はじめる」を、下へ押しやらないため）。
 */
export function PvCard({ id, place, compact = false, className = "" }: { id: PvId; place: string; /** 小さな形（ボタン1つ）。すぐ下に、そのページの主なボタンがあるときに使う */ compact?: boolean; className?: string }) {
  const v = PV[id];
  const s = pvSrc(id);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);

  const play = () => {
    setOpen(true);
    trackEvent("pv_play", { pv: id, place });
    // 押した、その場で再生を始める（あとから始めると、音つきの再生を止めるブラウザがある）。止められたら、プレーヤーの再生ボタンで始められる
    ref.current?.play().catch(() => {});
  };
  const close = () => {
    ref.current?.pause();
    setOpen(false);
  };

  return (
    <figure className={`m-0 min-w-0 text-[#15172B] print:hidden ${compact && !open ? "" : "rounded-[14px] border-[1.5px] border-[#15172B] bg-white p-2.5"} ${className}`}>
      {!open && compact && (
        <button type="button" onClick={play} className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-3 py-1.5 text-left text-[13px] font-black leading-snug text-[#15172B]">
          <span aria-hidden="true" className="flex h-6 w-6 flex-none items-center justify-center rounded-full border-[1.5px] border-[#15172B] bg-[#FFE45C] pl-0.5 text-[10px] leading-none">▶</span>
          <span>
            動画で見る：{v.title}
            <span className="font-bold text-[#5A5D73]">（{v.sec}秒・音が出ます）</span>
          </span>
        </button>
      )}
      {!open && !compact && (
        <button type="button" onClick={play} className="flex w-full cursor-pointer items-center gap-3 border-0 bg-transparent p-0 text-left text-[#15172B]">
          <span className="relative block h-[96px] w-[54px] flex-none overflow-hidden rounded-[8px] border-[1.5px] border-[#15172B] bg-[#15172B]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={s.poster} alt="" loading="lazy" width={54} height={96} className="block h-full w-full object-cover" />
            <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-8 w-8 items-center justify-center rounded-full border-[1.5px] border-[#15172B] bg-[#FFE45C] pl-0.5 text-[13px] leading-none">▶</span>
            </span>
          </span>
          <span className="min-w-0">
            <span className="block text-[11.5px] font-black text-[#1533B8]">動画で見る（{v.sec}秒・音が出ます）</span>
            <span className="mt-0.5 block text-[15px] font-black leading-snug">{v.title}</span>
            <span className="mt-0.5 block text-[12px] leading-relaxed text-[#5A5D73]">{v.note}</span>
          </span>
        </button>
      )}
      <div hidden={!open}>
        <video
          ref={ref}
          controls
          playsInline
          preload="none"
          poster={open ? s.poster : undefined}
          width={360}
          height={640}
          onEnded={() => trackEvent("pv_end", { pv: id, place })}
          className="mx-auto block aspect-[9/16] h-auto w-full max-w-[300px] rounded-[12px] border-[1.5px] border-[#15172B] bg-[#15172B]"
        >
          <source src={s.mp4} type="video/mp4" />
          <track kind="captions" srcLang="ja" label="日本語" src={s.vtt} />
          お使いのブラウザでは、動画を再生できません。
        </video>
        <figcaption className="mx-auto mt-2 flex max-w-[300px] items-start justify-between gap-2 text-[11.5px] leading-relaxed text-[#5A5D73]">
          <span>
            {v.title}（{v.sec}秒）。画面の名前・答え・数字は見本です。声は合成音声です。
          </span>
          <button type="button" onClick={close} className="flex-none cursor-pointer rounded-full border border-[#15172B]/40 bg-white px-2.5 py-0.5 text-[11.5px] font-bold text-[#15172B]">
            とじる
          </button>
        </figcaption>
      </div>
    </figure>
  );
}
