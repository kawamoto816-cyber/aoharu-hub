import type { Metadata } from "next";
import { JISHU } from "./brand";
import { MIMAMORI } from "./mimamori";

// 「アオハル オンライン自習室」の、検索・共有に出る題と説明文（lib/toc/flags.ts の jishushitsu が true のときに使う）。
// 共有用の画像は public/og-jishushitsu.png（1200×630）。値段は lib/station/mimamori.ts から読む。
const TITLE = `${JISHU.name}｜家でできる、見守りつきの自習室（無料の${JISHU.free}・${JISHU.paid}）｜アオハルラーン`;
const DESC = `小学生から高校生まで。決めた時刻に、家の机から入るオンライン自習室。いつでも入れる「${JISHU.free}」は無料（無料登録）。入室と学習の記録が保護者の方にメールで届く「${JISHU.paid}」は月額${MIMAMORI.priceJpy}円（税込）。人は同席せず、教科は教えません。`;
const OG_ALT = `${JISHU.name}：${JISHU.line}`;

export const JISHU_META: Metadata = {
  title: TITLE,
  description: DESC,
  openGraph: {
    title: `${JISHU.name}｜${JISHU.line}`,
    description: DESC,
    url: "https://app.bluespring.co.jp/station",
    images: [{ url: "/og-jishushitsu.png", width: 1200, height: 630, alt: OG_ALT }],
  },
  twitter: { card: "summary_large_image", images: ["/og-jishushitsu.png"] },
};

/**
 * 確認用のページ（/station/v2/<path>。新しい名前に切りかえる前だけ）の題。検索に出さない。本番のページ（/station/<path>）を正しいURLとして知らせる。
 */
export const previewMeta = (name: string, path: string): Metadata => ({
  title: `${name}（確認用）｜${JISHU.name}`,
  robots: { index: false, follow: false },
  alternates: { canonical: `https://app.bluespring.co.jp/station/${path}` },
});
