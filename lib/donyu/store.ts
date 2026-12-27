import { getSetting, setSetting } from "@/lib/social/store";
import type { DonyuInquiry } from "./inquiry";

// 導入のご相談（/donyu のフォーム）の保存先。app_settings の "donyu_inquiries" に、新しい順で300件まで。
// 新しいテーブルは作らない。読むのは、受けつけの API と、社内の /admin/team-pass だけ。

const KEY = "donyu_inquiries";
const KEEP = 300;

/** 新しい順。読めないときは投げる（読めないまま書くと、前の分を消してしまうため） */
export async function listInquiries(): Promise<DonyuInquiry[]> {
  const v = await getSetting(KEY);
  if (!v) return [];
  const a = JSON.parse(v) as unknown;
  return Array.isArray(a) ? (a as DonyuInquiry[]) : [];
}

export async function saveInquiries(list: DonyuInquiry[]): Promise<void> {
  await setSetting(KEY, JSON.stringify(list.slice(0, KEEP)));
}
