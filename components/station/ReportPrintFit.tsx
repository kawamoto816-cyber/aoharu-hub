"use client";

import { useEffect } from "react";

// 図でみる1枚レポート（components/station/MimamoriReport.tsx と、教室版の components/juku/MonthReport.tsx）を、印刷のときに A4 たて1枚へ収める。
// 中身の量（単元の数・地図の ます の数）で高さが変わるので、画面が開いたら、見えない写しで高さを測って、縮める割合を決める。
// 画面の見た目は変えない（印刷のときの zoom だけ）。測れなかったときは、MimamoriReport が入れた はじめの値（小さめ）のまま。
// 測り直すとき：書体やスタイルが届いて紙の大きさが変わったとき（ResizeObserver）・印刷の直前（beforeprint）。

/** A4 たて（210×297mm）から、余白 7mm ずつを引いた大きさ（CSS の px）。高さは、ブラウザごとの差を見こんで小さめに */
const PAGE_W = 740;
const PAGE_H = 1020;
// 0.66 までで入る紙は、前と同じ割合になる。0.62・0.58 は、それでも入らない紙（教室版の月ごとのレポートで、地図が大きく、課題も多いとき）のため
const STEPS = [0.94, 0.9, 0.86, 0.82, 0.78, 0.74, 0.7, 0.66, 0.62, 0.58];

/**
 * その紙（1枚ぶんの要素）が、A4 たて1枚に入る、いちばん大きい縮める割合を測る。測れなかったときは null。
 * 見えない写しを作って、幅を変えながら高さを見る（もとの要素には、さわらない）。
 */
export function measureZoom(el: HTMLElement): number | null {
  if (!el.parentElement) return null;
  // 印刷の形になっているあいだは測らない（印刷の決まりで、写しが消えていて、高さが 0 になるため）
  if (window.matchMedia?.("print").matches) return null;
  const copy = el.cloneNode(true) as HTMLElement;
  copy.removeAttribute("id");
  copy.setAttribute("aria-hidden", "true");
  Object.assign(copy.style, { position: "absolute", left: "-99999px", top: "0", visibility: "hidden", maxWidth: "none", margin: "0" });
  el.parentElement.appendChild(copy);
  let zoom = STEPS[STEPS.length - 1];
  let seen = true;
  for (const z of STEPS) {
    copy.style.width = `${PAGE_W / z}px`;
    const h = copy.offsetHeight;
    if (h < 100) {
      // 測れていない（写しが見えない形になっている）。前の値のままにする
      seen = false;
      break;
    }
    if (h * z <= PAGE_H) {
      zoom = z;
      break;
    }
  }
  copy.remove();
  return seen ? zoom : null;
}

export function ReportPrintFit() {
  useEffect(() => {
    let alive = true;
    const fit = () => {
      const el = document.getElementById("mm-report");
      if (!alive || !el) return;
      const zoom = measureZoom(el);
      if (zoom === null) return;
      let st = document.getElementById("mm-fit");
      if (!st) {
        st = document.createElement("style");
        st.id = "mm-fit";
        document.head.appendChild(st);
      }
      const css = `@media print { #mm-report { zoom: ${zoom} !important; } }`;
      if (st.textContent !== css) st.textContent = css;
    };
    fit();
    // 書体が届くと行の高さが変わるので、もう一度測る
    document.fonts?.ready.then(fit).catch(() => {});
    document.fonts?.addEventListener?.("loadingdone", fit);
    window.addEventListener("load", fit);
    window.addEventListener("beforeprint", fit);
    const el = document.getElementById("mm-report");
    const ro = typeof ResizeObserver === "undefined" || !el ? null : new ResizeObserver(() => fit());
    if (ro && el) ro.observe(el);
    return () => {
      alive = false;
      document.fonts?.removeEventListener?.("loadingdone", fit);
      window.removeEventListener("load", fit);
      window.removeEventListener("beforeprint", fit);
      ro?.disconnect();
    };
  }, []);
  return null;
}
