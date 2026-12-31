"use client";

import { useSyncExternalStore } from "react";
import { META_KEY, SAVE_ITEMS } from "@/lib/plus/save";
import { readMeta } from "@/lib/plus/sync-core";

// 「セーブ」のようす（/plus のとびらに出す）。端末の「合わせた印」を読むだけ（通信しない・記録の中身は読まない）。
// 動かしているのは components/plus/PlusSync.tsx（10秒ごとに、変わった記録を送る）。

function subscribe(cb: () => void) {
  window.addEventListener("storage", cb);
  // 同じタブの書きこみは storage の知らせが来ないので、3秒ごとにも見る
  const timer = window.setInterval(cb, 3000);
  return () => {
    window.removeEventListener("storage", cb);
    window.clearInterval(timer);
  };
}

function snapshot(): string {
  try {
    return window.localStorage.getItem(META_KEY) ?? "";
  } catch {
    return "";
  }
}

export function SaveStatus() {
  const raw = useSyncExternalStore(subscribe, snapshot, () => "");
  const meta = readMeta({ get: () => raw || null });
  const saved = SAVE_ITEMS.filter((i) => {
    const m = meta.k[i.key];
    return !!m && m.at > 0 && m.h !== "";
  });
  const waiting = SAVE_ITEMS.filter((i) => meta.k[i.key]?.dirtyH !== undefined).length;

  return (
    <div className="mt-4 rounded-[14px] border-[1.5px] border-[#15172B] bg-[#F4F8FF] p-3.5">
      <p className="m-0 text-[12.5px] font-black text-[#1533B8]">セーブ</p>
      {meta.u === "" ? (
        <>
          <p className="m-0 mt-1 text-[13.5px] font-bold leading-relaxed text-[#3A3D55]">この端末では、まだ始まっていません。ページを開き直すと、記録をサーバーに写しはじめます。</p>
          <button type="button" onClick={() => window.location.reload()} className="mt-2 inline-flex min-h-[40px] cursor-pointer items-center rounded-[12px] border-2 border-[#15172B] bg-white px-4 text-[13.5px] font-black text-[#15172B]">
            開き直す
          </button>
        </>
      ) : saved.length === 0 ? (
        <p className="m-0 mt-1 text-[13.5px] font-bold leading-relaxed text-[#3A3D55]">
          セーブは動いています。まだ記録がありません。学習すると、ここに出ます。
          {waiting > 0 ? `（いま送っている記録：${waiting}こ）` : ""}
        </p>
      ) : (
        <>
          <p className="m-0 mt-1 text-[13.5px] font-bold leading-relaxed text-[#3A3D55]">
            記録 {saved.length}こ を、サーバーに写してあります。ほかの端末でも、ログインすると続きから使えます。
          </p>
          <ul className="m-0 mt-2 flex list-none flex-wrap gap-1.5 p-0">
            {saved.map((i) => (
              <li key={i.key} className="rounded-full border border-[#15172B] bg-white px-2.5 py-1 text-[11.5px] font-bold text-[#15172B]">
                {i.label}
              </li>
            ))}
          </ul>
          {waiting > 0 && <p className="m-0 mt-2 text-[12px] font-bold text-[#5A5D73]">いま送っている記録：{waiting}こ（10秒ほどで送られます）</p>}
        </>
      )}
    </div>
  );
}
