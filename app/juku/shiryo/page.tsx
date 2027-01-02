import type { Metadata } from "next";
import Link from "next/link";
import { JukuNav, KeyLink } from "@/components/juku/JukuNav";
import { SEKI_HREF, SHIRYO, type ShiryoItem } from "@/lib/juku/shiryo";
import { PLAN_NAME } from "@/lib/team-pass/pricing";

// /juku/shiryo：教室版の「資料・しおり」の一覧（2027-01-02 じゅんさんの指示：ご案内としおりを、WEB のページから、見るべき人がたどり着けるように）。
// 資料を、だれが・いつ使うかで4つに分けて、1か所にならべる。中身は lib/juku/shiryo.ts（点検 scripts/check-juku-shiryo.ts）。
// 入口：先生用のメニューの「資料」・/juku・/donyu・/juku/course・/learn/sensei・/start の「塾・学校の先生へ」・ダッシュボード。
// 値段は、ここには書かない（値段は、資料の中と、/juku・コースの席のページ）。だれでも開ける（登録なし）。

export const metadata: Metadata = {
  title: `資料・しおりの一覧｜塾・教室・学校の先生へ｜アオハルOS`,
  description: `アオハルOS「${PLAN_NAME}」のご案内（PDF）・コースのしおり・先生向けチュートリアル・生徒さんや保護者の方にわたすものを、使う人ごとにまとめた一覧です。どれも登録なしで開けます。`,
  alternates: { canonical: "/juku/shiryo" },
};

const row = "flex min-h-[60px] items-center gap-3 rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-3.5 py-2.5 text-[#15172B] no-underline";
const badge = "flex-none rounded px-1.5 py-0.5 text-[11px] font-black";

function Item({ x }: { x: ShiryoItem }) {
  const body = (
    <>
      <span className="min-w-0 flex-1">
        <b className="block text-[15px] leading-snug">{x.name}</b>
        <span className="block text-[12.5px] leading-relaxed text-[#3A3D55]">{x.note}</span>
      </span>
      {x.pdf ? <span className={`${badge} bg-[#B42318] text-white`}>PDF・{x.pdf}ページ</span> : x.keyed ? <span className={`${badge} bg-[#15172B] text-white`}>先生用</span> : <span className={`${badge} bg-[#EEF1FD] text-[#1533B8]`}>ページ</span>}
    </>
  );
  if (x.pdf)
    return (
      <a href={x.href} target="_blank" rel="noopener noreferrer" className={row}>
        {body}
      </a>
    );
  if (x.keyed)
    return (
      <KeyLink href={x.href} className={row}>
        {body}
      </KeyLink>
    );
  return (
    <Link href={x.href} className={row}>
      {body}
    </Link>
  );
}

export default function JukuShiryoPage() {
  return (
    <main className="flex-1 bg-[#FBF8EE] text-[#15172B]">
      <section className="mx-auto max-w-3xl px-4 pb-6 pt-8">
        <JukuNav here="shiryo" />
        <p className="m-0 mt-5 text-xs font-black tracking-wider text-[#1533B8]">アオハルOS ／ 塾・教室・学校の先生へ</p>
        <h1 className="mt-2 text-[26px] font-black leading-tight sm:text-[32px]">資料・しおりの一覧</h1>
        <p className="mt-3 text-[14.5px] leading-relaxed text-[#3A3D55]">
          {PLAN_NAME}のご案内・コースのしおり・使い方・配るものを、使う人ごとにまとめました。どれも、登録なしで開けます。PDF は、印刷・配布していただけます。
        </p>
        <nav aria-label="このページの中" className="mt-3 flex flex-wrap gap-2">
          {SHIRYO.map((g) => (
            <a key={g.key} href={`#${g.key}`} className="inline-flex min-h-[44px] items-center rounded-full border-[1.5px] border-[#15172B] bg-white px-3.5 text-[13px] font-black text-[#15172B] no-underline">
              {g.title}
            </a>
          ))}
        </nav>
      </section>

      {SHIRYO.map((g) => (
        <section key={g.key} id={g.key} aria-labelledby={`${g.key}-h`} className="mx-auto max-w-3xl scroll-mt-4 px-4 pb-9">
          <p className="m-0 text-[12px] font-black text-[#1533B8]">{g.who}</p>
          <h2 id={`${g.key}-h`} className="m-0 text-[20px] font-black leading-snug">
            {g.title}
          </h2>
          <p className="m-0 mt-1 text-[13.5px] leading-relaxed text-[#3A3D55]">{g.lead}</p>
          <ul className="m-0 mt-3 grid list-none gap-2 p-0">
            {g.items.map((x) => (
              <li key={x.key}>
                <Item x={x} />
              </li>
            ))}
          </ul>
        </section>
      ))}

      <section className="mx-auto max-w-3xl px-4 pb-14">
        <div className="rounded-2xl border-[1.5px] border-[#15172B] bg-[#FFF8E1] p-4">
          <h2 className="m-0 text-[17px] font-black leading-snug">はじめるとき・相談したいとき</h2>
          <p className="m-0 mt-1 text-[13.5px] leading-relaxed text-[#3A3D55]">
            30日間の無料お試しと、ご相談は、導入のご案内のフォームから。料金と席の種類は、塾・教室向けのご案内にあります。
          </p>
          <p className="m-0 mt-2 flex flex-wrap gap-2">
            <Link href="/donyu#moushikomi" className="inline-flex min-h-[48px] items-center rounded-[12px] bg-[#15172B] px-4 text-[14px] font-black text-white no-underline">
              お試し・ご相談のフォームへ →
            </Link>
            <Link href="/juku#ryokin" className="inline-flex min-h-[48px] items-center rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-4 text-[14px] font-black text-[#15172B] no-underline">
              料金と席の種類
            </Link>
            <Link href={SEKI_HREF} className="inline-flex min-h-[48px] items-center rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-4 text-[14px] font-black text-[#15172B] no-underline">
              コースの席で、できること
            </Link>
          </p>
        </div>
        <p className="mt-4 text-[12.5px] leading-relaxed text-[#5A5D73]">
          「先生用」と書いたものは、先生用ダッシュボードの鍵がいるページです（ダッシュボードで「この端末で、上のメニューから開けるようにする」をオンにした端末では、そのまま開きます）。資料は、授業や保護者の方へのご案内のために、印刷・配布していただけます。アオハルOSは、教材と記録のしくみです。対面での指導は行っていません。
        </p>
      </section>
    </main>
  );
}
