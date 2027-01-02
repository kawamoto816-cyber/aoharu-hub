import type { Metadata } from "next";
import Link from "next/link";
import { SEATS } from "@/lib/team-pass/pricing";
import { MIMAMORI } from "@/lib/station/mimamori";
import { MIMAMORI_TOKUSHOHO } from "@/lib/station/mimamori-legal";
import { PLUS_TOKUSHOHO } from "@/lib/plus/legal";
import { TOC_LIVE } from "@/lib/toc/flags";

// アオハル自習室「見守りコース」の行は、受付を始めたとき（MIMAMORI.open が true）だけ出る。文は lib/station/mimamori-legal.ts。
// アオハル プラスルームの行は、公開のあと（TOC_LIVE.plusRoom が true）だけ出る。文は lib/plus/legal.ts。
//   公開のあとは、直前コースの行を「新しい販売は終了」に、見守りコースの行を「新しいお申し込みの受付は終了」に入れかえる（買った人・契約中の人の条件は残す）。
const PLUS_ON: boolean = TOC_LIVE.plusRoom;

export const metadata: Metadata = {
  title: "特定商取引法に基づく表記 | アオハルOS",
  description:
    "アオハルOS(テンサクン・メンサツ等)を提供する株式会社ブルースプリングの特定商取引法に基づく表記です。",
};

type Row = {
  label: string;
  value: React.ReactNode;
};

const rows: Row[] = [
  { label: "サービス名", value: "アオハルOS(テンサクン・メンサツ 等)" },
  { label: "販売事業者", value: "株式会社ブルースプリング(BLUE SPRING Co., Ltd.)" },
  { label: "代表者", value: "代表取締役社長 川本 潤" },
  {
    label: "所在地",
    value: (
      <>
        〒700-0826
        <br />
        岡山県岡山市北区磨屋町7-2
      </>
    ),
  },
  {
    label: "電話番号",
    value:
      "ご請求をいただいた場合には、遅滞なく開示いたします。下記メールアドレスまでご連絡ください。",
  },
  {
    label: "メールアドレス",
    value: (
      <a
        href="mailto:pr@bluespring.co.jp"
        className="text-indigo-600 underline underline-offset-2 hover:text-indigo-500"
      >
        pr@bluespring.co.jp
      </a>
    ),
  },
  {
    label: "販売価格",
    value: (
      <>
        Proプラン: 月額980円(税込)
        <br />
        受験シーズンパス: 9,800円(税込・1回払い。2026年12月15日までのお申し込みは早割価格7,800円。2027年3月31日まで全機能をご利用いただけます。自動更新はありません)
        <br />
        教室版(塾・教室向けプラン): 生徒1人につき、教科の席 月額{SEATS.kyoka.price}円／総合型選抜の席 月額{SEATS.sogo.price}円／両方の席 月額{SEATS.both.price}円／コースの席 月額{SEATS.course.price.toLocaleString("ja-JP")}円(いずれも税込。席の数は合わせて1人から。先生1人は無料。教科の席は、先生用のページに教科の学習の記録が出て、教科のAIの回数がふえます。総合型選抜の席は、先生用のページに添削・面接練習の記録が出て、添削・面接練習などのAIを回数の制限なくご利用いただけます。両方の席は、その両方です。コースの席は、両方の席の内容に加えて、総合型選抜・推薦対策コースの、回ごとの先生カード・コースの名簿・出願日からの逆算・先生のチェックをご利用いただけます。教科の教材そのものは、席に関係なく無料でご利用いただけます)
        <br />
        {PLUS_ON ? (
          <>
            {PLUS_TOKUSHOHO.price}
            <br />
            {PLUS_TOKUSHOHO.course}
          </>
        ) : (
          <>
            直前コース(共通テスト 直前コース／大学入試 直前コース(国公立2次・私大)／公立高校入試 直前コース／私立高校入試 直前コース): 各4,980円(税込・1回払い。診断・作戦表・最初の1週間の計画は無料で、2週目からの計画の作り直し・進み具合の管理などの機能が対象です。共通テスト 直前コースは2027年1月31日まで、そのほかの3コースは2027年3月31日までご利用いただけます。大学入試 直前コースは、1回のお申し込みで、大学別模試のある全ての大学でご利用いただけます。自動更新はありません。受験シーズンパスをご利用の方は追加料金なしでご利用いただけます)
          </>
        )}
        {MIMAMORI.open && (
          <>
            <br />
            {PLUS_ON ? PLUS_TOKUSHOHO.mimamori : MIMAMORI_TOKUSHOHO.price}
          </>
        )}
        <br />
        <span className="text-slate-500">
          ※表示価格は全て消費税込みの金額です。
        </span>
      </>
    ),
  },
  {
    label: "商品代金以外の必要料金",
    value:
      "インターネット接続料金・通信料等はお客様のご負担となります。",
  },
  {
    label: "お支払い方法",
    value: "クレジットカード決済・PayPay・Apple Pay・Google Pay(Stripe, Inc.の決済システムを利用しています。表示される支払い方法は端末やプランにより異なります)",
  },
  {
    label: "お支払い時期",
    value:
      "Proプランは、お申込み(ご契約)時に決済され、以降は契約更新日ごとに自動的に課金されます(月額課金・サブスクリプション)。教室版(塾・教室向けプラン)は、開始日と、その後の毎月同じ日(その日がない月は月末日)にお支払いいただきます。席の数を変えたときは、次のお支払い日から新しい料金になります。1か月ごとに自動で更新されます。受験シーズンパス・直前コースは、お申込み時に1回だけ決済され、自動的な課金はありません。" +
      (MIMAMORI.open ? MIMAMORI_TOKUSHOHO.payment : "") +
      (PLUS_ON ? PLUS_TOKUSHOHO.payment : ""),
  },
  {
    label: "サービス提供時期",
    value: "決済完了後、直ちにご利用いただけます。",
  },
  {
    label: "返品・キャンセルについて",
    value: (
      <>
        本サービスはデジタルサービスの性質上、提供開始後の返品・返金はお受けできません。
        <br />
        ご契約の解約はサービス内の「プラン管理」よりいつでも行うことができます。解約手続き完了後も、現在の請求期間の終了まではサービスをご利用いただけ、その後自動更新が停止します。既にお支払いいただいた期間分の日割り返金は行っておりません。
        <br />
        教室版(塾・教室向けプラン)は、次のお支払い日の前日までに、お申し込み時にお送りする契約のページから手続きしていただくか、pr@bluespring.co.jp へご連絡いただければ、いつでも解約できます。お支払いずみの1か月の終わりまでご利用いただけ、日割り返金は行っておりません。
        {MIMAMORI.open && (
          <>
            <br />
            {MIMAMORI_TOKUSHOHO.cancel}
          </>
        )}
        {PLUS_ON && (
          <>
            <br />
            {PLUS_TOKUSHOHO.cancel}
          </>
        )}
        <br />
        受験シーズンパスは買い切りのため解約の手続きはなく、期限(2027年3月31日)の経過をもって終了します。期限前の途中終了による返金は行っておりません。
        <br />
        直前コースは買い切りのため解約の手続きはなく、各コースの期限(共通テスト 直前コースは2027年1月31日、そのほかの3コースは2027年3月31日)の経過をもって終了します。期限前の途中終了による返金は行っておりません。
      </>
    ),
  },
  {
    label: "申込みの期間",
    value: "申込みの期限はありません(早割の期限は販売価格の欄のとおりです)。",
  },
  {
    label: "動作環境",
    value: "最新版の主要Webブラウザ(Google Chrome, Safari 等)でのご利用を推奨します。",
  },
];

export default function TokushohoPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16 text-slate-800">
      <h1 className="text-xl font-bold text-slate-900">
        特定商取引法に基づく表記
      </h1>
      <p className="mt-2 text-sm text-slate-500">
        本ページは、アオハルOS(テンサクン・メンサツ 等)を提供する株式会社ブルースプリングが、特定商取引法第11条に基づき表示するものです。
      </p>

      <dl className="mt-10 divide-y divide-slate-200 border-t border-slate-200">
        {rows.map((row) => (
          <div
            key={row.label}
            className="grid grid-cols-1 gap-1 py-5 sm:grid-cols-[10rem_1fr] sm:gap-4"
          >
            <dt className="text-sm font-bold text-slate-500">{row.label}</dt>
            <dd className="text-sm leading-relaxed text-slate-800">
              {row.value}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-12 text-sm">
        <Link href="/" className="text-indigo-600 underline underline-offset-2 hover:text-indigo-500">
          トップページに戻る
        </Link>
      </div>
    </main>
  );
}
