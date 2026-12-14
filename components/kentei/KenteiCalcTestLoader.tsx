"use client";

import dynamic from "next/dynamic";
import type { CalcRange } from "./KenteiCalcTest";

// 問題は乱数で作るので、ブラウザだけで描く（サーバーとブラウザで問題がずれないように）。
const KenteiCalcTest = dynamic(() => import("./KenteiCalcTest").then((m) => m.KenteiCalcTest), {
  ssr: false,
  loading: () => <p className="m-0 mt-4 text-center text-sm text-[#3A3D55]">問題を作っています…</p>,
});

export function KenteiCalcTestLoader(props: { range: CalcRange; levelHref: string }) {
  return <KenteiCalcTest {...props} />;
}
