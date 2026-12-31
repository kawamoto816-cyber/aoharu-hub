"use client";

import { useState } from "react";
import { trackEvent } from "@/lib/analytics";
import { DOW, DOW_ORDER, LENGTHS, MIMAMORI, endHm, hmLabel, isEmail, scheduleLabel, startOptions, type LengthMin, type MimamoriConfig } from "@/lib/station/mimamori";

// アオハル自習室「見守りコース」の、保護者の方の画面の部品（2026-12-28）。
//   MimamoriApply  … お申し込み（お子さんのアカウントでログイン中に、保護者の方が、予定と送り先を決めて、支払いの画面へ）
//   MimamoriManage … 設定ページ（メールのリンクから開く。予定・送り先・報告の停止・解約・カードの変更。鍵はクッキーにあり、画面には持たない）
//   MimamoriResend … お子さんのアカウントの画面から、設定ページのリンクを、保護者の方のアドレスに送り直す
// 決まり（時刻のはば・値段）は lib/station/mimamori.ts。保存と支払いは /api/station/mimamori。
// demo：見本の画面（受付を始める前に、じゅんさんが本番で形を確かめるためのもの。/station/mimamori?mihon=apply・?mihon=manage）。何も送らない。

const yen = (n: number) => n.toLocaleString("ja-JP");
const field = "block w-full rounded-[10px] border-[1.5px] border-[#15172B] bg-white px-3 py-2.5 text-[16px]";
const primary =
  "inline-flex min-h-[52px] w-full items-center justify-center rounded-[14px] bg-[#1533B8] px-6 text-center text-[16px] font-black text-white shadow-[0_4px_0_#0B1F7A] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto";
const secondary =
  "inline-flex min-h-[48px] items-center justify-center rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-4 text-center text-[14.5px] font-black text-[#15172B] disabled:cursor-not-allowed disabled:opacity-50";
const box = "rounded-[16px] border-[1.5px] border-[#15172B] bg-white p-4 sm:p-5";
const errorBox = "m-0 mt-3 rounded-[10px] border border-[#B3261E] bg-[#FDECEA] px-3 py-2 text-[13.5px] font-bold text-[#8C1D18]";
const okBox = "m-0 mt-3 rounded-[10px] border border-[#11643A] bg-[#E7F6EC] px-3 py-2 text-[13.5px] font-bold text-[#11643A]";

async function post(body: Record<string, unknown>): Promise<{ ok: boolean; json: Record<string, unknown> }> {
  try {
    const res = await fetch("/api/station/mimamori", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    const json = (await res.json().catch(() => ({}))) as Record<string, unknown>;
    return { ok: res.ok, json };
  } catch {
    return { ok: false, json: { error: "通信できませんでした。電波のよいところで、もう一度おためしください。" } };
  }
}
const DEMO_NOTE = "見本の画面です。受付を始めるまで、送信・保存はできません。";
const demoBox = "m-0 mb-3 rounded-[10px] border border-dashed border-[#C9A400] bg-[#FFF8D6] px-3 py-2 text-[12.5px] font-bold leading-relaxed text-[#5A4A00]";
const errorOf = (json: Record<string, unknown>) => (typeof json.error === "string" ? json.error : "うまくいきませんでした。少し待って、もう一度おためしください。");

/**
 * 曜日と時刻・1回の長さをえらぶ。
 * アオハル プラスルームの「見守りの設定」（components/plus/ParentWatch.tsx）でも使う。name＝同じページに2つ以上ならべるときの、えらぶ丸の名前。
 */
export function SchedulePicker({ value, onChange, name = "mimamori-length" }: { value: MimamoriConfig; onChange: (c: MimamoriConfig) => void; name?: string }) {
  const options = startOptions(value.length);
  const setLength = (length: LengthMin) => {
    // 長さをのばして、終わりが夜おそくなる曜日は、いちばんおそい時刻にそろえる
    const last = startOptions(length).at(-1)!;
    const days = Object.fromEntries(Object.entries(value.days).map(([d, t]) => [d, t && t > last ? last : t]));
    onChange({ ...value, length, days });
  };
  const toggle = (d: number, on: boolean) => {
    const days = { ...value.days };
    if (on) days[d] = Object.values(value.days)[0] ?? (d === 0 || d === 6 ? "10:00" : "19:00");
    else delete days[d];
    onChange({ ...value, days });
  };
  return (
    <div>
      <fieldset className="m-0 border-0 p-0">
        <legend className="p-0 text-[14.5px] font-black">1回の長さ</legend>
        <div className="mt-1.5 flex flex-wrap gap-2">
          {LENGTHS.map((l) => (
            <label key={l.min} className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border-[1.5px] border-[#15172B] px-4 text-[14.5px] font-black ${value.length === l.min ? "bg-[#FFE45C]" : "bg-white"}`}>
              <input type="radio" name={name} className="h-4 w-4" checked={value.length === l.min} onChange={() => setLength(l.min)} />
              {l.label}
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset className="m-0 mt-4 border-0 p-0">
        <legend className="p-0 text-[14.5px] font-black">自習する曜日と、始める時刻</legend>
        <ul className="m-0 mt-1.5 grid list-none gap-1.5 p-0">
          {DOW_ORDER.map((d) => {
            const on = value.days[d] !== undefined;
            return (
              <li key={d} className={`flex min-h-[48px] items-center gap-3 rounded-[12px] border-[1.5px] px-3 ${on ? "border-[#15172B] bg-[#FFF6C4]" : "border-[#C9C6B8] bg-white"}`}>
                <label className="flex min-h-[44px] flex-none cursor-pointer items-center gap-2 text-[15px] font-black">
                  <input type="checkbox" className="h-5 w-5" checked={on} onChange={(e) => toggle(d, e.target.checked)} />
                  {DOW[d]}曜日
                </label>
                {on ? (
                  <span className="ml-auto flex items-center gap-2 text-[14px]">
                    <select
                      aria-label={`${DOW[d]}曜日の始める時刻`}
                      className="rounded-[8px] border-[1.5px] border-[#15172B] bg-white px-2 py-1.5 text-[16px]"
                      value={value.days[d]}
                      onChange={(e) => onChange({ ...value, days: { ...value.days, [d]: e.target.value } })}
                    >
                      {options.map((t) => (
                        <option key={t} value={t}>
                          {hmLabel(t)}
                        </option>
                      ))}
                    </select>
                    <span className="whitespace-nowrap text-[#4A4D63]">〜{hmLabel(endHm(value.days[d]!, value.length))}</span>
                  </span>
                ) : (
                  <span className="ml-auto text-[13px] text-[#6A6D85]">お休み</span>
                )}
              </li>
            );
          })}
        </ul>
      </fieldset>
    </div>
  );
}

const DEFAULT: MimamoriConfig = { days: { 1: "19:00", 3: "19:00", 5: "19:00" }, length: 60, email: "", paused: false };

/** お申し込み（お子さんのアカウントでログイン中に、保護者の方が使う） */
export function MimamoriApply({ nick, demo = false }: { /** お子さんのニックネーム（決めてあれば） */ nick: string; demo?: boolean }) {
  const [c, setC] = useState<MimamoriConfig>(DEFAULT);
  const [agree, setAgree] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const days = Object.keys(c.days).length;
  const ready = days > 0 && isEmail(c.email.trim()) && agree && !busy;

  const submit = async () => {
    setError("");
    if (demo) {
      setError(DEMO_NOTE);
      return;
    }
    setBusy(true);
    trackEvent("mimamori_apply", { days, length: c.length });
    const r = await post({ action: "apply", config: { ...c, email: c.email.trim() }, agree });
    if (r.ok && typeof r.json.url === "string") {
      window.location.assign(r.json.url);
      return;
    }
    setError(errorOf(r.json));
    setBusy(false);
  };

  return (
    <div className={box}>
      {demo && <p className={demoBox}>{DEMO_NOTE}（受付を始めると、お子さんのアカウントでログインした保護者の方に、この画面が出ます）</p>}
      <h2 className="m-0 text-[19px] font-black">お申し込み</h2>
      <p className="m-0 mt-1 text-[13.5px] leading-relaxed text-[#3A3D55]">
        いまログインしているアカウント{nick ? `（ニックネーム：${nick}）` : ""}の、入室と学習の記録をお届けします。お子さんが使うアカウントかどうかを、お確かめください。
      </p>

      <div className="mt-4">
        <SchedulePicker value={c} onChange={setC} />
      </div>

      <label className="mt-4 block text-[14.5px] font-black" htmlFor="mimamori-email">
        報告の送り先（保護者の方のメールアドレス）
      </label>
      <input
        id="mimamori-email"
        type="email"
        inputMode="email"
        autoComplete="email"
        className={`${field} mt-1.5`}
        placeholder="例：hogosha@example.com"
        value={c.email}
        onChange={(e) => setC({ ...c, email: e.target.value })}
      />
      <p className="m-0 mt-1 text-[12.5px] leading-relaxed text-[#5A5D75]">このアドレスに、申し込みの控えと、設定ページのリンクも届きます。お支払いの画面でも、同じアドレスを使います。</p>

      <div className="mt-4 rounded-[12px] bg-[#EEF1FF] px-3.5 py-3 text-[13.5px] leading-relaxed">
        <p className="m-0 font-black">お申し込みの内容</p>
        <dl className="m-0 mt-1 grid grid-cols-[auto_1fr] gap-x-3 gap-y-0.5">
          <dt className="font-bold">予定</dt>
          <dd className="m-0">{scheduleLabel(c)}</dd>
          <dt className="font-bold">料金</dt>
          <dd className="m-0">月額{yen(MIMAMORI.priceJpy)}円（税込）</dd>
          {/* 期間と、お支払いの方法（2026-12-29：自動で続く契約なので、申し込みの前の画面に、期間と方法も書く） */}
          <dt className="font-bold">期間</dt>
          <dd className="m-0">1か月ごと。解約するまで、毎月自動で更新されます</dd>
          <dt className="font-bold">お支払い</dt>
          <dd className="m-0">きょう1回目。その後は毎月同じ日に、自動でお支払いになります</dd>
          <dt className="font-bold">方法</dt>
          <dd className="m-0">クレジットカードなど（次の画面でえらびます）</dd>
          <dt className="font-bold">始まり</dt>
          <dd className="m-0">お支払いのあと、すぐ（次の予定の時刻から、記録をお届けします）</dd>
          <dt className="font-bold">解約</dt>
          <dd className="m-0">いつでも、設定ページから。お支払いずみの1か月の終わりまで使えます（日割りの返金はありません）</dd>
        </dl>
      </div>

      <label className="mt-3 flex cursor-pointer items-start gap-2.5 text-[14px] font-bold leading-relaxed">
        <input type="checkbox" className="mt-1 h-5 w-5 flex-none" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
        <span>
          保護者（18歳以上）です。上の内容と、
          <a href={`${MIMAMORI.path}/terms`} target="_blank" rel="noopener noreferrer" className="text-[#1533B8] underline">
            見守りコース利用規約
          </a>
          ・
          <a href="/legal/terms" target="_blank" rel="noopener noreferrer" className="text-[#1533B8] underline">
            アオハルOS利用規約
          </a>
          ・
          <a href="/legal/privacy" target="_blank" rel="noopener noreferrer" className="text-[#1533B8] underline">
            プライバシーポリシー
          </a>
          ・
          <a href="/legal/tokushoho" target="_blank" rel="noopener noreferrer" className="text-[#1533B8] underline">
            特定商取引法に基づく表記
          </a>
          を確かめました。人は同席しないこと、教科は教えないことも、確かめました。
        </span>
      </label>

      {error && (
        <p role="alert" className={errorBox}>
          {error}
        </p>
      )}
      <button type="button" className={`${primary} mt-4`} disabled={!ready} onClick={submit}>
        {busy ? "お支払いの画面を開いています…" : "お支払いの画面へ進む"}
      </button>
      {!ready && !busy && <p className="m-0 mt-2 text-[12.5px] text-[#5A5D75]">曜日を1つ以上えらび、メールアドレスを入れて、チェックを入れると進めます。</p>}
    </div>
  );
}

export interface ManageState {
  status: string;
  /** 報告を届けている契約か */
  active: boolean;
  ended: boolean;
  cancelAtPeriodEnd: boolean;
  /** 契約の状態の1行（サーバーで作った文） */
  label: string;
}

/** 保護者の方の設定ページ（メールのリンクから開いたとき） */
export function MimamoriManage({ config, state: st, nick, demo = false }: { config: MimamoriConfig; state: ManageState; nick: string; demo?: boolean }) {
  const [c, setC] = useState<MimamoriConfig>(config);
  const [saved, setSaved] = useState<MimamoriConfig>(config);
  const [busy, setBusy] = useState("");
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [confirmCancel, setConfirmCancel] = useState(false);
  const dirty = JSON.stringify({ ...c, email: c.email.trim() }) !== JSON.stringify(saved);

  const run = async (name: string, body: Record<string, unknown>, done: (json: Record<string, unknown>) => string) => {
    setMsg(null);
    if (demo) {
      setConfirmCancel(false);
      setMsg({ ok: false, text: DEMO_NOTE });
      return;
    }
    setBusy(name);
    const r = await post({ as: "parent", ...body });
    setBusy("");
    if (!r.ok) {
      setMsg({ ok: false, text: errorOf(r.json) });
      return;
    }
    const text = done(r.json);
    if (text) setMsg({ ok: true, text });
  };

  const save = () =>
    run("save", { action: "save", config: { ...c, email: c.email.trim() } }, (json) => {
      const next = (json.config ?? c) as MimamoriConfig;
      setC(next);
      setSaved(next);
      return "保存しました。控えのメールをお送りしました。";
    });
  const pause = (paused: boolean) =>
    run("pause", { action: "save", config: { ...saved, paused } }, (json) => {
      const next = (json.config ?? { ...saved, paused }) as MimamoriConfig;
      setC(next);
      setSaved(next);
      return paused ? "報告を止めました。月額は、解約するまでかかります。" : "報告を再開しました。";
    });
  const cancel = (on: boolean) =>
    run(on ? "cancel" : "resume", { action: on ? "cancel" : "resume" }, () => {
      setConfirmCancel(false);
      // 契約の状態の文は、サーバーが作る。開きなおして、新しい状態を出す
      window.location.reload();
      return "";
    });
  const card = () =>
    run("card", { action: "card" }, (json) => {
      if (typeof json.url === "string") window.location.assign(json.url);
      return "";
    });

  return (
    <div className="grid gap-4">
      {demo && <p className={`${demoBox} !mb-0`}>{DEMO_NOTE}（保護者の方に届くメールのリンクを開くと、この画面が出ます。下の予定と送り先は、見本です）</p>}
      {(st.active || demo) && (
        <div className={`${box} !bg-[#FFF6C4]`}>
          <h2 className="m-0 text-[19px] font-black">図でみる1枚レポート</h2>
          <p className="m-0 mt-1 text-[13.5px] leading-relaxed text-[#3A3D55]">入室と集中の時間・学んだ単元と理解度の目安・学びの地図を、1枚の図で見られます。印刷もできます。</p>
          <a href={demo ? `${MIMAMORI.path}/report?mihon=1` : `${MIMAMORI.path}/report`} onClick={() => trackEvent("mimamori_report_open", { id: demo ? "sample" : "manage" })} className={`${secondary} mt-3 no-underline`}>
            {demo ? "見本のレポートを見る" : "この週のレポートを見る"}
          </a>
        </div>
      )}
      <div className={`${box} ${st.active ? "" : "!bg-[#FFF8D6]"}`}>
        <h2 className="m-0 text-[19px] font-black">ご契約</h2>
        <p className="m-0 mt-1 text-[14.5px] font-bold leading-relaxed">{st.label}</p>
        <p className="m-0 mt-1 text-[13px] leading-relaxed text-[#4A4D63]">
          お子さん：{nick || "（ニックネームは、まだ決まっていません。自由席で、お子さんが決めます）"}
        </p>
        {!st.ended && (
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" className={secondary} disabled={!!busy} onClick={card}>
              {busy === "card" ? "開いています…" : "カードを変える"}
            </button>
            {st.cancelAtPeriodEnd ? (
              <button type="button" className={secondary} disabled={!!busy} onClick={() => cancel(false)}>
                {busy === "resume" ? "手続き中…" : "解約を取り消す"}
              </button>
            ) : (
              <button type="button" className={secondary} disabled={!!busy} onClick={() => setConfirmCancel(true)}>
                解約する
              </button>
            )}
          </div>
        )}
        {confirmCancel && (
          <div className="mt-3 rounded-[12px] border-[1.5px] border-[#15172B] bg-[#FFF6C4] px-3.5 py-3 text-[13.5px] leading-relaxed">
            <p className="m-0 font-black">解約しますか</p>
            <p className="m-0 mt-1">お支払いずみの1か月の終わりまで、これまでどおり報告が届きます。そのあとのお支払いはありません。終わりの日より前なら、取り消せます。</p>
            <div className="mt-2 flex flex-wrap gap-2">
              <button
                type="button"
                className={secondary}
                disabled={!!busy}
                onClick={() => {
                  trackEvent("mimamori_cancel");
                  void cancel(true);
                }}
              >
                {busy === "cancel" ? "手続き中…" : "解約する"}
              </button>
              <button type="button" className={secondary} disabled={!!busy} onClick={() => setConfirmCancel(false)}>
                やめる（解約しない）
              </button>
            </div>
          </div>
        )}
      </div>

      {!st.ended && (
        <div className={box}>
          <h2 className="m-0 text-[19px] font-black">自習の予定と、報告の送り先</h2>
          <p className="m-0 mt-1 text-[13.5px] leading-relaxed text-[#3A3D55]">いまの予定：{scheduleLabel(saved)}</p>
          <div className="mt-4">
            <SchedulePicker value={c} onChange={setC} />
          </div>
          <label className="mt-4 block text-[14.5px] font-black" htmlFor="mimamori-email-m">
            報告の送り先（保護者の方のメールアドレス）
          </label>
          <input id="mimamori-email-m" type="email" inputMode="email" autoComplete="email" className={`${field} mt-1.5`} value={c.email} onChange={(e) => setC({ ...c, email: e.target.value })} />
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <button type="button" className={primary} disabled={!dirty || !!busy} onClick={save}>
              {busy === "save" ? "保存しています…" : "この内容で保存する"}
            </button>
            {dirty && <span className="text-[12.5px] font-bold text-[#8C1D18]">まだ保存していません</span>}
          </div>

          <div className="mt-5 border-t border-[#C9C6B8] pt-4">
            <h3 className="m-0 text-[15.5px] font-black">報告を止める</h3>
            <p className="m-0 mt-1 text-[13.5px] leading-relaxed text-[#3A3D55]">
              旅行や行事で、しばらく自習をしないときに。止めているあいだは、未着のお知らせ・当日の報告・週の報告は届きません。月額は、解約するまでかかります。
            </p>
            <button type="button" className={`${secondary} mt-2`} disabled={!!busy || dirty} onClick={() => pause(!saved.paused)}>
              {busy === "pause" ? "手続き中…" : saved.paused ? "報告を再開する" : "報告を止める"}
            </button>
            {saved.paused && <span className="ml-2 text-[13px] font-black text-[#8C1D18]">いまは、止めています</span>}
          </div>
        </div>
      )}

      {msg && (
        <p role={msg.ok ? "status" : "alert"} className={msg.ok ? okBox : errorBox}>
          {msg.text}
        </p>
      )}

      <p className="m-0 text-[12.5px] leading-relaxed text-[#5A5D75]">
        この設定ページは、メールのリンクを開いてから2時間、この端末でひらけます。ご家族で同じ端末を使うときは、終わったら閉じてください。
        <button
          type="button"
          className="ml-1 font-black text-[#1533B8] underline"
          disabled={!!busy}
          onClick={() =>
            run("close", { action: "close" }, () => {
              window.location.assign(MIMAMORI.path);
              return "";
            })
          }
        >
          設定ページを閉じる
        </button>
      </p>
    </div>
  );
}

/** お子さんのアカウントの画面から、設定ページのリンクを、保護者の方のアドレスに送り直す */
export function MimamoriResend() {
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const send = async () => {
    setMsg(null);
    setBusy(true);
    const r = await post({ action: "resend" });
    setBusy(false);
    setMsg(r.ok ? { ok: true, text: "お送りしました。保護者の方のメールをご確認ください。" } : { ok: false, text: errorOf(r.json) });
  };
  return (
    <div>
      <button type="button" className={secondary} disabled={busy} onClick={send}>
        {busy ? "送っています…" : "設定ページのリンクを、保護者の方のメールに送り直す"}
      </button>
      {msg && (
        <p role={msg.ok ? "status" : "alert"} className={msg.ok ? okBox : errorBox}>
          {msg.text}
        </p>
      )}
    </div>
  );
}
