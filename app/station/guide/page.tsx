import type { Metadata } from "next";
import Link from "next/link";
import { JishuGuide } from "@/components/station/JishuGuide";
import { StationShell } from "@/components/station/StationShell";
import { TourSteps } from "@/components/station/TourSteps";
import { JISHU } from "@/lib/station/brand";
import { jishuNow } from "@/lib/station/preview";
import { TOC_LIVE } from "@/lib/toc/flags";
import { paidWatch } from "@/lib/station/paid";

// /station/guide：アオハルステーションの使い方ツアー。駅に入ってから先生になるまでを10のステップで見せ、
// 各ステップの「やってみる」から、その場所へ直接とぶ。サークルと教壇は準備中（試作）。実際に動かす有料モニターは学習便だけ。
// 2026-12-28：新しい名前（アオハル自習室。スイッチが入っているか、確認用の /station/v2/guide で開いたとき）では、
//   このページを「自習室の使い方」（components/station/JishuGuide.tsx）にする。10ステップのツアー（components/station/TourSteps.tsx）は、実験室の下に出す。
//   題と説明文は、スイッチを入れたあとだけ変える（それまでは、いままでどおり app/station/layout.tsx の題のまま）。
export const metadata: Metadata = TOC_LIVE.jishushitsu
  ? {
      title: `使い方｜${JISHU.name}`,
      description: `${JISHU.name}の使い方です。無料の「${JISHU.free}」の使い方（生徒の方）と、「${paidWatch().name}」のはじめ方（保護者の方）をまとめています。`,
    }
  : {};

const NOW: { href: string; name: string; tag: string; text: string }[] = [
  { href: "/station/gakushubin", name: "ラーニングトレイン", tag: "次は春（いまは募集なし）", text: "決まった時刻に集まり、見守り役のもとで90分学びます。春休みに無料の体験を予定しています。" },
  { href: "/station/room", name: "アオハルーム", tag: "無料", text: "いつでも入れる自習室。25分の集中をくり返します。" },
  { href: "/station/passport", name: "アオハルパスポート", tag: "無料", text: "学んだ単元・乗車・集中した時間が、日ごとに残る記録のページ。" },
  { href: "/station/staff", name: "職員室", tag: "保護者・先生", text: "記録の見かたと、学校に出せる学習の記録の作り方。" },
];

export default function Page() {
  if (jishuNow()) return <JishuGuide />;
  return (
    <StationShell here="使い方">
      <p className="m-0 text-xs font-black tracking-wider text-[#B42318]">使い方ツアー</p>
      <h1 className="m-0 mt-1 text-[26px] font-black leading-tight">わからない人は教えてもらい、覚えた人は教える。</h1>
      <p className="m-0 mt-2 max-w-[760px] text-[14px] leading-relaxed text-[#3A3D55]">
        アオハルステーションは、ひとりで学ぶ「自習ホーム」、仲間と学びをシェアする「サークル」、自分が先生になる「教壇」がつながった学びの駅です。10のステップで、駅をひとまわりしてみましょう。
      </p>

      <p className="m-0 mt-2 max-w-[760px] rounded-[10px] bg-[#FFE45C] px-3 py-2 text-[13px] font-bold leading-relaxed">
        学びは無料。学ぶ場と時間に会費がかかる。有料の場「アオハル ラーニングトレイン」は、いまは募集をしていません。次は春休みと新学期の予定です。
        <Link href="/station/gakushubin" className="ml-1 font-black text-[#1533B8]">保護者の方へのご案内 →</Link>
        <span className="block font-normal">下のツアーのうち、サークルと教壇は準備中で、試作としてためせます（お金はかかりません）。</span>
      </p>

      {/* いま使えるもの（2026-11-29 入口の組み直しに合わせた。下の10ステップは、準備中の試作をふくむ構想のツアー） */}
      <section className="mt-4 rounded-[16px] border-[1.5px] border-[#15172B] bg-white p-4">
        <h2 className="m-0 text-[16px] font-black">いま使えるもの</h2>
        <ul className="m-0 mt-2 grid list-none gap-2 p-0 text-[13.5px] leading-relaxed sm:grid-cols-2">
          {NOW.map((n) => (
            <li key={n.href} className="rounded-[12px] bg-[#F3F0E6] px-3 py-2">
              <Link href={n.href} className="font-black text-[#1533B8]">{n.name}</Link>
              <span className="ml-1.5 rounded-full border border-[#15172B] px-1.5 text-[11px] font-black">{n.tag}</span>
              <span className="block text-[#3A3D55]">{n.text}</span>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-4 rounded-[18px] bg-[#15172B] p-4 text-white">
        <p className="m-0 text-[12px] font-black tracking-[0.12em] text-[#FFE45C]">駅の中をまわる学び</p>
        <ol className="m-0 mt-2 flex list-none flex-wrap items-center gap-1.5 p-0 text-[14px] font-black">
          {["学ぶ", "たずねる", "受ける", "シェアする", "教える"].map((v, i, a) => (
            <li key={v} className="flex items-center gap-1.5">
              <span className="rounded-full bg-white px-3 py-1 text-[#15172B]">{v}</span>
              <span aria-hidden="true" className="text-[#FFE45C]">{i < a.length - 1 ? "→" : "↺"}</span>
            </li>
          ))}
        </ol>
        <p className="m-0 mt-2 text-[12.5px] leading-relaxed text-white/80">
          教えた授業は、まだわからない人の学びになります。教えるほど自分の理解も深まり、星とコインがたまっていきます。
        </p>
      </div>

      <TourSteps />

      <section className="mt-6 rounded-[14px] border-[1.5px] border-dashed border-[#15172B] bg-white p-4">
        <h2 className="m-0 text-[16px] font-black">安心して使うための約束</h2>
        <ul className="m-0 mt-2 grid gap-1 pl-5 text-[13.5px] leading-relaxed">
          <li>名前はニックネームだけ。個人どうしのメッセージはありません。連絡先やSNSの交換は禁止です。</li>
          <li>シェア会と授業には、運営の見守り役が同席します。問いは「人ではなく中身に」。</li>
          <li>有料のサービスの申し込みと支払いは、保護者が行います。</li>
          <li>ブルーコインは感謝のしるし。お金で買えず、換金もできません。</li>
        </ul>
      </section>
    </StationShell>
  );
}
