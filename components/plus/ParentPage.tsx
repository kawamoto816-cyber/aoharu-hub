"use client";

import Link from "next/link";
import { PvCard } from "@/components/pv/PvCard";
import { useState } from "react";
import { SmartSignUpButton } from "@/components/SmartSignUpButton";
import { PLUS, PLUS_AI } from "@/lib/plus/config";
import { PAY_PLANS, planPrice, untilLabel, viaLabel, yen, type PayPlan, type PlusVia } from "@/lib/plus/rules";
import { MAILREG, MAIL_ITEMS } from "@/lib/plus/parent-mail";
import { WATCH } from "@/lib/plus/watch";
import { Figs, Hero, Steps, WatchFlow } from "./ParentIntro";
import { ParentWatch, type WatchKid } from "./ParentWatch";

// アオハル プラスルームの、保護者の方のページ（app/plus/hogosha/page.tsx）。値段と申し込みは、ここだけに出す。
// 書くのは、事実だけ（順位・合格・成績の向上を約束する言葉は書かない。ほかの会社の名前は出さない）。「無料」と書くところには、「一部の機能は有料」を添える。

export interface ParentView {
  preview: boolean;
  signedIn: boolean;
  /** 支払いの画面から戻ってきたときの結果 */
  paid: { state: "done" | "pending" | "unknown" | "cancel"; plan: PayPlan | null } | null;
  /** メールのリンク（鍵）の状態：open＝設定ページが開いている／bad＝リンクが古い・ちがう／none＝リンクからではない */
  linkState: "open" | "bad" | "none";
  /** 確認のメールのリンクを開いた人（保護者の方のメールアドレスの登録）：登録しようとしているアドレス（伏せた形） */
  confirm: { mail: string } | null;
  /** 確認のメールのリンクが、使えなかった（古い・もう登録が済んでいる） */
  confirmBad: boolean;
  /** ログイン中のアカウントの、いまの状態（ログインしていなければ null） */
  account: { ok: boolean; via: PlusVia; endsAt: string | null; monthly: boolean; hasLink: boolean } | null;
  /** 設定ページ（メールのリンクを開いた人にだけ） */
  manage: {
    plan: "monthly" | "family" | null;
    status: string | null;
    periodEnd: string | null;
    cancelAtPeriodEnd: boolean;
    passEnds: string | null;
    /** 期限のある道の種類：year＝1年パス／code＝コード（奨学コード・お試しコード・きょうだい用のコード） */
    passKind: "year" | "code" | null;
    mail: string;
    reportOff: boolean;
    /** プラスルームからのお知らせ（お試しの終わりのご案内 など）を止めている */
    newsOff: boolean;
    /** そのアカウントが、いまプラスルームを使えているか（お申し込みが無くても、お試しなどで） */
    access: { ok: boolean; via: PlusVia; endsAt: string | null } | null;
    /** 送り先の登録を消せるか（お申し込みが続いているあいだは、消せない） */
    canDrop: boolean;
    /** 家族プランの契約が続いているとき：きょうだい用のコードと、つないである人数 */
    family: { code: string | null; kids: number; max: number } | null;
    /** 見守りの設定（お申し込みが続いているあいだ。お子さんごと。使えないときは空） */
    watch: WatchKid[];
  } | null;
}

const box = "min-w-0 rounded-[16px] border border-[#C9CCE0] bg-white p-4 sm:p-5";
const h2 = "m-0 text-[18px] font-black leading-snug text-[#15172B]";
const p = "m-0 mt-2 text-[14.5px] leading-[1.85] text-[#2A2D45]";
const small = "m-0 mt-2 text-[12.5px] leading-relaxed text-[#5A5D73]";
/** たたんである説明の、見出し */
const sum = "cursor-pointer py-2.5 text-[14.5px] font-black leading-snug text-[#15172B] marker:text-[#1533B8]";
const btn = "inline-flex min-h-[48px] cursor-pointer items-center justify-center rounded-[12px] border-[1.5px] border-[#15172B] bg-[#1533B8] px-6 text-[15px] font-black text-white no-underline disabled:opacity-50";
const sub = "inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-5 text-[14px] font-black text-[#15172B] no-underline disabled:opacity-50";
const day = (iso: string | null) => untilLabel(iso).replace(/まで$/, "");
/** 家族プランで、申し込んだアカウントのほかに使える人数 */
const FAMILY_MORE = PLUS.familyKids - 1;

async function post(body: Record<string, unknown>): Promise<{ ok: boolean; data: Record<string, unknown> }> {
  try {
    const res = await fetch("/api/plus/pay", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    return { ok: res.ok, data: (await res.json().catch(() => ({}))) as Record<string, unknown> };
  } catch {
    return { ok: false, data: {} };
  }
}
const errorOf = (d: Record<string, unknown>) => (typeof d.error === "string" ? d.error : "うまくいきませんでした。少し待って、もう一度おためしください。");

/** 「いまは、◯◯」の言い方（設定ページ。お申し込みが無くても使えているとき） */
function usingLabel(via: PlusVia): string {
  switch (via) {
    case "trial":
      return "お試しで使えています";
    case "code":
      return "コードで使えています";
    case "team":
      return "教室のコードで使えています";
    case "plan":
      return "ご利用中のプランにふくまれています";
    case "course":
      return "直前コースにふくまれています";
    case "family":
      return "家族プランで使えています";
    default:
      return "プラスルームを使えています";
  }
}

type SubPatch = { plan?: "monthly" | "family"; cancelAtPeriodEnd?: boolean; periodEnd?: string | null; status?: string } | null;
type Family = NonNullable<ParentView["manage"]>["family"];

function Manage({ m }: { m: NonNullable<ParentView["manage"]> }) {
  const [state, setState] = useState(m);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState("");
  /** 確かめの途中：cancel＝解約／upgrade＝家族プランに変える／reset＝きょうだいの登録を外す */
  const [sure, setSure] = useState<"" | "cancel" | "upgrade" | "reset" | "drop">("");
  const [agree, setAgree] = useState(false);
  const run = async (body: Record<string, unknown>, after: (d: Record<string, unknown>) => void) => {
    setBusy(true);
    setNote("");
    const r = await post({ as: "parent", ...body });
    setBusy(false);
    if (!r.ok) return setNote(errorOf(r.data));
    after(r.data);
  };
  const merge = (d: Record<string, unknown>, extra: Partial<typeof state> = {}) => {
    const s = d.sub as SubPatch;
    setState((cur) => ({ ...cur, plan: s?.plan ?? cur.plan, cancelAtPeriodEnd: s?.cancelAtPeriodEnd ?? cur.cancelAtPeriodEnd, periodEnd: s?.periodEnd ?? cur.periodEnd, status: s?.status ?? cur.status, ...extra }));
    setSure("");
    setAgree(false);
  };
  const ended = !state.plan || ["canceled", "unpaid", "incomplete_expired"].includes(state.status ?? "");
  const on = !!state.plan && !ended;
  const fam = state.family;
  return (
    <section className="min-w-0 rounded-[16px] border-2 border-[#1533B8] bg-[#F4F8FF] p-4 sm:p-5" aria-live="polite">
      <h2 className={h2}>設定ページ（保護者の方）</h2>
      <p className={small}>メールのリンクから開いています。2時間たつと、自動で閉じます。送り先：{state.mail || "—"}</p>
      <dl className="m-0 mt-3 grid gap-1.5 text-[14.5px] leading-relaxed">
        {state.plan && on && (
          <div>
            <dt className="inline font-black">プラン：</dt>
            <dd className="m-0 inline">
              {PAY_PLANS[state.plan].name}（{planPrice(state.plan)}）。
              {state.cancelAtPeriodEnd ? `解約の手続きずみです。${day(state.periodEnd)}まで使えます。そのあとのお支払いは、ありません。` : `次のお支払いは、${day(state.periodEnd) || "次の更新日"}です。`}
              {state.status === "past_due" ? " いま、お支払いが確認できていません。カードをご確認ください。" : ""}
            </dd>
          </div>
        )}
        {/* 1年パスは、いつも出す。コードは、月払いのあいだは出さない（月払いの方には、紛らわしいため） */}
        {state.passEnds && (state.passKind === "year" || !on) && (
          <div>
            <dt className="inline font-black">{state.passKind === "year" ? "1年パス" : "コード"}：</dt>
            <dd className="m-0 inline">
              {day(state.passEnds)}まで使えます。{state.passKind === "year" ? "自動では更新しません。" : ""}
            </dd>
          </div>
        )}
        {ended && !state.passEnds && (
          <div>
            {state.status ? "月払いのご契約は、終わっています。" : "お申し込みは、まだありません。"}
            {m.access?.ok ? ` いまは、${usingLabel(m.access.via)}${m.access.endsAt ? `（${untilLabel(m.access.endsAt)}）` : ""}。` : " いまは、プラスルームを使っていません。"}
          </div>
        )}
      </dl>

      {/* 家族プラン：きょうだい用のコード */}
      {on && state.plan === "family" && (
        <div className="mt-3 rounded-[12px] border border-[#C9CCE0] bg-white p-3">
          <h3 className="m-0 text-[14.5px] font-black">きょうだい用のコード</h3>
          {fam?.code ? (
            <>
              <p className="m-0 mt-1.5 select-all font-mono text-[22px] font-black tracking-wider">{fam.code}</p>
              <p className="m-0 mt-1 text-[13px] leading-relaxed text-[#2A2D45]">
                ごきょうだいは、それぞれ自分のアカウントでログインして、{PLUS.name}のページ（{PLUS.site.replace("https://", "")}
                {PLUS.path}）の「コードを持っている人は、ここから入れる」を押して、このコードを入れてください。申し込んだアカウントのほかに、{fam.max}人まで使えます（いま {fam.kids}人）。
              </p>
              {sure === "reset" ? (
                <button type="button" disabled={busy} onClick={() => run({ action: "family_reset" }, (d) => { merge({}, { family: (d.family as Family) ?? null }); setNote("きょうだいの登録を外して、コードを作り直しました。前のコードは、もう使えません。"); })} className={`${sub} mt-2 border-[#B3261E] text-[#B3261E]`}>
                  外して、作り直す（確定）
                </button>
              ) : (
                <button type="button" disabled={busy} onClick={() => setSure("reset")} className={`${sub} mt-2`}>
                  きょうだいの登録を外して、コードを作り直す
                </button>
              )}
            </>
          ) : (
            <>
              <p className="m-0 mt-1 text-[13px] leading-relaxed text-[#2A2D45]">ごきょうだいのアカウントでも使えるようにするコードです。申し込んだアカウントのほかに、{FAMILY_MORE}人まで使えます。</p>
              <button type="button" disabled={busy} onClick={() => run({ action: "family_code" }, (d) => merge({}, { family: (d.family as Family) ?? null }))} className={`${sub} mt-2`}>
                きょうだい用のコードを出す
              </button>
            </>
          )}
        </div>
      )}

      {/* 月払い → 家族プラン */}
      {on && state.plan === "monthly" && !state.cancelAtPeriodEnd && sure === "upgrade" && (
        <div className="mt-3 rounded-[12px] border border-[#C9CCE0] bg-white p-3">
          <label className="flex cursor-pointer items-start gap-2 text-[13.5px] font-bold leading-relaxed">
            <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="mt-1 h-[18px] w-[18px] flex-none accent-[#1533B8]" />
            <span>
              家族プラン（お子さん{PLUS.familyKids}人まで）に変えます。次のお支払い（{day(state.periodEnd) || "次の更新日"}）から、{planPrice("family")}が、解約するまで毎月自動でお支払いになることを確かめました。それまでの追加のお支払いは、ありません。
            </span>
          </label>
          <button type="button" disabled={busy || !agree} onClick={() => run({ action: "upgrade", agree: true }, (d) => { merge(d, { family: (d.family as Family) ?? null }); setNote("家族プランに変更しました。控えのメールをお送りしました。"); })} className={`${btn} mt-2`}>
            家族プランに変える（確定）
          </button>
          {/* 押せない理由は、ボタンのすぐ下に出す（押せないボタンだけがあると、何をすればいいか分からない。2026-12-31） */}
          {!agree && <p className="m-0 mt-1.5 text-[12.5px] font-bold text-[#B42318]">上のチェックを入れると、押せます。</p>}
        </div>
      )}

      {/* 見守りの設定（お子さんごとの、自習の曜日と時刻） */}
      <ParentWatch kids={state.watch} />

      {/* メールの受け取り（週のまとめ・お知らせを、べつべつに止められる） */}
      <div className="mt-3 rounded-[12px] border border-[#C9CCE0] bg-white p-3">
        <h3 className="m-0 text-[15.5px] font-black">メールの受け取り</h3>
        <ul className="m-0 mt-2 grid list-none gap-2 p-0 text-[14px] leading-relaxed">
          <li className="flex flex-wrap items-center justify-between gap-2">
            <span>
              <b>週のまとめ</b>（月曜の朝）：{state.reportOff ? "止めています" : "受け取ります"}
            </span>
            <button type="button" disabled={busy} aria-label={state.reportOff ? "週のまとめのメールを、もう一度受け取る" : "週のまとめのメールを止める"} onClick={() => run({ action: "report", off: !state.reportOff }, (d) => setState((cur) => ({ ...cur, reportOff: d.reportOff === true })))} className={`${sub} !min-h-[40px] !px-4`}>
              {state.reportOff ? "受け取る" : "止める"}
            </button>
          </li>
          <li className="flex flex-wrap items-center justify-between gap-2">
            <span>
              <b>お知らせ</b>（お試しの終わりのご案内 など）：{state.newsOff ? "止めています" : "受け取ります"}
            </span>
            <button type="button" disabled={busy} aria-label={state.newsOff ? "お知らせのメールを、もう一度受け取る" : "お知らせのメールを止める"} onClick={() => run({ action: "news", off: !state.newsOff }, (d) => setState((cur) => ({ ...cur, newsOff: d.newsOff === true })))} className={`${sub} !min-h-[40px] !px-4`}>
              {state.newsOff ? "受け取る" : "止める"}
            </button>
          </li>
        </ul>
      </div>

      {/* お支払い（月払い・家族プランが続いているときだけ） */}
      {on && (
        <div className="mt-3 rounded-[12px] border border-[#C9CCE0] bg-white p-3">
          <h3 className="m-0 text-[15.5px] font-black">お支払い</h3>
          <div className="mt-2 flex flex-wrap gap-2">
        {on && state.plan === "monthly" && !state.cancelAtPeriodEnd && sure !== "upgrade" && (
              <button type="button" disabled={busy} onClick={() => { setSure("upgrade"); setAgree(false); }} className={sub}>
                家族プランに変える
              </button>
            )}
        {on && (
              <button type="button" disabled={busy} onClick={() => run({ action: "card" }, (d) => { if (typeof d.url === "string") window.location.href = d.url; })} className={sub}>
                カードを変える
              </button>
            )}
        {on && !state.cancelAtPeriodEnd && sure !== "cancel" && (
              <button type="button" disabled={busy} onClick={() => setSure("cancel")} className={sub}>
                解約する
              </button>
            )}
        {on && !state.cancelAtPeriodEnd && sure === "cancel" && (
              <button type="button" disabled={busy} onClick={() => run({ action: "cancel" }, (d) => { merge(d, { cancelAtPeriodEnd: (d.sub as SubPatch)?.cancelAtPeriodEnd ?? true }); setNote("解約の手続きを受けつけました。控えのメールをお送りしました。"); })} className={`${sub} border-[#B3261E] text-[#B3261E]`}>
                解約を確定する（{day(state.periodEnd) || "期間の終わり"}まで使えます）
              </button>
            )}
        {on && state.cancelAtPeriodEnd && (
              <button type="button" disabled={busy} onClick={() => run({ action: "resume" }, (d) => { merge(d, { cancelAtPeriodEnd: (d.sub as SubPatch)?.cancelAtPeriodEnd ?? false }); setNote("解約を取り消しました。"); })} className={sub}>
                解約を取り消す
              </button>
            )}
          </div>
        </div>
      )}

      <div className="mt-3 flex flex-wrap gap-2">
        {state.canDrop &&
          (sure === "drop" ? (
            <button type="button" disabled={busy} onClick={() => run({ action: "mail_drop" }, () => { window.location.href = PLUS.parentPath; })} className={`${sub} !border-[#B3261E] !text-[#B3261E]`}>
              登録を消す（確定）
            </button>
          ) : (
            <button type="button" disabled={busy} onClick={() => setSure("drop")} className={sub}>
              メールアドレスの登録を消す
            </button>
          ))}
        <button type="button" disabled={busy} onClick={() => run({ action: "close" }, () => { window.location.href = PLUS.parentPath; })} className={sub}>
          設定ページを閉じる
        </button>
      </div>
      {note && <p className="m-0 mt-3 text-[13.5px] font-bold text-[#15172B]">{note}</p>}
      {on ? (
        <p className={small}>
          解約すると、お支払いずみの1か月の終わりまで使え、そのあとのお支払いはありません。日割りの返金は、ありません。記録は、終わったあとも{PLUS.keepDays}日とっておきます。家族プランから月払いにもどすときは、{PLUS.replyTo} までご連絡ください。
        </p>
      ) : (
        state.canDrop && <p className={small}>登録を消すと、週のまとめ・見守りの設定・お知らせは、どれも届かなくなり、この設定ページも使えなくなります。もう一度使うときは、保護者の方のページから、登録し直してください。</p>
      )}
    </section>
  );
}

/** 確認のメールのリンクを開いた人：「登録する」を押すと、登録が終わる（lib/plus/parent-mail.ts） */
function ConfirmMail({ mail }: { mail: string }) {
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState("");
  const go = async (action: "mail_confirm" | "mail_cancel") => {
    setBusy(true);
    setNote("");
    const r = await post({ as: "confirm", action });
    if (r.ok) {
      // 登録が済んだら、設定ページが開く（鍵は、クッキーに入っている）
      window.location.href = action === "mail_confirm" ? `${PLUS.parentPath}?m=1` : PLUS.parentPath;
      return;
    }
    setBusy(false);
    setNote(errorOf(r.data));
  };
  return (
    <section className="min-w-0 rounded-[16px] border-2 border-[#1533B8] bg-[#F4F8FF] p-4 sm:p-5" aria-live="polite">
      <h2 className={h2}>このメールアドレスを、登録しますか</h2>
      <p className={p}>
        保護者の方の送り先として、<b>{mail}</b> を登録します。登録すると、次のものが、このアドレスに届きます。
      </p>
      <ul className="m-0 mt-2 grid list-disc gap-1 pl-5 text-[14px] leading-relaxed text-[#2A2D45]">
        {MAIL_ITEMS.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>
      <p className={small}>どれも、登録のあとに開く「設定ページ」から、いつでも止められます。登録も消せます。登録に、お金はかかりません。</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" disabled={busy} onClick={() => go("mail_confirm")} className={btn}>
          {busy ? "お待ちください…" : "登録する"}
        </button>
        <button type="button" disabled={busy} onClick={() => go("mail_cancel")} className={sub}>
          登録しない
        </button>
      </div>
      {note && <p className="m-0 mt-3 text-[14px] font-bold text-[#B3261E]">{note}</p>}
    </section>
  );
}

/** 保護者の方のメールアドレスの登録（お申し込みが無くてもできる。ログイン中のアカウント＝お子さんが使うアカウントで、保護者の方が行う） */
function MailBox({ view }: { view: ParentView }) {
  const [email, setEmail] = useState("");
  const [agree, setAgree] = useState(false);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<{ ok: boolean; text: string } | null>(null);
  const a = view.account;
  const send = async () => {
    setBusy(true);
    setNote(null);
    const r = await post({ action: "mail_request", email, agree });
    setBusy(false);
    if (!r.ok) return setNote({ ok: false, text: errorOf(r.data) });
    setNote({
      ok: true,
      text:
        r.data.already === true
          ? "このアドレスは、もう登録されています。設定ページのリンクを、メールでお送りしました。"
          : `確認のメールをお送りしました。メールの中のリンクを開いて、「登録する」を押すと、登録が終わります（リンクは、${MAILREG.tokenDays}日のあいだ使えます）。届かないときは、迷惑メールのフォルダもごらんください。`,
    });
  };
  const resend = async () => {
    setBusy(true);
    setNote(null);
    const r = await post({ action: "resend" });
    setBusy(false);
    setNote(r.ok ? { ok: true, text: "登録してある保護者の方のメールアドレスに、設定ページのリンクをお送りしました。" } : { ok: false, text: errorOf(r.data) });
  };
  return (
    <section className={box} id="mail" aria-live="polite">
      <h2 className={h2}>保護者の方のメールアドレスを登録する（0円）</h2>
      <p className={p}>登録すると、次のメールが届きます。お申し込みが無くても、お試しのあいだも使えます。</p>
      <ul className="m-0 mt-2 grid list-disc gap-1 pl-5 text-[14px] leading-relaxed text-[#2A2D45]">
        {MAIL_ITEMS.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>
      <p className={small}>どのメールも、登録のあとに開ける「設定ページ」で止められます。登録も消せます。</p>
      {!view.signedIn ? (
        <p className="m-0 mt-3 rounded-[12px] bg-[#F7F6F1] p-3 text-[14px] font-bold leading-relaxed">登録は、お子さんが使うアカウントにログインした状態で行います。下の「料金とお申し込み」の「登録・ログインする」から、ログインしてください。</p>
      ) : a?.hasLink ? (
        <div className="mt-3 rounded-[12px] bg-[#F7F6F1] p-3">
          <p className="m-0 text-[14px] font-bold leading-relaxed">このアカウントには、もう送り先が登録されています。メールを止める・見守りの設定は、届いているメールの「設定ページ」のリンクから開けます。</p>
          <button type="button" disabled={busy} onClick={resend} className={`${sub} mt-2`}>
            設定ページのリンクを、メールで送り直す
          </button>
        </div>
      ) : !a?.ok ? (
        <p className="m-0 mt-3 rounded-[12px] bg-[#F7F6F1] p-3 text-[14px] font-bold leading-relaxed">このアカウントは、いまプラスルームを使っていません（お試しが終わっています）。お申し込みのあとは、控えのメールが届き、そのアドレスが送り先になります。</p>
      ) : (
        <div className="mt-3">
          <label className="block text-[14px] font-black" htmlFor="parent-mail">
            保護者の方のメールアドレス
          </label>
          <input
            id="parent-mail"
            type="email"
            inputMode="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="例：hogosha@example.com"
            maxLength={120}
            className="mt-1 block w-full max-w-[420px] rounded-[10px] border-[1.5px] border-[#15172B] bg-white px-3 py-2.5 text-[16px]"
          />
          <label className="mt-3 flex cursor-pointer items-start gap-2 text-[14px] font-bold leading-relaxed">
            <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="mt-1 h-[18px] w-[18px] flex-none accent-[#1533B8]" />
            <span>
              保護者（または18歳以上の本人）のメールアドレスです。上の3つのメール（お試しの終わりや、料金・お申し込みのご案内をふくみます）を受け取ることと、
              <Link href="/legal/privacy" className="text-[#1533B8]">
                プライバシーポリシー
              </Link>
              を確かめました。
            </span>
          </label>
          <button type="button" disabled={busy || !agree || !email.trim()} onClick={send} className={`${btn} mt-3`}>
            {busy ? "お待ちください…" : "確認のメールを送る"}
          </button>
          {!busy && (!email.trim() || !agree) && <p className="m-0 mt-1.5 text-[12.5px] font-bold text-[#B42318]">{!email.trim() && !agree ? "メールアドレスを入れて、チェックを入れると、押せます。" : !email.trim() ? "メールアドレスを入れると、押せます。" : "チェックを入れると、押せます。"}</p>}
        </div>
      )}
      {note && <p className={`m-0 mt-3 text-[14px] font-bold ${note.ok ? "text-[#11643A]" : "text-[#B3261E]"}`}>{note.text}</p>}
    </section>
  );
}

function Apply({ view }: { view: ParentView }) {
  const [plan, setPlan] = useState<PayPlan>("monthly");
  const [agree, setAgree] = useState(false);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState("");
  const apply = async () => {
    setBusy(true);
    setNote("");
    const r = await post({ action: "apply", plan, agree });
    if (r.ok && typeof r.data.url === "string") {
      window.location.href = r.data.url;
      return;
    }
    setBusy(false);
    setNote(errorOf(r.data));
  };
  const resend = async () => {
    setBusy(true);
    setNote("");
    const r = await post({ action: "resend" });
    setBusy(false);
    setNote(r.ok ? "登録してある保護者の方のメールアドレスに、設定ページのリンクをお送りしました。" : errorOf(r.data));
  };
  const a = view.account;
  return (
    <section className={box} id="moushikomi" aria-live="polite">
      <h2 className={h2}>料金とお申し込み</h2>
      <p className={p}>続けるときに、えらびます。はじめの{PLUS.trialDays}日は、お試しです（0円・カードの登録なし）。お試しが終わっても、自動でお支払いが始まることはありません。</p>
      <div role="radiogroup" aria-label="プランをえらぶ" className="mt-3 grid gap-2 sm:grid-cols-3">
        {(Object.keys(PAY_PLANS) as PayPlan[]).map((k) => {
          const on = plan === k;
          return (
            <label key={k} className={`block cursor-pointer rounded-[14px] border-2 p-3 ${on ? "border-[#1533B8] bg-[#F4F8FF]" : "border-[#C9CCE0] bg-white"}`}>
              <span className="flex items-center gap-2">
                <input type="radio" name="plan" checked={on} onChange={() => setPlan(k)} className="h-[18px] w-[18px] accent-[#1533B8]" />
                <span className="text-[15px] font-black">{PAY_PLANS[k].name}</span>
              </span>
              <span className="mt-1.5 block text-[22px] font-black leading-tight">
                {yen(PAY_PLANS[k].price)}
                <span className="ml-0.5 text-[12px] font-bold">円（税込）／{PAY_PLANS[k].per}</span>
              </span>
              <span className="mt-1 block text-[12.5px] leading-relaxed text-[#3A3D55]">{PAY_PLANS[k].note}</span>
            </label>
          );
        })}
      </div>

      {!view.signedIn ? (
        <div className="mt-4 rounded-[12px] bg-[#F7F6F1] p-3">
          <p className="m-0 text-[14px] font-bold leading-relaxed">お申し込みは、お子さんが使うアカウントにログインした状態で行います。まだアカウントがないときは、保護者の方のメールアドレスで登録してください（登録すると、お試しが始まります）。</p>
          <div className="mt-2">
            <SmartSignUpButton className={btn} analyticsLocation="plus_parent" redirectUrl={PLUS.parentPath}>
              登録・ログインする
            </SmartSignUpButton>
          </div>
        </div>
      ) : a?.monthly && plan !== "year" ? (
        <div className="mt-4 rounded-[12px] bg-[#F7F6F1] p-3">
          <p className="m-0 text-[14px] font-bold leading-relaxed">このアカウントは、もう月払いでご利用中です。解約・カードの変更は、お申し込みのときに届いたメールの「設定ページ」のリンクからできます。</p>
          {a.hasLink && (
            <button type="button" disabled={busy} onClick={resend} className={`${sub} mt-2`}>
              設定ページのリンクを、メールで送り直す
            </button>
          )}
        </div>
      ) : (
        <div className="mt-4">
          {a?.ok && (
            <p className="m-0 mb-2 text-[13.5px] font-bold leading-relaxed text-[#11643A]">
              いまログインしているアカウントは、プラスルームを使えています（{viaLabel(a.via)}
              {a.endsAt ? `・${untilLabel(a.endsAt)}` : ""}）。
              {a.via === "trial" ? "お試しが終わってから申し込んでも、記録はそのまま続きます。" : ""}
              {a.via === "year" || a.via === "code" || a.via === "team" || a.via === "plan" || a.via === "course" ? "この期間のあいだは、お申し込みは要りません。" : ""}
            </p>
          )}
          {a?.monthly && plan === "year" && <p className="m-0 mb-2 text-[13.5px] font-bold leading-relaxed text-[#B3261E]">月払いは、1年パスを買っても自動では止まりません。お支払いが重ならないように、メールの「設定ページ」から月払いを解約してください。</p>}
          <label className="flex cursor-pointer items-start gap-2 text-[14px] font-bold leading-relaxed">
            <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="mt-1 h-[18px] w-[18px] flex-none accent-[#1533B8]" />
            <span>
              保護者（または18歳以上の本人）が申し込みます。{plan === "year" ? `${planPrice("year")}の1回払いで、自動では更新しないこと` : `${planPrice(plan)}が、解約するまで毎月自動でお支払いになること`}
              、下の「お支払いと解約」と
              <Link href="/legal/terms" className="text-[#1533B8]">
                利用規約
              </Link>
              ・
              <Link href="/legal/privacy" className="text-[#1533B8]">
                プライバシーポリシー
              </Link>
              を確かめました。
            </span>
          </label>
          <button type="button" disabled={busy || !agree} onClick={apply} className={`${btn} mt-3`}>
            {busy ? "お待ちください…" : "お支払いの画面へ進む"}
          </button>
          {!busy && !agree && <p className="m-0 mt-1.5 text-[12.5px] font-bold text-[#B42318]">上のチェックを入れると、押せます。</p>}
          <p className={small}>いまログインしているアカウント（お子さんが使うアカウント）で、使えるようになります。お支払いの画面は、決済会社 Stripe のページです。カードの番号は、当社には保存されません。</p>
        </div>
      )}
      {note && <p className="m-0 mt-3 text-[14px] font-bold text-[#B3261E]">{note}</p>}

      <details className="mt-4 rounded-[12px] border border-[#D4D2C6] px-3">
        <summary className={sum}>お支払いと解約の、くわしい説明</summary>
      <ul className="m-0 mb-3 mt-0.5 grid list-disc gap-1 pl-5 text-[13.5px] leading-relaxed text-[#2A2D45]">
        <li>月払い・家族プラン：お申し込みの日に1回目をお支払いいただき、その後は毎月同じ日に、自動でお支払いになります（クレジットカード）。</li>
        <li>解約：いつでもできます。お申し込みのあとに届くメールの「設定ページ」から、手続きします。お支払いずみの1か月の終わりまで使え、そのあとのお支払いはありません。日割りの返金は、ありません。</li>
        <li>1年パス：1回払いです（クレジットカードのほか、PayPay などが使えます）。お支払いが確認できた日から{PLUS.yearDays}日のあいだ使えます。自動では更新しません。デジタルのサービスのため、お支払いのあとの返金はありません。</li>
        <li>使えなくなったあとも、学習の記録は{PLUS.keepDays}日とっておきます。そのあいだに申し込むと、続きから使えます。</li>
        <li>
          くわしくは、
          <Link href="/legal/tokushoho" className="text-[#1533B8]">
            特定商取引法に基づく表記
          </Link>
          をごらんください。
        </li>
      </ul>
      </details>
    </section>
  );
}

const FAQ: [string, string][] = [
  ["お試しが終わると、自動でお金がかかりますか", "かかりません。お試しにカードの登録は要りません。終わったあとは、お申し込みがあるまで、記録が増えなくなるだけです。授業・ドリル・模試は、そのまま使えます。"],
  ["申し込まないと、何が使えなくなりますか", "学習の記録が残らなくなります（その日の分だけ端末に置き、朝4時に消えます）。部屋（目標・クエスト・学習歴・図鑑）も使えません。授業・ドリル・単元模試・模試・過去問チャレンジは、申し込みがなくても使えます。"],
  ["先生はいますか", "人の先生はいません。教材と、記録・目標のしくみを提供するサービスです。学習の結果を、お約束するものではありません。"],
  ["お試しの途中で申し込むと、どうなりますか", `お申し込みの日が、1回目のお支払いの日になります（お試しの残りの日数は、あとに足されません）。お試しが終わってから申し込んでも、記録はそのまま続きから使えます（終わったあとも${PLUS.keepDays}日とっておきます）。`],
  ["子どもの個人情報は、どうなりますか", "聞くのは、ニックネームと学年だけです。本名・学校名は聞きません。サーバーに保存するのは、学習の記録（どの単元を読んだか・模試の点・まちがえた問題と、記述の問題に書いた答え・次のテストの目標（日と点） など）です。部屋の「自由に書く欄」（作戦・やりたいこと・ふりかえり・めざす学校）は、端末の中だけに残り、サーバーには送りません。見守りの設定を使うときは、決めた予定と、予定の日に自習室に入った時刻・お知らせを送ったかどうかを、100日ぶん記録します。保護者の方のメールアドレスは、上に書いたメールを送るためだけに使います。登録を消すと、アドレスも消えます（確認のメールを送ったまま登録しなかったアドレスは、8日で消えます）。"],
  ["お申し込みの前でも、メールは届きますか", `保護者の方のメールアドレスを登録すると、お試しのあいだも、週のまとめが届き、見守りの設定を使えます。登録は0円です。アドレスを入れると確認のメールが届き、そのリンクを開いて「登録する」を押すと、登録が終わります。お試しが終わる前には、終わりの日をメールでお知らせします。自動でお支払いが始まることは、ありません。メールは、設定ページで、いつでも止められます。登録も消せます。`],
  ["週のまとめのメールには、何が書かれますか", "月曜の朝に、前の週（月曜〜日曜）の、学習した日数・読んだ授業の数と名前（5つまで）・受けた模試やテストの回数・集中タイマーの時間が届きます。点数、まちがえた問題、お子さんが書いた文、目標は入りません。評価や注意の言葉も入りません。記録が無かった週は、はじめの1回だけお知らせして、そのあとはお休みします。設定ページで、いつでも止められます。"],
  ["見守りの設定では、何が届きますか", `設定ページで、お子さんごとに、自習の曜日と時刻（1回30分・60分・90分）を決めると、その時刻にアオハル自習室の自由席に入ったかを記録します。予定の時刻から${WATCH.lateMin}分たっても入室がないときに「未着のお知らせ」（そのあと入室があれば「入室のお知らせ」）、予定の終わりの${WATCH.reportAfterMin}分後に「当日の報告」（入室の時刻・集中した時間・解いた問題の数・単元の名前）が、保護者の方に届きます。点数や、お子さんが書いた文は入りません。人は同席しません。お子さんの画面にも、同じ予定と、何が届くかが出ます。予定を決めなければ、何も届きません。いつでも止められます。`],
  ["きょうだいで使えますか", `家族プラン（月${yen(PLUS.price.family)}円・税込）は、お子さん${PLUS.familyKids}人まで使えます。お子さんごとに、別のアカウント（別のメールアドレス）で登録し、お申し込みのあとに設定ページで出せる「きょうだい用のコード」を、それぞれのアカウントで入れてください。月払いから家族プランへは、設定ページで変えられます。`],
  ["解約は、どこからできますか", "お申し込みのあとに届くメールの「設定ページ」のリンクから、いつでもできます。メールが見つからないときは、このページから、リンクを送り直せます。"],
];

export function ParentPage({ view }: { view: ParentView }) {
  const rows: [string, string, string][] = [
    ["授業・ドリル・単元模試・模試・過去問チャレンジ", "使えます", "使えます"],
    ["学習の記録", `その日かぎり（朝${PLUS.dayStartsAtHour}時に消えます）`, "残ります。どの端末でも、続きから使えます"],
    ["部屋（ステータス・クエスト・学習歴・図鑑・作戦室・道具）", "—", "使えます"],
    ["直前コース（大学入試・高校入試）の、2週目からの伴走", "—", "使えます"],
    ["保護者の方へのメール（週のまとめ・見守りの設定）", "—", "保護者の方のメールアドレスを登録すると、届きます（お申し込みのときのアドレスは、そのまま送り先になります）"],
    ["教科のAI（なぜなぜ先生・ツッコミAI・声で説明・オシエル）", `1日${PLUS_AI.guest.daily}回ずつ（オシエルは1日${PLUS_AI.guest.oshieruDaily}回）`, `1日${PLUS_AI.plus.daily}回ずつ（オシエルは1日${PLUS_AI.plus.oshieruDaily}回）。合わせて月${PLUS_AI.plus.monthlyCap}回まで`],
  ];
  return (
    <div className="mx-auto grid max-w-[760px] grid-cols-[minmax(0,1fr)] gap-4 text-[#15172B]">
      {view.preview && <p className="m-0 rounded-[12px] border border-dashed border-[#15172B] bg-[#FFFBE6] px-3 py-2 text-[12.5px] font-bold leading-relaxed">公開の前の確認用です。このページは、管理者にだけ見えています。ここからの申し込みは、本物のお支払いになります。</p>}

      {/* いちばん上から、メールの登録（0円）と料金へ、1回で行けるように（下まで読まないと、何をすればいいか分からなかった。2026-12-31） */}
      <Hero
        compact={!!view.manage}
        jumps={
          view.manage || view.confirm
            ? undefined
            : [
                { href: "#mail", label: "0円で、メールアドレスを登録する ↓", primary: true },
                { href: "#moushikomi", label: "料金を見る ↓" },
              ]
        }
      />

      {view.paid?.state === "done" && (
        <p className="m-0 rounded-[14px] border-2 border-[#11643A] bg-[#E9F7EF] p-3 text-[14.5px] font-bold leading-relaxed" role="status">
          お申し込みを受けつけました。控えのメールをお送りしました（解約・カードの変更ができる「設定ページ」のリンクが入っています）。お子さんの画面では、
          <Link href={PLUS.path} className="text-[#1533B8]">
            {PLUS.name}
          </Link>
          を開き直すと、使えるようになっています。
        </p>
      )}
      {view.paid?.state === "pending" && (
        <p className="m-0 rounded-[14px] border-2 border-[#B26A00] bg-[#FFF6E0] p-3 text-[14.5px] font-bold leading-relaxed" role="status">
          お申し込みを受けつけました。お支払い（コンビニなど）が確認できたら、メールでお知らせし、使えるようになります。お支払いの方法は、決済会社からのメールをごらんください。
        </p>
      )}
      {view.paid?.state === "unknown" && (
        <p className="m-0 rounded-[14px] border-2 border-[#B26A00] bg-[#FFF6E0] p-3 text-[14.5px] font-bold leading-relaxed" role="status">
          お支払いの確認に、少し時間がかかっています。数分たってから、お子さんの画面で{PLUS.name}を開き直してください。使えるようにならないときは、{PLUS.replyTo} までお知らせください。
        </p>
      )}
      {view.paid?.state === "cancel" && <p className="m-0 rounded-[14px] border border-[#C9CCE0] bg-white p-3 text-[14px] font-bold leading-relaxed">お支払いは、行われませんでした。</p>}
      {view.linkState === "bad" && <p className="m-0 rounded-[14px] border-2 border-[#B3261E] bg-white p-3 text-[14px] font-bold leading-relaxed">このリンクは、使えません（古いリンクか、URL がちがいます）。いちばん新しいメールのリンクを開いてください。</p>}

      {view.confirmBad && <p className="m-0 rounded-[14px] border-2 border-[#B3261E] bg-white p-3 text-[14px] font-bold leading-relaxed">このリンクは、使えません（古いリンクか、もう登録が済んでいます）。下の「保護者の方のメールアドレスを登録する」から、もう一度お送りください。</p>}
      {view.confirm && <ConfirmMail mail={view.confirm.mail} />}

      {view.manage && <Manage m={view.manage} />}

      {/* 設定ページを開いている人（もう使っている保護者の方）には、ご案内をたたんでおく：設定のすぐ下に、料金とお申し込みが来る（2026-12-31 通しテスト：設定の下に、ご案内がぜんぶ並んで長かった） */}
      {view.manage ? (
        <details className={box}>
          <summary className={sum}>{PLUS.name}のご案内を見る（できること・はじめ方・見守りの流れ）</summary>
          <div className="mt-3 grid grid-cols-[minmax(0,1fr)] gap-4">
            <Figs />
            <Steps />
            <WatchFlow />
            <PvCard id="oya" place="plus_hogosha_manage" />
          </div>
        </details>
      ) : (
        <>
          <Figs />

          <Steps mailHref={!view.confirm && view.signedIn && view.account?.ok && !view.account.hasLink ? "#mail" : undefined} />

          <WatchFlow />

          {/* 保護者の方むけの動画（見守りの流れ。51秒） */}
          <PvCard id="oya" place="plus_hogosha" />
        </>
      )}

      {/* 設定ページを開いている人・確かめの途中の人には、出さない */}
      {!view.manage && !view.confirm && <MailBox view={view} />}

      {/* 月払い・家族プランが続いている方の設定ページには、出さない（プランの変更・解約は、上の「お支払い」から。申し込みの箱が下にあると、もう一度申し込むように読めた） */}
      {!(view.manage?.plan && !["canceled", "unpaid", "incomplete_expired"].includes(view.manage.status ?? "")) && <Apply view={view} />}

      {/* こまかい説明は、たたんでおく（読みたい人だけ開く） */}
      <section className={box}>
        <h2 className={h2}>くわしく知りたい方へ</h2>
        <details className="mt-2 border-b border-[#D4D2C6] pb-2">
          <summary className={sum}>申し込みなしとの、ちがい（表）</summary>
        {/* せまい画面：行ごとに、2つをならべて書く */}
          <dl className="m-0 mt-3 grid gap-2 sm:hidden">
            {rows.map(([a, b, c]) => (
              <div key={a} className="rounded-[12px] border border-[#D4D2C6] p-3">
                <dt className="text-[13.5px] font-black leading-snug">{a}</dt>
                <dd className="m-0 mt-1.5 grid grid-cols-[6.5em_minmax(0,1fr)] gap-x-2 gap-y-1 text-[13px] leading-relaxed">
                  <span className="font-bold text-[#5A5D73]">申し込みなし</span>
                  <span>{b}</span>
                  <span className="font-bold text-[#1533B8]">{PLUS.name}</span>
                  <span>{c}</span>
                </dd>
              </div>
            ))}
          </dl>
          <div className="mt-3 hidden sm:block">
            <table className="w-full border-collapse text-left text-[13.5px] leading-relaxed">
              <thead>
                <tr>
                  <th className="border-b-2 border-[#15172B] p-2" />
                  <th className="border-b-2 border-[#15172B] p-2 font-black">申し込みなし</th>
                  <th className="border-b-2 border-[#15172B] p-2 font-black">{PLUS.name}（お試し中もふくむ）</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(([a, b, c]) => (
                  <tr key={a}>
                    <th className="w-[34%] border-b border-[#D4D2C6] p-2 align-top font-bold">{a}</th>
                    <td className="w-[28%] border-b border-[#D4D2C6] p-2 align-top">{b}</td>
                    <td className="border-b border-[#D4D2C6] p-2 align-top">{c}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={small}>
            「学習の記録が、その日かぎりになる」のは、{Number(PLUS.wipeFrom.slice(5, 7))}月{Number(PLUS.wipeFrom.slice(8, 10))}日からです。画面の形は、
            <Link href="/learn/myjuku" className="text-[#1533B8]">
              見本のページ
            </Link>
            で見られます（数字は架空です）。
          </p>
        </details>
        {FAQ.map(([q, a]) => (
          <details key={q} className="border-b border-[#D4D2C6] py-2 last:border-b-0">
            <summary className={sum}>{q}</summary>
            <p className="m-0 mt-1.5 text-[13.5px] leading-[1.8] text-[#2A2D45]">{a}</p>
          </details>
        ))}
      </section>

      <p className="m-0 text-[12.5px] leading-relaxed text-[#5A5D73]">
        運営：株式会社ブルースプリング　お問い合わせ：{PLUS.replyTo}　／
        <Link href="/legal/tokushoho" className="text-[#1533B8]">
          特定商取引法に基づく表記
        </Link>
        ・
        <Link href="/legal/terms" className="text-[#1533B8]">
          利用規約
        </Link>
        ・
        <Link href="/legal/privacy" className="text-[#1533B8]">
          プライバシーポリシー
        </Link>
      </p>
    </div>
  );
}
