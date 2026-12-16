import { Rich } from "../Rich";

// 単元ページ v2 の「この単元の要点」（3行。2026-12-16 戦略キュー S12b）。データは lib/lecture/points.ts。
export function Points({ points, kids }: { points: [string, string, string]; kids: boolean }) {
  return (
    <section aria-label="この単元の要点" className="mt-5 rounded-[16px] border-[1.5px] border-[#15172B] bg-white p-4">
      <p className="m-0 text-[12.5px] font-black tracking-wider text-[#1533B8]">
        <Rich text={kids ? "この単元《たんげん》の要点《ようてん》" : "この単元の要点"} />
      </p>
      <ol className="m-0 mt-2 grid list-decimal gap-1.5 pl-5 text-[14.5px] leading-relaxed">
        {points.map((p) => (
          <li key={p}>
            <Rich text={p} />
          </li>
        ))}
      </ol>
    </section>
  );
}
