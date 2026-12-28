import { TrackedLink } from "@/components/TrackedLink";
import type { Scene } from "@/lib/toc/scenes";

// 場面カード（2026-12-28）。お金がかかる場面を、どのページでも同じ形で見せる。決まりは lib/toc/scenes.ts。
//   face="student" … ①いつ・だれ ②無料でここまで（ボタン1つ）。値段は出さない。
//   face="parent"  … ①〜⑤（有料でここから・いくら・いつまで・だれが払う）まで。
// 「受験の書類と面接」を本人に見せるとき（高校生・大学生・社会人）は、face="parent" と同じ中身を出してよい。
// 生徒の面の題（studentTitle）と下の1行（studentNote）は、場面ごとに lib/toc/scenes.ts で決める。

const freeTag = "flex-none rounded-full bg-[#E7F6EC] px-2 py-0.5 text-[11px] font-black text-[#11643A]";
const paidTag = "flex-none rounded-full bg-[#FFE45C] px-2 py-0.5 text-[11px] font-black text-[#15172B]";

/** 文を「。」のあとで行に分ける（せまい2列の中で読みやすくする） */
const lines = (t: string) => t.split(/(?<=。)(?=.)/);

/** 「ここまで無料｜ここから有料」の線（えらび方がいくつかある場面で使う） */
export function FreePaidBar({ free, paid, className = "" }: { free: string; paid: string; className?: string }) {
  return (
    <div className={`grid grid-cols-2 overflow-hidden rounded-[12px] border-[1.5px] border-[#15172B] text-[12.5px] leading-relaxed ${className}`}>
      <p className="m-0 border-b-[1.5px] border-r-[1.5px] border-[#15172B] bg-[#E7F6EC] px-2.5 py-1.5 text-[12px] font-black text-[#11643A]">ここまで無料</p>
      <p className="m-0 border-b-[1.5px] border-[#15172B] bg-[#FFE45C] px-2.5 py-1.5 text-[12px] font-black">ここから有料</p>
      <p className="m-0 border-r-[1.5px] border-[#15172B] bg-white px-2.5 py-2">
        {lines(free).map((x) => (
          <span key={x} className="block">
            {x}
          </span>
        ))}
      </p>
      <p className="m-0 bg-white px-2.5 py-2">
        {lines(paid).map((x) => (
          <span key={x} className="block">
            {x}
          </span>
        ))}
      </p>
    </div>
  );
}

export function SceneCard({
  scene,
  face,
  place,
  when,
  stepLabel,
  className = "",
}: {
  scene: Scene;
  face: "student" | "parent";
  /** どのページに置いたか（計測用） */
  place: string;
  /** ①を入れかえる（「共通テストまで あと20日」など） */
  when?: string;
  /** ボタンの文を入れかえる（保護者の面では「お子さんの画面を見る」など） */
  stepLabel?: string;
  className?: string;
}) {
  const parent = face === "parent";
  return (
    <div className={`rounded-[14px] border-[1.5px] border-[#15172B] bg-white p-3.5 text-[#15172B] ${className}`}>
      <p className="m-0 text-[11.5px] font-black text-[#1533B8]">{when ?? scene.when}</p>
      <p className="m-0 mt-0.5 text-[16px] font-black leading-snug">{parent ? scene.title : (scene.studentTitle ?? scene.title)}</p>

      {parent && scene.options && scene.paid ? (
        <FreePaidBar free={scene.free} paid={scene.paid} className="mt-2.5" />
      ) : (
        <div className="mt-2 grid grid-cols-[auto_1fr] items-start gap-x-2 gap-y-2 text-[13px] leading-relaxed">
          <span className={freeTag}>無料</span>
          <span>{scene.free}</span>
          {parent && scene.paid && (
            <>
              <span className={paidTag}>有料</span>
              <span>
                {scene.paid}
                {scene.price && <b className="mt-0.5 block text-[18px] font-black leading-tight tabular-nums">{scene.price}</b>}
                {scene.terms && <span className="block text-[12px] text-[#5A5D75]">{scene.terms}</span>}
              </span>
            </>
          )}
        </div>
      )}

      {parent && scene.options && (
        <>
          <p className="m-0 mt-3 text-[13.5px] font-black">あと、どのくらい直しますか</p>
          <ul className="m-0 mt-1.5 grid list-none gap-1.5 p-0">
            {scene.options.map((o) => (
              <li key={o.id} className="grid grid-cols-[1fr_auto] items-center gap-2 rounded-[10px] border border-[#C9C7BC] bg-[#FBFAF6] px-3 py-2">
                <span>
                  <b className="block text-[13.5px] font-black">{o.name}</b>
                  <span className="block text-[11.5px] leading-snug text-[#5A5D75]">{o.note}</span>
                </span>
                <b className="text-[16px] font-black tabular-nums">{o.price}</b>
              </li>
            ))}
          </ul>
        </>
      )}

      {scene.closed && <p className="m-0 mt-2 rounded-[10px] bg-[#FBFAF6] px-3 py-2 text-[12.5px] leading-relaxed">{scene.closed}</p>}

      {parent && scene.payer && <p className="m-0 mt-2 border-t border-[#E4E2D8] pt-2 text-[12px] font-bold leading-relaxed text-[#3A3D55]">払う人：{scene.payer}</p>}

      <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1">
        <TrackedLink
          href={scene.step.href}
          event="toc_scene_click"
          params={{ scene: scene.key, face, place, to: "step" }}
          className={
            parent
              ? "inline-flex min-h-[44px] items-center text-[13.5px] font-black text-[#1533B8] underline underline-offset-2"
              : "flex min-h-[48px] w-full items-center justify-center rounded-[12px] border-[1.5px] border-[#15172B] bg-[#1533B8] px-4 text-center text-[14.5px] font-black text-white no-underline shadow-[3px_3px_0_#15172B]"
          }
        >
          {stepLabel ?? (parent ? `お子さんの画面：${scene.step.label}` : scene.step.label)} →
        </TrackedLink>
        {parent && (
          <TrackedLink
            href={scene.more.href}
            event="toc_scene_click"
            params={{ scene: scene.key, face, place, to: "more" }}
            className="inline-flex min-h-[44px] items-center text-[13.5px] font-black text-[#1533B8] underline underline-offset-2"
          >
            {scene.more.label} →
          </TrackedLink>
        )}
      </div>

      {!parent && scene.paid && <p className="m-0 mt-2 text-[11.5px] leading-relaxed text-[#5A5D75]">{scene.studentNote ?? "つづきには有料の部分があります。くわしくは、おうちの人のページに書いています。"}</p>}
    </div>
  );
}
