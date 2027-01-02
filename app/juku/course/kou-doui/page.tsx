import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PrintButton } from "@/components/station/PrintButton";
import { KOU_ON, KOU_PARENT } from "@/lib/juku/kou";

// /juku/course/kou-doui：保護者の方へのお知らせと同意書（印刷用のひな形。2027-01-02）。
// 「下書きを先生に見せる」（lib/juku/kou.ts）を使う教室が、生徒さんごとに保護者の方へ渡して、同意をいただくための1枚。
// 署名した用紙は、教室で保管する（当社には送らない。このページは、何も受け取らない）。
// 全体のスイッチ（TOC_LIVE.jukuKou）が入るまでは、このページは無い（404）。文は lib/juku/kou.ts の KOU_PARENT。
// 値段は書かない。合格・成績は約束しない。

export const metadata: Metadata = {
  title: "保護者の方へのお知らせと同意書（ひな形）｜先生用｜アオハルOS",
  robots: { index: false, follow: false },
};

const line = "mt-1 block h-9 border-b-[1.5px] border-[#15172B]";

export default function JukuKouDouiPage() {
  if (!KOU_ON) notFound();
  return (
    <main className="flex-1 bg-white text-[#15172B]">
      <div className="mx-auto max-w-2xl px-5 pb-12 pt-8 print:max-w-none print:px-0 print:pb-0 print:pt-0">
        <div className="mb-5 rounded-[14px] border-[1.5px] border-[#15172B] bg-[#FFF8E1] p-3 text-[13px] leading-relaxed print:hidden">
          <p className="m-0 font-black">先生へ：このページを印刷して、生徒さんごとに保護者の方へお渡しください。</p>
          <p className="m-0 mt-1">署名をいただいた用紙は、教室で保管します（運営会社に送る必要はありません）。同意をいただいた生徒さんだけ、コースの名簿で「見せる」をオンにしてください。教室の名前は、印刷のあとで書きこめます。</p>
          <PrintButton className="mt-2 inline-flex min-h-[44px] items-center rounded-[12px] bg-[#15172B] px-4 text-[13.5px] font-black text-white" />
        </div>

        <p className="m-0 text-right text-[13px]">　　　　年　　月　　日</p>
        <p className="m-0 mt-1 text-[14px]">保護者の皆さま</p>
        <p className="m-0 mt-1 text-right text-[14px]">教室名：＿＿＿＿＿＿＿＿＿＿＿＿＿＿</p>
        <h1 className="mt-5 text-[19px] font-black leading-snug">{KOU_PARENT.title.replace("保護者の方へ：", "")}</h1>
        <p className="m-0 mt-3 text-[14px] leading-[1.9]">{KOU_PARENT.lead}</p>

        <dl className="m-0 mt-4 grid gap-2.5">
          {KOU_PARENT.items.map((x) => (
            <div key={x.h} className="grid gap-0.5 border-t border-[#15172B]/30 pt-2 sm:grid-cols-[7.5em_1fr] sm:gap-3 print:grid-cols-[7.5em_1fr] print:gap-3">
              <dt className="text-[13.5px] font-black">{x.h}</dt>
              <dd className="m-0 text-[13.5px] leading-[1.8]">{x.b}</dd>
            </div>
          ))}
        </dl>

        <p className="m-0 mt-4 text-[12.5px] leading-relaxed text-[#3A3D55]">
          この機能についてのお問い合わせは、教室までお願いします。サービスの運営会社：株式会社ブルースプリング（pr@bluespring.co.jp）。個人情報の取り扱いは、アオハルOS のプライバシーポリシー（https://app.bluespring.co.jp/legal/privacy）に定めています。
        </p>

        <section className="mt-6 rounded-[12px] border-[1.5px] border-[#15172B] p-4">
          <h2 className="m-0 text-[15px] font-black">同意書</h2>
          <p className="m-0 mt-1.5 text-[13.5px] leading-[1.8]">上の内容を読み、子どもが自分で「先生に見せる」を押した下書きを、教室の先生が読むことに同意します。</p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2 print:grid-cols-2">
            <p className="m-0 text-[12.5px] font-black">
              日付
              <span className={line} />
            </p>
            <p className="m-0 text-[12.5px] font-black">
              お子さまのお名前
              <span className={line} />
            </p>
            <p className="m-0 text-[12.5px] font-black sm:col-span-2 print:col-span-2">
              保護者の方のお名前（ご署名）
              <span className={line} />
            </p>
          </div>
          <p className="m-0 mt-3 text-[12px] leading-relaxed text-[#3A3D55]">{KOU_PARENT.keep}</p>
        </section>
      </div>
    </main>
  );
}
