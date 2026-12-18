"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";

// 季節のページ（まとめ・一問一答・プリント・あと何日・県別ガイド）を開いた数を GA4 に送る（2026-12-19 流入づくり F10）。
// 送るのは、できごとの名前とページの id だけ（個人の情報は送らない）。
export function SeasonLand({ event, id }: { event: string; id?: string }) {
  useEffect(() => {
    trackEvent(event, id ? { id } : undefined);
  }, [event, id]);
  return null;
}
