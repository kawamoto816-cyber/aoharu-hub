import { PLUS } from "@/lib/plus/config";
import { JISHU } from "./brand";
import { MIMAMORI, mimamoriMoved } from "./mimamori";

// 保護者の方に入室と学習の記録が届く、有料のしくみの「名前・値段・行き先」（2026-12-31）。
//   アオハル プラスルームの公開の前：アオハル自習室の「見守りコース」（月額980円。/station/mimamori）
//   公開のあと（TOC_LIVE.plusRoom）：アオハル プラスルームの「見守りの設定」（プラスルームの料金にふくまれる。/plus/hogosha）
// 案内の文は、ここから名前と値段を読む（ページごとに書き分けない）。中身のちがいは lib/plus/watch.ts の頭に書いてある：
//   公開のあとは、週の報告が「週のまとめ」になり、図でみる1枚レポートは付かない。メールに、正解の数・点数は入らない。
//   使えるのは、保護者の方の送り先（お申し込みのときのアドレスか、保護者の方のページで登録したアドレス）があって、お子さんがプラスルームを使えているとき。

const yen = (n: number) => n.toLocaleString("ja-JP");

export interface PaidWatch {
  /** プラスルームにまとめたあとか */
  moved: boolean;
  /** 短い名前（「見守りコース」／「見守りの設定」） */
  name: string;
  /** 文の中に入れる形（「見守りコース」／アオハル プラスルームの「見守りの設定」） */
  label: string;
  /** 値段の一言（月額980円（税込）／月500円（税込）） */
  price: string;
  /** かっこの中に入れるときの値段（月額980円・税込／月500円・税込） */
  priceIn: string;
  /** ご案内のページ（保護者の方のページ） */
  href: string;
  /** リンクの言葉（見守りコースのご案内／アオハル プラスルームのご案内） */
  guide: string;
  /** 届くメール（未着のお知らせ・当日の報告・週の報告／…・週のまとめ） */
  mails: string;
  /** 計測に残す行き先の名前 */
  to: "mimamori" | "plus";
  /** お申し込みの受付の前（見守りコースの「準備中」。まとめたあとは、いつも false） */
  closed: boolean;
}

export function paidWatch(): PaidWatch {
  const moved = mimamoriMoved();
  return moved
    ? {
        moved,
        name: "見守りの設定",
        label: `${PLUS.full}の「見守りの設定」`,
        price: `月${yen(PLUS.price.monthly)}円（税込）`,
        priceIn: `月${yen(PLUS.price.monthly)}円・税込`,
        href: PLUS.parentPath,
        guide: `${PLUS.full}のご案内`,
        mails: "未着のお知らせ・当日の報告・週のまとめ",
        to: "plus",
        closed: false,
      }
    : {
        moved,
        name: JISHU.paid,
        label: `「${JISHU.paid}」`,
        price: `月額${yen(MIMAMORI.priceJpy)}円（税込）`,
        priceIn: `月額${yen(MIMAMORI.priceJpy)}円・税込`,
        href: JISHU.mimamori,
        guide: `${JISHU.paid}のご案内`,
        mails: "未着のお知らせ・当日の報告・週の報告",
        to: "mimamori",
        closed: !MIMAMORI.open,
      };
}

/** プラスルームの3つの値段の一言（保護者むけの文に使う）：「月500円（税込）。家族プラン 月800円・1年パス 5,000円」 */
export const plusPriceLine = () => `月${yen(PLUS.price.monthly)}円（税込）。家族プラン 月${yen(PLUS.price.family)}円・1年パス ${yen(PLUS.price.year)}円`;
/** かっこの中に入れるときの形：「月500円・税込。家族プラン 月800円・1年パス 5,000円」 */
export const plusPriceIn = () => `月${yen(PLUS.price.monthly)}円・税込。家族プラン 月${yen(PLUS.price.family)}円・1年パス ${yen(PLUS.price.year)}円`;
