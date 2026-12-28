import { Zen_Maru_Gothic } from "next/font/google";

// 丸ゴシック（見守りコースの「図でみる1枚レポート」の見出しと数字。2026-12-28）。
// components/landing/fonts.ts とは別のファイルにしてある（そこに足すと、まなぶの全部のページに、この書体の定義が入ってしまうため）。
export const maru = Zen_Maru_Gothic({ weight: ["700", "900"], subsets: ["latin"], display: "swap", preload: false });
