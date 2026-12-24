"use client";

import Link from "next/link";
import { Rich } from "@/components/lecture/Rich";
import { nextDay, planName, pressStamp, useToki } from "@/lib/course/tokiStore";
import { TOKI_PLAN } from "@/lib/course/toki";
import { useUnitFlow } from "@/lib/lecture/unitFlow";
import { todayJst } from "@/lib/report/card";
import css from "./toki.module.css";

// 単元ページ・プリントの下に出す「時間割にもどる」（2026-12-24）。冬期講習の時間割に、この単元が入っている人にだけ出す。
// stamp（単元ページ。2026-12-25）：その日のコマがこの単元で、やり終えていたら、その場で出席スタンプをおせる。
export function TokiReturn({ unit, kids, stamp = false }: { unit: string; kids: boolean; stamp?: boolean }) {
  const plan = useToki();
  const flow = useUnitFlow(unit);
  const days = plan?.days ?? [];
  const has = days.map((ids, i) => ({ d: i + 1, hit: ids.some((x) => x.slice(2) === unit) })).filter((x) => x.hit);
  if (!plan || !has.length) return null;
  const d = (has.find((x) => !plan.stamps?.[x.d]) ?? has[has.length - 1]).d;
  const r = (kid: string, std: string) => <Rich text={kids ? kid : std} />;
  const done = (flow.post?.length ?? 0) > 0 || !!flow.teach;
  const box = "mt-4 rounded-[14px] border-[1.5px] border-[#15172B] bg-[#15172B] px-4 py-3 text-white print:hidden";
  const head = <span className="block text-[12px] font-black text-[#FFE45C]">{plan.kind === "matsu" ? r(`学年末《がくねんまつ》テスト対策《たいさく》　${d}日目《にちめ》の コマ`, `${planName(plan)}　${d}日目のコマ`) : r(`冬期講習《とうきこうしゅう》　${d}日目《にちめ》の コマ`, `冬期講習　${d}日目のコマ`)}</span>;

  if (stamp && plan.stamps?.[d])
    return (
      <div className={`${box} flex items-center gap-3`}>
        <span aria-hidden="true" className={`flex h-[58px] w-[58px] flex-none rotate-[-10deg] items-center justify-center rounded-full border-[2.5px] border-[#FF8A7A] text-[14px] font-black text-[#FF8A7A] ${css.pon}`}>
          出席
        </span>
        <span className="min-w-0">
          {head}
          <b className="block text-[15px] leading-snug">{r(`${d}日目《にちめ》の スタンプを おしました`, `${d}日目のスタンプをおしました`)}</b>
          <Link href={TOKI_PLAN} className="inline-flex min-h-[40px] items-center text-[13.5px] font-bold text-white underline underline-offset-2">
            {r("時間割《じかんわり》で、あしたの コマを 見《み》る →", "時間割で、あしたのコマを見る →")}
          </Link>
        </span>
      </div>
    );
  if (stamp && done && nextDay(plan) === d)
    return (
      <div className={box}>
        {head}
        <b className="block text-[15px]">{r("ここまで できました。スタンプを おしましょう", "ここまでできました。スタンプをおしましょう")}</b>
        <button type="button" onClick={() => pressStamp(d, todayJst(), "unit")} className="mt-2.5 min-h-[52px] w-full rounded-[14px] border-[1.5px] border-white bg-[#D9341F] px-4 text-[16px] font-black text-white active:translate-y-0.5">
          {r("出席《しゅっせき》スタンプを おす", "出席スタンプをおす")}
        </button>
      </div>
    );
  return (
    <Link href={`${TOKI_PLAN}#kyou`} className={`${box} flex min-h-[56px] items-center justify-between gap-2 no-underline`}>
      <span>
        {head}
        <b className="block text-[15px]">{r("おわったら、出席《しゅっせき》スタンプを おしに もどろう", "おわったら、出席スタンプをおしにもどろう")}</b>
      </span>
      <span aria-hidden="true" className="font-black">→</span>
    </Link>
  );
}
