import type { MetadataRoute } from "next";
import { GAKUNENMATSU_PUBLIC, KOKO_PUBLIC, SEASON_PUBLIC } from "@/lib/season/flags";

export default function robots(): MetadataRoute.Robots {
  return {
    // 集計API (/internal/metrics) はトークン認証付きなので robots では触れない (Disallow すると定期タスクが読めなくなる)。
    // /learn/lecture/<単元id>/v2 は、新しい単元ページを本番で確かめるための入口（2026-12-16）。検索には出さない。
    // /report/<data> は、成果カード（家の人に見せる学習の記録）。リンクを知っている人だけが開くページなので、検索には出さない。
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/", "/admin", "/learn/lecture/*/v2", "/learn/lecture/*/sensei", "/report/", "/learn/teiki", ...(GAKUNENMATSU_PUBLIC ? [] : ["/learn/gakunenmatsu"]), "/learn/fuyu/calendar", "/learn/haru", "/learn/kentei/*/*/plan", "/learn/himekuri/q/", ...(KOKO_PUBLIC ? [] : ["/learn/koko-guide/"]), "/learn/hajime", "/learn/manabikata", "/learn/v2", "/learn/map", ...(SEASON_PUBLIC ? [] : ["/learn/eiken-writing"]), "/learn/brand", "/learn/sengen/c/"] }],
    sitemap: "https://app.bluespring.co.jp/sitemap.xml",
  };
}
