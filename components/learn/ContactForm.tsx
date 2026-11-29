"use client";

import { useState } from "react";
import { NOTE_MAX, PURPOSES, SOURCES } from "@/lib/learn/contact";

// /learn/contact のフォーム。目的・メール・どこで知ったか の3つ (ひとことは任意)。
export function ContactForm({
  initialPurpose,
  from,
}: {
  initialPurpose: string;
  from: string;
}) {
  const [purpose, setPurpose] = useState(
    PURPOSES.some((p) => p.key === initialPurpose) ? initialPurpose : "",
  );
  const [source, setSource] = useState("");
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");
  const [website, setWebsite] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">(
    "idle",
  );
  const [msg, setMsg] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!purpose || !source || !email) {
      setMsg("目的・メールアドレス・どこで知ったか を入れてください。");
      return;
    }
    setState("sending");
    setMsg("");
    try {
      const res = await fetch("/api/learn/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ purpose, source, email, note, from, website }),
      });
      if (res.ok) {
        setState("done");
        return;
      }
      const j = (await res.json().catch(() => ({}))) as { error?: string };
      setState("error");
      setMsg(
        j.error === "email"
          ? "メールアドレスの形を確かめてください。"
          : "送れませんでした。時間をおいてもう一度お試しください。",
      );
    } catch {
      setState("error");
      setMsg("送れませんでした。時間をおいてもう一度お試しください。");
    }
  }

  if (state === "done")
    return (
      <div
        role="status"
        className="rounded-[16px] border-[1.5px] border-[#15172B] bg-white p-5"
      >
        <p className="m-0 text-[17px] font-black">受けつけました。</p>
        <p className="m-0 mt-2 text-[14px] leading-[1.8]">
          入力いただいたメールアドレスに、目的に合った案内をお送りしました。担当から改めてご連絡します。届かないときは、迷惑メールのフォルダもご確認ください。
        </p>
      </div>
    );

  const field =
    "mt-1.5 block min-h-[44px] w-full rounded-[10px] border-[1.5px] border-[#15172B] bg-white px-3 text-[15px]";
  return (
    <form onSubmit={submit} noValidate className="grid gap-5">
      <fieldset className="m-0 border-0 p-0">
        <legend className="text-[14px] font-black">1. 目的</legend>
        <div className="mt-2 grid gap-2">
          {PURPOSES.map((p) => (
            <label
              key={p.key}
              className={`flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-[10px] border-[1.5px] px-3 text-[14px] font-bold ${purpose === p.key ? "border-[#1533B8] bg-[#EEF1FC]" : "border-[#D6D4CA] bg-white"}`}
            >
              <input
                type="radio"
                name="purpose"
                value={p.key}
                checked={purpose === p.key}
                onChange={() => setPurpose(p.key)}
                className="h-4 w-4 accent-[#1533B8]"
              />
              {p.label}
            </label>
          ))}
        </div>
      </fieldset>

      <label className="block text-[14px] font-black">
        2. メールアドレス
        <input
          type="email"
          inputMode="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={field}
        />
      </label>

      <label className="block text-[14px] font-black">
        3. どこで知りましたか
        <select
          required
          value={source}
          onChange={(e) => setSource(e.target.value)}
          className={field}
        >
          <option value="">えらんでください</option>
          {SOURCES.map((s) => (
            <option key={s.key} value={s.key}>
              {s.label}
            </option>
          ))}
        </select>
      </label>

      <label className="block text-[14px] font-black">
        ひとこと（なくてもかまいません）
        <textarea
          value={note}
          maxLength={NOTE_MAX}
          rows={4}
          onChange={(e) => setNote(e.target.value)}
          className={`${field} py-2 leading-relaxed`}
        />
        <span className="mt-1 block text-right text-[11.5px] font-normal text-[#5A5D73]">
          {note.length}／{NOTE_MAX}字
        </span>
      </label>

      <div
        aria-hidden="true"
        className="absolute left-[-9999px] h-px w-px overflow-hidden"
      >
        <label>
          この欄は空のままにしてください
          <input
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </label>
      </div>

      {msg && (
        <p role="alert" className="m-0 text-[13.5px] font-bold text-[#B42318]">
          {msg}
        </p>
      )}

      <button
        type="submit"
        disabled={state === "sending"}
        className="min-h-[52px] rounded-[14px] border-[1.5px] border-[#15172B] bg-[#15172B] text-[16px] font-black text-white shadow-[3px_3px_0_#1533B8] disabled:opacity-60"
      >
        {state === "sending" ? "送っています…" : "送る"}
      </button>
    </form>
  );
}
