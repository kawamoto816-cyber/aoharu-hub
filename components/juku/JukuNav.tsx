"use client";

import Link from "next/link";
import { useSyncExternalStore, type ReactNode } from "react";

// 塾・教室の先生用の共通メニュー（2026-12-26）。
// ダッシュボード・コースのしおり・生徒のページ・料金を、先生用のどのページからも行き来できるようにする。
//
// 先生用ダッシュボードは、鍵つきの URL（/juku/dashboard?k=…）でだけ開ける。
// 鍵を URL に付けて回さない：コースのしおりなどの URL を生徒さんに配ったときに、鍵までいっしょに渡ってしまうため。
// かわりに、先生が「この端末で覚える」をオンにした端末でだけ、鍵をその端末（localStorage）に置き、メニューから開けるようにする。
// オンにしていない端末では、「ダッシュボード」は鍵の説明のページ（/juku/dashboard）へ行く。

const KEY = "aoharu.juku.mgr.v1";
const EVENT = "juku-mgr-change";
const okKey = (v: string) => /^[A-Z0-9]{20,40}$/.test(v);

function subscribe(cb: () => void) {
  window.addEventListener("storage", cb);
  window.addEventListener(EVENT, cb);
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener(EVENT, cb);
  };
}
const snap = () => {
  try {
    const v = window.localStorage.getItem(KEY) ?? "";
    return okKey(v) ? v : "";
  } catch {
    return "";
  }
};
const useSavedKey = () => useSyncExternalStore(subscribe, snap, () => "");

/** URLを作り直したとき：この端末で覚えている鍵が前の鍵なら、新しい鍵に置きかえる（メニューから開けなくならないように） */
export function replaceSavedKey(before: string, after: string) {
  try {
    if (window.localStorage.getItem(KEY) === before && okKey(after)) window.localStorage.setItem(KEY, after);
  } catch {
    // 置きかえられなくても続ける
  }
  window.dispatchEvent(new Event(EVENT));
}

export type JukuNavHere = "dashboard" | "kadai" | "meibo" | "course" | "shiryo" | "home" | "ryokin";

const ITEMS: { key: JukuNavHere; label: string; href: string }[] = [
  { key: "dashboard", label: "ダッシュボード", href: "/juku/dashboard" },
  { key: "kadai", label: "課題", href: "/juku/kadai" },
  { key: "meibo", label: "コースの名簿", href: "/juku/course/meibo" },
  { key: "course", label: "コースのしおり", href: "/juku/course" },
  // 2027-01-02：ご案内・しおり・配るものを、1か所から開けるように（app/juku/shiryo/page.tsx）
  { key: "shiryo", label: "資料", href: "/juku/shiryo" },
  { key: "home", label: "生徒のページ", href: "/juku/home" },
  { key: "ryokin", label: "料金・お見積もり", href: "/juku/mitsumori" },
];

export function JukuNav({ here, k }: { here?: JukuNavHere; /** いま開いているダッシュボードの鍵 */ k?: string }) {
  const saved = useSavedKey();
  const key = k && okKey(k) ? k : saved;
  return (
    // 右上に固定の「登録・アカウント」の枠（components/AccountCorner.tsx）と重ならないように、幅がせまいあいだは一段下げる
    // スマホでは横に動かす。広い画面では、入りきらない分を次の行へ折り返す（2027-01-02 に「資料」を足して、1行に入りきらない幅ができたため）。
    // w-0 min-w-full：メニューの中身の幅で、親（幅をはじめに決めていない main）を押し広げない。ボタンが7つになって、せまい画面で、ページが横にはみ出したため。
    <nav aria-label="先生用メニュー" className="mt-10 flex w-0 min-w-full items-center gap-1.5 overflow-x-auto pb-1 print:hidden sm:flex-wrap sm:overflow-visible xl:mt-0">
      <span className="flex-none rounded-md bg-[#1533B8] px-2 py-1 text-[11px] font-black text-white">先生用</span>
      {ITEMS.map((x) => {
        const active = x.key === here;
        const href = (x.key === "dashboard" || x.key === "kadai" || x.key === "meibo") && key ? `${x.href}?k=${encodeURIComponent(key)}` : x.href;
        return (
          <Link
            key={x.key}
            href={href}
            aria-current={active ? "page" : undefined}
            className={`inline-flex min-h-[44px] flex-none items-center rounded-full border-[1.5px] border-[#15172B] px-3.5 text-[13.5px] font-black no-underline ${
              active ? "bg-[#15172B] text-white" : "bg-white text-[#15172B]"
            }`}
          >
            {x.label}
          </Link>
        );
      })}
    </nav>
  );
}

/** 鍵が要る先生用のページへのリンク。この端末で鍵を覚えていれば、鍵を付けて開く（覚えていなければ、説明のページが開く） */
export function KeyLink({ href, className, children, query }: { href: string; className?: string; children: ReactNode; /** 鍵のあとに足すもの（c=koko など。鍵を覚えている端末でだけ付く） */ query?: string }) {
  const saved = useSavedKey();
  return (
    <Link href={saved ? `${href}?k=${encodeURIComponent(saved)}${query ? `&${query}` : ""}` : href} className={className}>
      {children}
    </Link>
  );
}

/** 先生用ダッシュボードに置く：この端末で、メニューからダッシュボードを開けるようにするか */
export function RememberDashboard({ k }: { k: string }) {
  const saved = useSavedKey();
  const on = saved === k;
  const toggle = () => {
    try {
      if (on) window.localStorage.removeItem(KEY);
      else if (okKey(k)) window.localStorage.setItem(KEY, k);
    } catch {
      // 保存できない端末では、オンにならない
    }
    window.dispatchEvent(new Event(EVENT));
  };
  return (
    <label className="mt-3 flex min-h-[44px] cursor-pointer items-start gap-2.5 rounded-[14px] border-[1.5px] border-[#15172B] bg-white p-3 text-[13.5px] leading-relaxed print:hidden">
      <input type="checkbox" checked={on} onChange={toggle} className="mt-0.5 h-5 w-5 flex-none accent-[#1533B8]" />
      <span>
        <b className="font-black">この端末で、上のメニューからダッシュボードを開けるようにする</b>
        <span className="block text-[12.5px] text-[#5A5D75]">
          先生だけが使う端末で、オンにしてください。生徒さんと共用の端末では、オフのままにしてください（オフにすると、この端末から消えます）。
        </span>
      </span>
    </label>
  );
}
