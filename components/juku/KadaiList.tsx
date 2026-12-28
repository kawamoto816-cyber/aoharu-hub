import Link from "next/link";
import { dueLabel, KADAI_RULES, KADAI_STATE_NAME, type KadaiState } from "@/lib/team-pass/kadai";
import type { KadaiView } from "@/lib/team-pass/kadai-store";

const TONE: Record<KadaiState, string> = {
  done: "bg-[#E7F6EC] text-[#0B5B2B] border-[#0B5B2B]",
  doing: "bg-[#FFF8E1] text-[#15172B] border-[#15172B]",
  yet: "bg-white text-[#3A3D55] border-[#8A8D9F]",
};

export function KadaiBadge({ state, n }: { state: KadaiState; /** 人数を出すとき */ n?: number }) {
  return (
    <span className={`inline-block whitespace-nowrap rounded-full border-[1.5px] px-2.5 py-0.5 text-[12.5px] font-black tabular-nums ${TONE[state]}`}>
      {KADAI_STATE_NAME[state]}
      {n !== undefined && ` ${n}人`}
    </span>
  );
}

/** 先生用：出した課題の一覧（課題ごとに、できた・とちゅう・まだ の人数） */
export function KadaiList({ k, views }: { k: string; views: KadaiView[] }) {
  return (
    <ul className="m-0 mt-2 grid list-none gap-2 p-0">
      {views.map((v) => (
        <li key={v.task.id}>
          <Link
            href={`/juku/kadai?k=${encodeURIComponent(k)}&t=${v.task.id}`}
            className="block rounded-[14px] border-[1.5px] border-[#15172B] bg-white p-3 text-[#15172B] no-underline"
          >
            <span className={`block text-[12.5px] font-black ${v.late && v.count.done < v.people.length ? "text-[#B42318]" : "text-[#5A5D75]"}`}>
              {dueLabel(v.task.due)}まで{v.late ? "（期限を過ぎました）" : ""}・{v.toLabel}
            </span>
            <span className="mt-0.5 block text-[15.5px] font-black leading-snug">{v.units.map((u) => u.name).join("、")}</span>
            <span className="mt-1.5 flex flex-wrap items-center gap-1.5">
              <KadaiBadge state="yet" n={v.count.yet} />
              <KadaiBadge state="doing" n={v.count.doing} />
              <KadaiBadge state="done" n={v.count.done} />
              <span className="ml-auto text-[13px] font-black text-[#1533B8]">くわしく →</span>
            </span>
            {v.test ? (
              <span className="mt-1 block text-[12.5px] font-black text-[#15172B]">
                確認テスト（画面で解く）：受けた人 {v.test.taken} / {v.people.length}人{v.test.avg !== null ? `・はじめの回の平均 ${v.test.avg}%` : ""}
              </span>
            ) : (
              <span className="mt-1 block text-[12px] text-[#5A5D75]">「できた」の基準：{KADAI_RULES[v.task.rule].label}</span>
            )}
          </Link>
        </li>
      ))}
    </ul>
  );
}
