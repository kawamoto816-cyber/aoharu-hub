"use client";

import { useRef, useState } from "react";

/** 保護者への報告文の下書き。先生がここで直して、コピーして使う（送信も保存もしない） */
export function ParentReport({ text }: { text: string }) {
  const [value, setValue] = useState(text);
  const [msg, setMsg] = useState("");
  const ref = useRef<HTMLTextAreaElement>(null);
  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setMsg("コピーしました。");
    } catch {
      ref.current?.select();
      setMsg("文を選びました。このままコピーしてください。");
    }
  }
  return (
    <div className="mt-3">
      <label className="block text-[13px] font-bold">
        下書き（ここで直せます）
        <textarea
          ref={ref}
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            setMsg("");
          }}
          rows={Math.min(24, value.split("\n").length + 2)}
          className="mt-1.5 block w-full rounded-xl border-[1.5px] border-[#15172B] bg-white p-3 text-[16px] font-normal leading-relaxed"
        />
      </label>
      <div className="mt-2 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={copy}
          className="min-h-[46px] rounded-xl bg-[#15172B] px-5 text-[14px] font-black text-white"
        >
          文をコピーする
        </button>
        <span role="status" className="text-[13px] font-bold text-[#0B5B2B]">
          {msg}
        </span>
      </div>
    </div>
  );
}
