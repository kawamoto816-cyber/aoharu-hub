import { MAX_OPEN } from "@/lib/billing/sale";
import { PLUS } from "@/lib/plus/config";
import { TOC_LIVE } from "@/lib/toc/flags";
import { SEASON_ENDS_LABEL, seasonPrice, yen } from "@/lib/aoharu-entitlements/config/season-price";
import { COURSES, COURSE_PRICE_JPY } from "@/lib/station/course-kinds";
import { JISHU } from "@/lib/station/brand";
import { MIMAMORI, mimamoriMoved } from "@/lib/station/mimamori";
import { PRO_JPY, SEASON_ENDS_AT, TICKET_JPY } from "./scenes";

// /start の料金（2026-12-29 じゅんさん「料金設定が古いまま。最新のものへ」）。
// 値段・期限は、もとの定義（scenes.ts と同じ場所）から読む。ここに数字を直に書くのは Max だけ（components/PricingTable.tsx と同じ）。
// 2026-12-31：Max は新しい受付を止めたので、行を出さない（lib/billing/sale.ts の MAX_OPEN）。
// 売る期間をすぎたものは、日付で自動に消える。見守りコースは、受付を始める前（MIMAMORI.open が false）は「受付は準備中」と書く。
export const MAX_JPY = 2980;

export interface PaidRow {
  name: string;
  price: string;
  body: string;
}
export interface StartPrice {
  /** 「お金がかかるのは、◯◯だけです。」の◯◯ */
  scope: string;
  rows: PaidRow[];
  /** 直前コースの、売っているものへのリンク（なければ空） */
  courses: { label: string; href: string }[];
  coursePrice: string;
  mimamoriPrice: string;
}

export function startPrice(now: number = Date.now()): StartPrice {
  const sp = seasonPrice(now);
  const season = now <= Date.parse(SEASON_ENDS_AT);
  const on = [COURSES.kyotsu, COURSES.daigaku, COURSES.koko, COURSES.shikoko].filter((c) => c.sale && now <= Date.parse(c.sale.endsAt));
  const mimamoriPrice = `月額${yen(MIMAMORI.priceJpy)}円${MIMAMORI.open ? "" : "（受付は準備中）"}`;
  const rows: PaidRow[] = [
    { name: "1通ずつ", price: `${yen(TICKET_JPY)}円`, body: "志望理由書・小論文の添削を1通。書き直したあと1回見直します。" },
    { name: "Pro", price: `月${yen(PRO_JPY)}円`, body: "志望理由書・小論文の添削と面接練習が、回数の制限なし。模試の時間配分の分析もつきます。いつでも解約できます。直前コースは入りません。" },
  ];
  // Max は、新しい受付を止めた（lib/billing/sale.ts）。売っているあいだだけ、行を出す
  if (MAX_OPEN) rows.push({ name: "Max", price: `月${yen(MAX_JPY)}円`, body: `Pro の中身に加えて、アオハルOSの全アプリ${on.length ? "と直前コース" : ""}が使えます。いつでも解約できます。` });
  if (season)
    rows.push({
      name: "受験シーズンパス",
      price: `${yen(sp.jpy)}円・1回払い`,
      body: `受験生向け。${SEASON_ENDS_LABEL}まで、アオハルOSの全部のアプリ${on.length ? "と直前コース" : ""}が使えます。月額ではなく、自動更新もありません${sp.early ? `（${sp.earlyLabel}までの早割。通常は${yen(sp.regularJpy)}円）` : ""}。`,
    });
  // アオハル プラスルームの公開のあと：直前コースは、プラスルームにまとめた（行を「プラスルーム」に入れかえる。2026-12-31 決定）
  const moved: boolean = TOC_LIVE.plusRoom;
  if (moved)
    rows.push({
      name: PLUS.full,
      price: `月${yen(PLUS.price.monthly)}円（家族 月${yen(PLUS.price.family)}円／1年パス ${yen(PLUS.price.year)}円）`,
      body: `小学生〜高校生。保護者の方のお申し込みです。学習の記録を残し、めあてを決めて続けるための、お子さんの部屋です${on.length ? "。直前コースの2週目からの伴走も、ふくまれます" : ""}。保護者の方には、週のまとめがメールで届き、決めた時刻に自習室へ入ったかを知らせる「見守りの設定」も使えます（人は同席しません）。はじめの${PLUS.trialDays}日は、お試しです（カードの登録は要りません）。`,
    });
  if (on.length && !moved) {
    // 期限：同じ日のコースはまとめる（例「共通テストは1月31日まで、ほかは3月31日まで」）
    const kyotsu = on.find((c) => c.kind === "kyotsu");
    const rest = on.filter((c) => c.kind !== "kyotsu");
    const until = [kyotsu ? `共通テストは${kyotsu.sale!.endsLabel}まで` : "", rest.length ? `${kyotsu ? "ほかは" : ""}${rest[0].sale!.endsLabel}まで` : ""].filter(Boolean).join("、");
    rows.push({
      name: "直前コース",
      price: `各${yen(COURSE_PRICE_JPY)}円・1回払い`,
      body: `${on.map((c) => c.short).join("、")}の${on.length}コース。診断・作戦表・最初の1週間は無料で、2週目からの計画の作り直しと進み具合の管理が有料です。使えるのは、${until}。自動更新はありません。高校入試のコースのお申し込みは、保護者の方からです。`,
    });
  }
  // 見守りコースも、プラスルームの「見守りの設定」にまとめた（行は出さない。プラスルームの行に書いてある）
  const watchMoved = mimamoriMoved();
  if (!watchMoved)
    rows.push({
      name: `${JISHU.name}「${JISHU.paid}」`,
      price: mimamoriPrice,
      body: `小学生〜高校生。保護者の方のお申し込みです。決めた時刻に自習室へ入ったかと、学習の記録が、保護者の方にメールで届きます（人は同席しません）。自習室の「${JISHU.free}」は無料です。`,
    });
  return {
    scope: watchMoved
      ? `受験の書類と面接と、学習の記録を残して続ける「${PLUS.full}」（保護者の方に記録が届く「見守りの設定」も、ふくまれます）だけです。`
      : `受験の書類と面接${moved ? `、学習の記録を残して続ける「${PLUS.full}」` : on.length ? "、直前コースの2週目からの伴走" : ""}、それに保護者の方に記録が届く「${JISHU.paid}」${MIMAMORI.open ? "" : "（受付は準備中）"}だけです。`,
    rows,
    courses: on.map((c) => ({ label: c.short, href: c.href })),
    coursePrice: moved ? `${PLUS.full}にふくまれます` : `各${yen(COURSE_PRICE_JPY)}円`,
    mimamoriPrice: watchMoved ? `${PLUS.full}にふくまれます` : mimamoriPrice,
  };
}
