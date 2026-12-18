"use client";

import { ClassroomShare } from "@/components/season/ClassroomShare";
import { useState } from "react";
import { Rich } from "@/components/lecture/Rich";
import { trackEvent } from "@/lib/analytics";

// 先生向けパネル（2026-12-17 戦略キュー S51、じゅんさんの OK）。/learn/lecture/<単元id>/sensei。
// 先生の登録はいらない（ログインなし）。生徒の名前や答えはどこにも送らず、保存もしない。
// 3つの使い方：
//   印刷する … 確認の問いだけを1枚に（答えは2枚目。紙に名前を書く欄はあるが、画面では何も集めない）
//   見せる   … 教室のモニターに1問ずつ大きく出す。「答えを見せる」で答えとわけ
//   配る     … いまの単元ページのリンクをコピー（生徒は登録なしで開ける）

type Check = { q: string; a: string; why: string };

export function SenseiPanel({ unit, name, group, checks, url }: { unit: string; name: string; group: string; checks: Check[]; url: string }) {
  const [mode, setMode] = useState<"print" | "show" | "link">("print");
  const [i, setI] = useState(0);
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState<"" | "ok" | "ng">("");

  const pick = (m: typeof mode) => {
    setMode(m);
    trackEvent("sensei_panel_mode", { unit, mode: m });
  };
  const go = (d: number) => {
    setI((x) => Math.min(Math.max(x + d, 0), checks.length - 1));
    setOpen(false);
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied("ok");
      trackEvent("sensei_link_copy", { unit });
    } catch {
      setCopied("ng");
    }
  };

  const tab = (m: typeof mode, label: string) => (
    <button
      type="button"
      onClick={() => pick(m)}
      aria-pressed={mode === m}
      className={`min-h-[44px] flex-1 rounded-[12px] border-[1.5px] border-[#15172B] px-3 text-[14px] font-black ${mode === m ? "bg-[#15172B] text-white" : "bg-white text-[#15172B]"}`}
    >
      {label}
    </button>
  );

  return (
    <div>
      <div className="flex gap-2 print:hidden" role="group" aria-label="使い方">
        {tab("print", "印刷する")}
        {tab("show", "見せる")}
        {tab("link", "配る")}
      </div>

      {mode === "print" && (
        <section aria-label="印刷する" className="mt-5">
          <div className="print:hidden">
            <p className="m-0 text-[13px] leading-relaxed text-[#3A3D55]">確認の問い {checks.length} 問を1枚に。答えとわけは2枚目に出ます。</p>
            <button type="button" onClick={() => { trackEvent("sensei_print", { unit }); window.print(); }} className="mt-3 min-h-[44px] rounded-[12px] border-[1.5px] border-[#15172B] bg-[#FFE45C] px-4 text-[14px] font-black text-[#15172B]">
              印刷する・PDFで保存する
            </button>
          </div>
          <div className="mt-5 rounded-[14px] border-[1.5px] border-[#15172B] bg-white p-5 print:mt-0 print:rounded-none print:border-0 print:p-0">
            <p className="m-0 text-[11px] font-bold text-[#3A3D55]">{group}</p>
            <h2 className="m-0 mt-1 text-[18px] font-black">{name}　確認の問い</h2>
            <p className="m-0 mt-3 text-[13px]">　　月　　日　　名前（　　　　　　　　　　　　）</p>
            <ol className="m-0 mt-4 grid list-none gap-6 p-0">
              {checks.map((c, k) => (
                <li key={c.q} className="break-inside-avoid">
                  <p className="m-0 text-[15px] font-bold leading-relaxed">
                    <span className="mr-1.5 font-black">Q{k + 1}.</span>
                    <Rich text={c.q} />
                  </p>
                  <div aria-hidden="true" className="mt-2 h-[64px] rounded-[8px] print:h-[120px] border border-dashed border-[#9A9DB0]" />
                </li>
              ))}
            </ol>
          </div>
          <div className="mt-5 rounded-[14px] border-[1.5px] border-[#15172B] bg-[#FFFBE6] p-5 print:mt-0 print:break-before-page print:rounded-none print:border-0 print:bg-white print:p-0">
            <h2 className="m-0 text-[16px] font-black">{name}　答えとわけ</h2>
            <ol className="m-0 mt-3 grid list-none gap-3 p-0">
              {checks.map((c, k) => (
                <li key={c.q} className="break-inside-avoid">
                  <p className="m-0 text-[14px] font-black">
                    Q{k + 1}. <Rich text={c.a} />
                  </p>
                  <p className="m-0 mt-1 text-[13px] leading-relaxed text-[#3A3D55]"><Rich text={c.why} /></p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {mode === "show" && checks.length > 0 && (
        <section aria-label="見せる" className="mt-5 rounded-[18px] border-[1.5px] border-[#15172B] bg-white p-5">
          <p className="m-0 text-[13px] font-black text-[#1533B8]">
            Q{i + 1} ／ {checks.length}
          </p>
          <p className="m-0 mt-3 text-[clamp(22px,4.2vw,40px)] font-black leading-snug">
            <Rich text={checks[i].q} />
          </p>
          {open ? (
            <div className="mt-5 rounded-[12px] bg-[#FFFBE6] p-4">
              <p className="m-0 text-[clamp(20px,3.6vw,34px)] font-black">
                <Rich text={checks[i].a} />
              </p>
              <p className="m-0 mt-2 text-[clamp(15px,2.2vw,22px)] leading-relaxed text-[#3A3D55]"><Rich text={checks[i].why} /></p>
            </div>
          ) : (
            <button type="button" onClick={() => setOpen(true)} className="mt-5 min-h-[48px] rounded-full border-[1.5px] border-[#15172B] bg-[#FFE45C] px-5 text-[15px] font-black">
              答えを見せる
            </button>
          )}
          <div className="mt-5 flex gap-2">
            <button type="button" onClick={() => go(-1)} disabled={i === 0} className="min-h-[44px] flex-1 rounded-[12px] border-[1.5px] border-[#15172B] bg-white text-[14px] font-black disabled:opacity-40">
              ← 前の問い
            </button>
            <button type="button" onClick={() => go(1)} disabled={i === checks.length - 1} className="min-h-[44px] flex-1 rounded-[12px] border-[1.5px] border-[#15172B] bg-white text-[14px] font-black disabled:opacity-40">
              次の問い →
            </button>
          </div>
        </section>
      )}

      {mode === "link" && (
        <section aria-label="配る" className="mt-5 rounded-[18px] border-[1.5px] border-[#15172B] bg-white p-5">
          <p className="m-0 text-[13px] leading-relaxed text-[#3A3D55]">
            この単元のページのリンクです。生徒は登録なし・無料で開けます。学級の連絡や、課題の配信にはってください。
          </p>
          <p className="m-0 mt-3 select-all break-all rounded-[10px] bg-[#F4F5FA] px-3 py-2 font-mono text-[13px]">{url}</p>
          <button type="button" onClick={copy} className="mt-3 min-h-[44px] rounded-[12px] border-[1.5px] border-[#15172B] bg-[#FFE45C] px-4 text-[14px] font-black">
            リンクをコピー
          </button>
          <p className="m-0 mt-2">
            <ClassroomShare path={`/learn/lecture/${unit}`} place="sensei" />
          </p>
          {copied === "ok" && <p className="m-0 mt-2 text-[13px] font-bold text-[#1533B8]">コピーしました。</p>}
          {copied === "ng" && <p className="m-0 mt-2 text-[13px] font-bold text-[#D9341F]">コピーできませんでした。上のリンクを長押しか選んでコピーしてください。</p>}
        </section>
      )}
    </div>
  );
}
