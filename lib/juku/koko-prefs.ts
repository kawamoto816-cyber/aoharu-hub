// 公立高校対策コース：都道府県の一覧（2027-01-02）。県の型の模試がある47都道府県（lib/exam/koko）に、県別ガイドがあるかを足したもの。
// 模試の型と県別ガイドの全部を読みこむので、サーバーのページ（名簿・生徒のページ）だけで使う。ブラウザには、この短い一覧だけを渡す。

import { KOKO_PREFS } from "@/lib/exam/koko";
import { findKokoGuide } from "@/lib/koko/guide";

export interface KokoPrefItem {
  slug: string;
  name: string;
  /** 県別ガイド（/learn/koko-guide/<slug>）があるか */
  guide: boolean;
}

export const kokoPrefList = (): KokoPrefItem[] => KOKO_PREFS.map((p) => ({ slug: p.slug, name: p.pref, guide: !!findKokoGuide(p.slug) }));
