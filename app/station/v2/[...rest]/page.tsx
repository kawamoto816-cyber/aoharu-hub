import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { previewMeta } from "@/lib/station/brand-meta";
import { markJishuPreview } from "@/lib/station/preview";

// /station/v2/<ページ>：「アオハル オンライン自習室」の、入口から先のページの確認用（2026-12-28）。
// じゅんさんの指摘：新しい入口（/station/v2）からパスポート・職員室・直前コース・使い方を開くと、前の「駅」のページが出ていた。
// 本番のページ（/station/<ページ>）は、スイッチ（lib/toc/flags.ts の jishushitsu）を入れるまで変えないので、同じページを「新しい名前」で描く道をここに作った。
//   ・中身は、本番のページの部品をそのまま読む（別の作りは持たない）。描く前に markJishuPreview() で印をつけると、下の部品が新しい名前で出る（lib/station/preview.ts）。
//   ・検索に出さない（noindex・サイトマップなし）。行き先どうしは、確認用の道でつながる（lib/station/brand.ts の jishuHref）。
//   ・ログインや「?」のあとを読むページ（パスポート・学校に出す記録・教壇・授業）は、となりのフォルダに別のファイルで置いてある。
// スイッチを入れたあとは、ここは本番と同じ中身になる。そのあと、app/station/v2 ごと消してよい。

type Mod = { default: () => ReactNode | Promise<ReactNode> };
const PAGES: Record<string, { name: string; load: () => Promise<Mod> }> = {
  room: { name: "自由席", load: () => import("../../room/page") },
  staff: { name: "職員室", load: () => import("../../staff/page") },
  guide: { name: "使い方", load: () => import("../../guide/page") },
  course: { name: "大学入試 直前コース", load: () => import("../../course/page") },
  "course/kyotsu": { name: "共通テスト 直前コース", load: () => import("../../course/kyotsu/page") },
  "course/koko": { name: "公立高校入試 直前コース", load: () => import("../../course/koko/page") },
  "course/shikoko": { name: "私立高校入試 直前コース", load: () => import("../../course/shikoko/page") },
  lab: { name: "実験室", load: () => import("../../lab/page") },
  board: { name: "掲示板", load: () => import("../../board/page") },
  circle: { name: "ラーニングサークル", load: () => import("../../circle/page") },
  ranking: { name: "格付け", load: () => import("../../ranking/page") },
  shelf: { name: "自分の棚", load: () => import("../../shelf/page") },
};

// 直前コースの「あと○日」をサーバーでも描くので、本番と同じく1時間ごとに作り直す
export const revalidate = 3600;
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(PAGES).map((k) => ({ rest: k.split("/") }));
}

type Props = { params: Promise<{ rest: string[] }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const key = (await params).rest.join("/");
  return previewMeta(PAGES[key]?.name ?? "確認用", key);
}

export default async function Page({ params }: Props) {
  const page = PAGES[(await params).rest.join("/")];
  if (!page) notFound();
  markJishuPreview();
  const Body = (await page.load()).default;
  return <Body />;
}
