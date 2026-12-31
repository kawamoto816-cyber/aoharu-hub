import Link from "next/link";
import type { ReactNode } from "react";
import { LearnShell } from "@/components/learn/LearnShell";
import { JISHU, jishuHomeHref, jishuLive, stationName } from "@/lib/station/brand";
import { jishuPreviewNow } from "@/lib/station/preview";
import { StationNav } from "./StationNav";
import { paidWatch } from "@/lib/station/paid";

// ラーニングステーションの各ページの外枠：まなぶの外枠＋駅の中の案内（部屋の切りかえ）＋試作の注意
// 注意書きは「この画面は試作（お金はかからない）」と「学習便だけは実際の有料モニター」を分けて書く。
// notice を渡すと、試作の注意のかわりにそれを出す（販売中の直前コースは試作ではないので、試作の注意を出さない）。
// navBelow：最初の画面を中身から始めて、駅の中の案内はページの下に出す（直前コースの新しい形。2026-12-28）。注意書きは出さない（中身の側で書く）。
// 名前：lib/toc/flags.ts の jishushitsu が true になると「アオハル自習室」になる（lib/station/brand.ts）。
//   preview：確認用のページ（/station/v2・/station/mimamori）では、スイッチの前でも新しい名前で見せる。
//   確認用の道（/station/v2/…。app/station/v2）で開いたページは、何も渡さなくても新しい名前になる（lib/station/preview.ts の印を読む）。
export function StationShell({
  here,
  children,
  notice,
  navBelow = false,
  preview: previewProp = false,
}: {
  here?: string;
  children: ReactNode;
  notice?: ReactNode;
  navBelow?: boolean;
  preview?: boolean;
}) {
  const preview = previewProp || jishuPreviewNow();
  const name = stationName(preview);
  const jishu = jishuLive(preview);
  const crumbs = [{ href: "/learn", label: "まなぶ" }, { href: jishu ? jishuHomeHref() : "/station", label: name }, ...(here ? [{ label: here }] : [])];
  if (navBelow)
    return (
      <LearnShell crumbs={crumbs}>
        {children}
        <section aria-labelledby="eki-menu" className="mt-8 border-t border-[#C9C7BD] pt-4">
          <h2 id="eki-menu" className="m-0 mb-2 text-[14px] font-black text-[#3A3D55]">
            {name}のメニュー
          </h2>
          <StationNav preview={preview} />
        </section>
      </LearnShell>
    );
  return (
    <LearnShell crumbs={here ? crumbs : crumbs.slice(0, 1).concat({ label: name })}>
      {notice ?? (
      <p className="m-0 mb-3 rounded-[10px] border border-dashed border-[#C9A400] bg-[#FFF8D6] px-3 py-2 text-[12px] font-bold leading-relaxed text-[#5A4A00]">
        この画面は試作です。サークル・教壇・格付け・コインはためしに動かせますが、お金はかかりません。記録はこのブラウザにだけ残ります。仲間や先生役、授業や点数は見本のデータ（架空のニックネーム）です。
        {jishu ? (
          <span className="mt-1 block text-[#15172B]">
            ただし「{JISHU.free}」（無料の自習室）と「{paidWatch().name}」は、試作ではありません。
            <Link href={jishuHomeHref()} className="ml-1 font-black text-[#1533B8]">{JISHU.name}のご案内 →</Link>
          </span>
        ) : (
          <span className="mt-1 block text-[#15172B]">
            ただし「アオハル ラーニングトレイン」（旧称：学習便）は試作ではありません。いまは募集をしていません（次は春休みと新学期の予定です）。
            <Link href="/station/gakushubin" className="ml-1 font-black text-[#1533B8]">保護者の方へのご案内 →</Link>
          </span>
        )}
      </p>
      )}
      <StationNav preview={preview} />
      <div className="mt-4">{children}</div>
    </LearnShell>
  );
}
