import { Rich } from "@/components/lecture/Rich";
import { TrackedLink } from "@/components/TrackedLink";
import { siteNumbers } from "@/lib/toc/numbers";

// 「このサイトでできること」（2026-12-28 じゅんさん OK の提案）。単元ページの終わりに置く、はじめて来た人あての小さな案内。
// 検索から単元ページに着いた人は、このサイトにほかに何があるかを知らないまま帰っている（着いた人のうち、ためす・単元模試へ進む人が少ない）。
// 数は教材のデータから数える。値段は書かない。「無料」には、有料の部分があることを添える。押した数は site_guide_click で数える。
export function SiteGuide({ unit, kids, className = "" }: { unit: string; kids: boolean; className?: string }) {
  const n = siteNumbers();
  const cells: [string, string][] = [
    [String(n.lecture), kids ? "図解《ずかい》の 授業《じゅぎょう》" : "図解の授業"],
    [String(n.moshi), kids ? "単元模試《たんげんもし》" : "単元模試"],
    [kids ? "印刷《いんさつ》" : "印刷", "プリント"],
  ];
  return (
    <section aria-labelledby="site-guide" className={`rounded-[16px] border-[1.5px] border-[#15172B] bg-white p-4 print:hidden ${className}`}>
      <h2 id="site-guide" className="m-0 text-[15px] font-black">
        <Rich text={kids ? "この サイトで できること" : "このサイトでできること"} />
      </h2>
      <ul className="m-0 mt-2.5 grid list-none grid-cols-3 gap-2 p-0">
        {cells.map(([big, label]) => (
          <li key={label} className="rounded-[12px] bg-[#F7F6F1] px-1.5 py-2.5 text-center">
            <b className="block text-[20px] font-black leading-tight tabular-nums">
              <Rich text={big} />
            </b>
            <span className="mt-0.5 block text-[12px] font-bold leading-snug text-[#3A3D55]">
              <Rich text={label} />
            </span>
          </li>
        ))}
      </ul>
      <p className="m-0 mt-2.5 text-[13px] leading-relaxed text-[#3A3D55]">
        <Rich text={kids ? "小学校《しょうがっこう》から 高校《こうこう》まで。登録《とうろく》なし・無料《むりょう》で 使《つか》えます（一部《いちぶ》の 機能《きのう》は 有料《ゆうりょう》）。" : "小学校から高校まで。登録なし・無料で使えます（一部の機能は有料）。"} />
      </p>
      <TrackedLink
        href="/start"
        event="site_guide_click"
        params={{ place: "unit", unit }}
        className="mt-3 flex min-h-[48px] items-center justify-center gap-1.5 rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-4 text-center text-[14.5px] font-black text-[#15172B] no-underline"
      >
        <span>
          <Rich text={kids ? "はじめての 方《かた》へ（使《つか》い方《かた》）" : "はじめての方へ（使い方）"} />
        </span>
        <span aria-hidden="true">→</span>
      </TrackedLink>
    </section>
  );
}
