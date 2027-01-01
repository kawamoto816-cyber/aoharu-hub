import type { Metadata } from "next";
import { StationShell } from "@/components/station/StationShell";
import { AoharuRoom } from "@/components/station/AoharuRoom";
import { MimamoriToday } from "@/components/station/MimamoriToday";
import { PvCard } from "@/components/pv/PvCard";
import { JISHU } from "@/lib/station/brand";
import { jishuNow } from "@/lib/station/preview";
import { TOC_LIVE } from "@/lib/toc/flags";

// /station/room：アオハルーム（勉強王自習室）。登録した人どうしの本物の部屋（座席・ランキングはサーバー）。自習ホームの中の「みんなで学ぶ部屋（話さないつながり）」。無料。
// 25分（50分）の集中 → ふり返り → 休憩を繰り返し、集中中の学び（解いた・正解・単元模試・完走）を学びポイントにして週で競う。
// 検索に出す（2026-11-23 代表の公開OK）。無料の自習室として、入口から案内しているページ。
// 2026-12-28：新しい名前（アオハル自習室。lib/toc/flags.ts の jishushitsu が true のとき）では、この部屋を「自由席」と呼ぶ。部屋の中身は同じ。
// 2026-12-31：最初の画面を、タイマーから始める（じゅんさんの依頼：利用者の目線で、大きく直す）。
//   スマホでは、注意書き・メニュー・説明・数字のあとに、やっとタイマーが出ていた（上から約1000px）。入ったら、すぐ始められる順にした：
//   題 → 1行の説明 → タイマーといまの部屋 → ニックネーム → 数字 → ランキング…。メニューと、部屋の説明・注意書きは、ページの下。
const JISHU_META: Metadata = {
  title: `${JISHU.free}｜無料の自習室｜${JISHU.name}`,
  description: "無料登録するだけで使える、オンラインの自習室。小学生から高校生まで。25分の集中とふり返りをくり返し、ニックネームで並んで学びます。声・映像・チャットはありません。",
  alternates: { canonical: "https://app.bluespring.co.jp/station/room" },
  robots: { index: true, follow: true },
  openGraph: {
    title: `${JISHU.free}｜無料の自習室｜${JISHU.name}`,
    description: "無料登録するだけで使える、オンラインの自習室。25分の集中とふり返りをくり返し、ニックネームで並んで学びます。",
    url: "https://app.bluespring.co.jp/station/room",
    images: [{ url: "/og-jishushitsu.png", width: 1200, height: 630, alt: `${JISHU.name}：${JISHU.line}` }],
  },
  twitter: { card: "summary_large_image", images: ["/og-jishushitsu.png"] },
};

export const metadata: Metadata = TOC_LIVE.jishushitsu ? JISHU_META : {
  title: "アオハルーム｜無料のオンライン自習室｜アオハルラーン",
  description: "登録するだけで使える、無料のオンライン自習室。25分の集中とふり返りをくり返し、ニックネームで並んで学びます。",
  alternates: { canonical: "https://app.bluespring.co.jp/station/room" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "アオハルーム｜無料のオンライン自習室｜アオハルステーション",
    description: "登録するだけで使える、無料のオンライン自習室。25分の集中とふり返りをくり返し、ニックネームで並んで学びます。",
    url: "https://app.bluespring.co.jp/station/room",
    images: [{ url: "/og-station.png", width: 1200, height: 630, alt: "アオハルステーション：行き先のない勉強は、もうおしまい。" }],
  },
  twitter: { card: "summary_large_image", images: ["/og-station.png"] },
};

export default function Page() {
  // 新しい名前で出すか（スイッチが入っているか、確認用の /station/v2/room で開いたとき）
  const jishu = jishuNow();
  return (
    <StationShell here={jishu ? JISHU.free : "アオハルーム"} navBelow>
      {/* 見守りコースを使っている人にだけ、きょうの予定を出す（使っていない人には、何も出ない） */}
      <MimamoriToday />
      {jishu ? (
        <h1 className="m-0 flex flex-wrap items-baseline gap-x-2 text-[24px] font-black leading-tight sm:text-[26px]">
          {JISHU.free}
          <span className="text-[13px] font-black text-[#5A5D75] sm:text-[14px]">無料の自習室（旧称：{JISHU.formerFree}）</span>
        </h1>
      ) : (
        <h1 className="m-0 text-[24px] font-black leading-tight sm:text-[26px]">アオハルーム（勉強王自習室）</h1>
      )}
      <p className="m-0 mt-1 text-[13.5px] font-bold leading-relaxed text-[#3A3D55]">やることを1つ決めて、25分 集中する部屋です。無料・いつでも入れます。声・映像・チャットはありません。</p>
      <div className="mt-3">
        <AoharuRoom />
      </div>
      {/* 部屋の説明と注意書き（前は、ページのいちばん上にあった） */}
      <section aria-labelledby="room-about" className="mt-6 rounded-[12px] border border-[#C9C7BD] bg-white px-4 py-3">
        <h2 id="room-about" className="m-0 text-[14px] font-black text-[#15172B]">
          この部屋について
        </h2>
        <p className="m-0 mt-1 max-w-[760px] text-[13.5px] leading-relaxed text-[#3A3D55]">
          みんなが黙って学んでいる部屋です。やることを決めて集中し、終わったらふり返る。競うのは座っていた時間ではなく、<b>学んだ量（学びポイント）</b>。毎日開く理由を、ここに置いておきます。
        </p>
        <p className="m-0 mt-2 text-[12px] font-bold leading-relaxed text-[#3A3D55]">
          無料の自習室です。ほかの人に見えるのは、ニックネームと「集中中」の表示、ポイントなどの数字だけ。声・映像・チャットはありません。本名・学校名・連絡先はニックネームに書かないでください。
        </p>
        {/* 使い方の動画（31秒。値段は出てこない） */}
        <PvCard id="room" place="room" className="mt-3 max-w-[420px]" />
      </section>
    </StationShell>
  );
}
