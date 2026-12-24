// 季節のページを共有したときの絵（2026-12-19 流入づくり 第2便 G6）。public/og/season-<名前>.png（1200×630）。
// 入口のページ（/learn/matome など）は、同じ絵を app/learn/<名前>/opengraph-image.png に置いてある。
// 子のページ（/learn/matome/<set> など）は openGraph を自分で書いているので、ここの images を足す。
export type SeasonOg = "matome" | "worksheet" | "yogo" | "jigaku" | "koko-guide" | "gakunen" | "test-maker" | "hyakunin" | "toki";
export const seasonOgImages = (name: SeasonOg, alt: string) => [{ url: `/og/season-${name}.png`, width: 1200, height: 630, alt }];
