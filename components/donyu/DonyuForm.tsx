"use client";

import Link from "next/link";
import { useState } from "react";
import { usePick } from "@/components/donyu/pick";
import { trackEvent } from "@/lib/analytics";
import {
  INQUIRY_ERROR_TEXT,
  KINDS,
  NAME_MAX,
  NOTE_MAX,
  okEmail,
  ORG_MAX,
  SIZES,
  WANTS,
  type InquiryError,
  type KindKey,
  type SizeKey,
  type WantKey,
} from "@/lib/donyu/inquiry";

// 導入のご案内：お試しの申し込み・導入のご相談のフォーム。送り先は /api/donyu。
// 招待コードは、ここでは出ない（担当が中身を確かめてから、メールで送る）。返事までの日数は約束しない。

const field =
  "mt-1.5 block min-h-[48px] w-full rounded-xl border-[1.5px] border-[#15172B] bg-white px-3 text-[16px] text-[#15172B]";
const label = "block text-[14px] font-black";
const must = <span className="ml-1 rounded bg-[#B42318] px-1.5 py-0.5 text-[11px] font-black text-white">必ず</span>;

/**
 * firstKind：はじめから入れておく「教室・学校の種類」（/donyu/gakko では "school"。読む人は、いつでも変えられる）。
 * form：どのページのフォームか（GA4 の generate_lead の form。/donyu は "donyu"、/donyu/gakko は "gakko"）。
 */
export function DonyuForm({ firstKind = "", form = "donyu" }: { firstKind?: KindKey | ""; form?: "donyu" | "gakko" } = {}) {
  const pick = usePick();
  const [kind, setKind] = useState<KindKey | "">(firstKind);
  const [org, setOrg] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [wants, setWants] = useState<WantKey[]>(["trial"]);
  const [size, setSize] = useState<SizeKey>("");
  const [note, setNote] = useState("");
  const [website, setWebsite] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [msg, setMsg] = useState("");
  // 受けつけのメール（自動返信）を送れたか。送れたときだけ、そう書く
  const [mailed, setMailed] = useState(false);

  // 上の「教室・学校の種類」でえらんだものを、まだえらんでいないときだけ入れておく
  const shownKind: KindKey | "" = kind || (pick.picked ? pick.kind : "");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (state === "sending") return;
    const error: InquiryError | null = !shownKind ? "kind" : !org.trim() ? "org" : !okEmail(email.trim()) ? "email" : !wants.length ? "wants" : null;
    if (error) {
      setState("error");
      setMsg(INQUIRY_ERROR_TEXT[error]);
      return;
    }
    setState("sending");
    setMsg("");
    const fail = "送れませんでした。時間をおいてもう一度お試しいただくか、pr@bluespring.co.jp までメールでお知らせください。";
    try {
      const res = await fetch("/api/donyu", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: shownKind, org, name, email, wants, size, note, website }),
      });
      const j = (await res.json().catch(() => ({}))) as { error?: string; mailed?: boolean };
      if (res.ok) {
        trackEvent("generate_lead", { form, kind: shownKind, trial: wants.includes("trial") });
        setMailed(j.mailed === true);
        setState("done");
        return;
      }
      setState("error");
      setMsg(
        res.status === 429
          ? "続けて送れる回数をこえました。10分ほどおいてから、もう一度お試しいただくか、pr@bluespring.co.jp までメールでお知らせください。"
          : j.error && j.error in INQUIRY_ERROR_TEXT
            ? INQUIRY_ERROR_TEXT[j.error as InquiryError]
            : fail,
      );
    } catch {
      setState("error");
      setMsg(fail);
    }
  }

  if (state === "done")
    return (
      <div role="status" className="rounded-[18px] border-[1.5px] border-[#15172B] bg-white p-5 shadow-[4px_4px_0_#15172B]">
        <p className="m-0 text-[19px] font-black">受けつけました。ありがとうございます。</p>
        <p className="m-0 mt-2 text-[14.5px] leading-relaxed">
          {mailed && "入力いただいたメールアドレスに、受けつけのメールをお送りしました。"}
          内容を確かめて、担当から、入力いただいたメールアドレスあてにご連絡します。
          {wants.includes("trial") && "無料お試しの招待コードと先生用のページは、担当からのメールでお送りします。"}
        </p>
        <p className="m-0 mt-2 text-[13px] leading-relaxed text-[#5A5D75]">
          {mailed ? "受けつけのメールが届かないときは、迷惑メールのフォルダをご確認のうえ、" : "ご連絡が届かないときは、迷惑メールのフォルダをご確認のうえ、"}
          pr@bluespring.co.jp までお知らせください。
        </p>
        <p className="m-0 mt-3 flex flex-wrap gap-x-5">
          <a href="/docs/aoharu-os-kyoshitsu.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center text-[14px] font-black text-[#1533B8] underline underline-offset-2">
            教室版のご案内（PDF）
          </a>
          <Link href="/juku/mitsumori" className="inline-flex min-h-[44px] items-center text-[14px] font-black text-[#1533B8] underline underline-offset-2">
            お見積もりを出す
          </Link>
        </p>
      </div>
    );

  return (
    <form onSubmit={submit} noValidate className="grid gap-5 rounded-[18px] border-[1.5px] border-[#15172B] bg-white p-4 shadow-[4px_4px_0_#15172B] sm:p-6">
      <fieldset className="m-0 min-w-0 border-0 p-0">
        <legend className={`${label} p-0`}>ご希望（いくつでも）{must}</legend>
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          {WANTS.map((w) => {
            const on = wants.includes(w.key);
            return (
              <label
                key={w.key}
                className={`flex min-h-[48px] cursor-pointer items-center gap-2.5 rounded-xl border-[1.5px] px-3 text-[14px] font-bold ${on ? "border-[#1533B8] bg-[#EEF1FD]" : "border-[#C9C7BC] bg-white"}`}
              >
                <input
                  type="checkbox"
                  checked={on}
                  onChange={(e) => setWants(e.target.checked ? [...wants, w.key] : wants.filter((x) => x !== w.key))}
                  className="h-5 w-5 flex-none accent-[#1533B8]"
                />
                {w.label}
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className={label}>
          教室・学校の種類{must}
          <select value={shownKind} onChange={(e) => setKind(e.target.value as KindKey | "")} required className={field}>
            <option value="">えらんでください</option>
            {KINDS.map((k) => (
              <option key={k.key} value={k.key}>
                {k.label}
              </option>
            ))}
          </select>
        </label>
        <label className={label}>
          教室・学校のお名前{must}
          <input value={org} onChange={(e) => setOrg(e.target.value)} maxLength={ORG_MAX} autoComplete="organization" required className={field} />
        </label>
        <label className={label}>
          ご担当の方のお名前<span className="ml-1 text-[12px] font-bold text-[#5A5D75]">（なくてもかまいません）</span>
          <input value={name} onChange={(e) => setName(e.target.value)} maxLength={NAME_MAX} autoComplete="name" className={field} />
        </label>
        <label className={label}>
          メールアドレス{must}
          <input type="email" inputMode="email" value={email} onChange={(e) => setEmail(e.target.value)} maxLength={200} autoComplete="email" required className={field} />
        </label>
        <label className={label}>
          使いたい生徒さんの人数の目安
          <select value={size} onChange={(e) => setSize(e.target.value as SizeKey)} className={field}>
            {SIZES.map((s) => (
              <option key={s.key} value={s.key}>
                {s.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className={label}>
        ひとこと<span className="ml-1 text-[12px] font-bold text-[#5A5D75]">（なくてもかまいません）</span>
        <textarea value={note} onChange={(e) => setNote(e.target.value)} maxLength={NOTE_MAX} rows={4} className={`${field} py-2.5 leading-relaxed`} />
        <span className="mt-1 block text-[12.5px] font-normal leading-relaxed text-[#5A5D75]">
          例：お試しを1クラス分（30人）で使いたい／請求書でのお支払いについて聞きたい／オンラインで説明を聞きたい
          <span className="float-right tabular-nums">
            {note.length}／{NOTE_MAX}字
          </span>
        </span>
      </label>

      <div aria-hidden="true" className="absolute left-[-9999px] h-px w-px overflow-hidden">
        <label>
          この欄は空のままにしてください
          <input tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
        </label>
      </div>

      {msg && (
        <p role="alert" className="m-0 text-[14px] font-bold leading-relaxed text-[#B42318]">
          {msg}
        </p>
      )}

      <div>
        <button
          type="submit"
          disabled={state === "sending"}
          className="flex min-h-[54px] w-full items-center justify-center rounded-[14px] border-[1.5px] border-[#15172B] bg-[#1533B8] px-6 text-[16px] font-black text-white shadow-[3px_3px_0_#15172B] disabled:opacity-60 sm:w-auto"
        >
          {state === "sending" ? "送っています…" : "この内容で送る"}
        </button>
        <p className="m-0 mt-3 text-[12.5px] leading-relaxed text-[#5A5D75]">
          いただいた情報は、このお申し込み・ご相談へのご連絡にだけ使います（
          <Link href="/legal/privacy" className="font-bold text-[#1533B8] underline underline-offset-2">
            プライバシーポリシー
          </Link>
          ）。招待コードは、担当が内容を確かめてからお送りします。生徒のみなさんは、先生かおうちの人から連絡してもらってください。
        </p>
      </div>
    </form>
  );
}
