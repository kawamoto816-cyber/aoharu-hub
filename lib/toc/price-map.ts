import { SEASON_ENDS_LABEL, seasonPrice, yen } from "@/lib/aoharu-entitlements/config/season-price";
import { PLUS, PLUS_AI } from "@/lib/plus/config";
import { wipeDayLabel } from "@/lib/plus/notice";
import { COURSES } from "@/lib/station/course-kinds";
import { PRO_JPY, SEASON_ENDS_AT, TICKET_JPY } from "./scenes";

// 「料金のしくみ」の図と「1枚でわかる使い方」に出す値（/start・/parents。2026-12-31 じゅんさんの依頼：
//   料金体系を新しくして、図でわかるように。チュートリアルを1枚で）。
// アオハル プラスルームの公開のあと（lib/toc/flags.ts の TOC_LIVE.plusRoom）にだけ、画面に出す。
// 値段・日数・期限は、もとの定義から読む（ここに数字を書かない）。画面（クライアント）にも渡せるように、ただの値にする。
//
// 料金は、3つ：
//   0円         … 教科の勉強と模試（登録なしで始められる。模試の2回目からと自習室は、無料登録）
//   月500円     … アオハル プラスルーム（学習の記録を残して続ける。小学生〜高校生。お申し込みは保護者の方。はじめの30日は0円）
//   1通300円から … 受験の書類と面接（主に高校生。無料登録で、添削 月2本・面接練習 月1回までは0円）
// 見守りコース（月額980円）・直前コース（各4,980円）は、プラスルームにまとめた。Max は、新しい受付を止めた（lib/billing/sale.ts）。

export interface PriceMapData {
  /** 図解の授業がある単元の数 */
  units: number;
  plus: {
    /** 「アオハル プラスルーム」 */
    name: string;
    monthly: string;
    family: string;
    /** 家族プランで使えるお子さんの数 */
    kids: number;
    year: string;
    trialDays: number;
    /** 保護者の方のページ */
    href: string;
    /** 申し込みなしの人の記録が「その日かぎり」になる日（「1月23日」） */
    wipeDay: string;
    /** その日を、すぎたか */
    wiped: boolean;
    /** 記録が消える時刻（朝4時） */
    wipeHour: number;
    /** 入試直前の伴走（直前コースの2週目から）が、いま、ふくまれるか（コースを出している期間だけ） */
    course: boolean;
    /** 教科のAIの回数（1日・申し込みなし／プラスルーム／月の上限） */
    ai: { guest: number; plus: number; cap: number };
  };
  docs: {
    ticket: string;
    pro: string;
    /** 受験シーズンパス（売っている期間だけ） */
    season: { price: string; until: string } | null;
  };
}

export function priceMap(units: number, now: number = Date.now()): PriceMapData {
  const sp = seasonPrice(now);
  const course = [COURSES.kyotsu, COURSES.daigaku, COURSES.koko, COURSES.shikoko].some((c) => c.sale && now <= Date.parse(c.sale.endsAt));
  return {
    units,
    plus: {
      name: PLUS.full,
      monthly: yen(PLUS.price.monthly),
      family: yen(PLUS.price.family),
      kids: PLUS.familyKids,
      year: yen(PLUS.price.year),
      trialDays: PLUS.trialDays,
      href: PLUS.parentPath,
      wipeDay: wipeDayLabel(),
      wiped: now >= Date.parse(`${PLUS.wipeFrom}T00:00:00+09:00`),
      wipeHour: PLUS.dayStartsAtHour,
      course,
      ai: { guest: PLUS_AI.guest.daily, plus: PLUS_AI.plus.daily, cap: PLUS_AI.plus.monthlyCap },
    },
    docs: {
      ticket: yen(TICKET_JPY),
      pro: yen(PRO_JPY),
      season: now <= Date.parse(SEASON_ENDS_AT) ? { price: yen(sp.jpy), until: SEASON_ENDS_LABEL } : null,
    },
  };
}
