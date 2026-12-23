"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

/** 先生用のページに出す名前を直す。押すまでは閉じておく */
export function RenameForm({
  k,
  no,
  name,
}: {
  k: string;
  no: number;
  name: string;
}) {
  const router = useRouter();
  const unnamed = name === `${no}人目`;
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState(unnamed ? "" : name);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/juku/dashboard-name", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ k, no, from: name, to: value }),
      });
      if (res.ok) {
        setOpen(false);
        router.refresh();
      } else
        setError(
          res.status === 409
            ? "一覧が新しくなっています。ページを開き直してください。"
            : "保存できませんでした。少し時間をおいてお試しください。",
        );
    } catch {
      setError("保存できませんでした。少し時間をおいてお試しください。");
    }
    setBusy(false);
  }

  if (!open)
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="min-h-[44px] text-[13.5px] font-bold text-[#1533B8] underline underline-offset-2"
      >
        {unnamed ? "名前をつける" : "名前を直す"}
      </button>
    );
  return (
    <form
      onSubmit={save}
      className="mt-2 rounded-[14px] border-[1.5px] border-[#15172B] bg-white p-3.5"
    >
      <label className="block text-[13px] font-bold">
        このページに出す名前（20字まで）
        <input
          autoFocus
          maxLength={20}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="mt-1.5 block min-h-[46px] w-full rounded-xl border-[1.5px] border-[#15172B] px-3 text-[16px] font-bold sm:max-w-xs"
        />
      </label>
      <p className="m-0 mt-1.5 text-[12.5px] leading-relaxed text-[#5A5D75]">
        変わるのは、先生用のページの名前だけです。URLを知っている人が見られるので、ニックネームやイニシャルをおすすめします。生徒さんがコードを入れ直すと、生徒さんが決めた名前にもどります。
      </p>
      <div className="mt-2.5 flex flex-wrap gap-2">
        <button
          type="submit"
          disabled={busy}
          className="min-h-[46px] rounded-xl bg-[#15172B] px-5 text-[14px] font-black text-white disabled:opacity-40"
        >
          保存する
        </button>
        <button
          type="button"
          onClick={() => {
            setOpen(false);
            setValue(unnamed ? "" : name);
            setError("");
          }}
          className="min-h-[46px] rounded-xl border-[1.5px] border-[#15172B] bg-white px-5 text-[14px] font-black"
        >
          やめる
        </button>
      </div>
      {error && (
        <p role="alert" className="m-0 mt-2 text-[13px] font-bold text-[#B42318]">
          {error}
        </p>
      )}
    </form>
  );
}
