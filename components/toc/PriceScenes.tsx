import { DocsChooser } from "@/components/toc/DocsChooser";
import { SceneCard } from "@/components/toc/SceneCard";
import { JISHU } from "@/lib/station/brand";
import { priceScenes } from "@/lib/toc/scenes";
import { PLUS } from "@/lib/plus/config";
import { mimamoriMoved } from "@/lib/station/mimamori";

// 料金を、場面で見せる（2026-12-28 じゅんさん OK の提案）。「お金がかかるのは、この場面だけです。」
//   受験の書類と面接（その場で申し込める）／入試直前の伴走（直前コース）／見守りつきの自習（ラーニングトレイン。新しい名前に切りかえたあとは、アオハル自習室）
// 売っている期間をすぎた場面は、日付で自動に消える（lib/toc/scenes.ts）。値段はもとの定義から読む。
// サーバー側で作る（日付で中身が変わるので、置くページは毎回作るか、1時間ごとに作り直すこと）。
export function PriceScenes({
  place,
  headingLevel = 2,
  jishu,
  className = "",
}: {
  /** どのページに置いたか（計測用） */
  place: string;
  headingLevel?: 2 | 3;
  /** 見守りつきの自習を、新しい名前（アオハル自習室）で出すか。渡さなければ、スイッチのとおり */
  jishu?: boolean;
  className?: string;
}) {
  const list = priceScenes(undefined, { jishu });
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <div className={className}>
      <H className="m-0 text-[24px] font-black leading-[1.4] sm:text-[30px]">
        <span className="whitespace-nowrap">お金がかかるのは、</span>
        <wbr />
        <span className="whitespace-nowrap">
          <span className="bg-[linear-gradient(transparent_62%,#FFE45C_62%)]">この場面だけ</span>です。
        </span>
      </H>
      <p className="m-0 mt-2 text-[14.5px] leading-[1.85] text-[#3A3D55]">小学校から高校までの授業・単元模試・入試の模試・プリントは、無料です（一部の機能は有料）。申し込まないかぎり、請求はありません。</p>
      <div className="mt-5 grid items-start gap-4 lg:grid-cols-2">
        {list.map((s) =>
          s.key === "docs" ? (
            <DocsChooser key={s.key} scene={s} location={`${place}_docs`} className="lg:row-span-2" />
          ) : (
            <SceneCard key={s.key} scene={s} face="parent" place={place} stepLabel={s.step.label} className="!rounded-[18px] !p-4 sm:!p-5" />
          ),
        )}
      </div>
      {/* アオハル プラスルームの公開のあと：同じ「月500円」のカードが2つ並ぶので、べつべつの料金ではないと書く（2026-12-31） */}
      {mimamoriMoved() && list.filter((s) => s.key === "nyushi" || s.key === "jishu").length > 1 && (
        <p className="m-0 mt-3 rounded-[12px] border-[1.5px] border-[#15172B] bg-[#FFFBE6] px-3.5 py-2.5 text-[13px] font-bold leading-relaxed text-[#15172B]">
          「入試直前の伴走」と「見守りの設定」は、どちらも{PLUS.full}（月{PLUS.price.monthly.toLocaleString("ja-JP")}円・税込）にふくまれます。べつべつの料金では、ありません。
        </p>
      )}
      {/* 同じ「月980円」が2つ並ぶときは、別のものだと書く（2026-12-29） */}
      {list.some((s) => s.key === "docs") && list.some((s) => s.key === "jishu") && (
        <p className="m-0 mt-3 text-[12.5px] leading-relaxed text-[#5A5D75]">
          {mimamoriMoved()
            ? `書類と面接の「Pro」・受験シーズンパスの方は、${PLUS.full}の部屋と記録も使えます。保護者の方へのメール（週のまとめ・見守りの設定）は、${PLUS.name}の保護者の方のページで、メールアドレスを登録すると届きます。`
            : `書類と面接の「Pro」と、「${JISHU.paid}」は、別のお申し込みです（片方に申し込んでも、もう片方は付きません）。`}
        </p>
      )}
    </div>
  );
}
