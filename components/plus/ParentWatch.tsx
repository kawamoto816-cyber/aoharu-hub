"use client";

import { useState } from "react";
import { SchedulePicker } from "@/components/station/Mimamori";
import { PLUS } from "@/lib/plus/config";
import { WATCH, hasPlan, toConfig, watchLabel, watchTellKid, type WatchConfig, type WatchRecent } from "@/lib/plus/watch";
import { KidHow, MailSamples, WatchLine } from "./ParentIntro";

// アオハル プラスルームの、保護者の方の設定ページに出す「見守りの設定」（決まりは lib/plus/watch.ts）。
// お子さんごとに、自習の曜日と時刻・1回の長さを決める。決めなければ、何も届かない。
// 設定を変えられるのは、メールのリンクから設定ページを開いた人だけ（鍵はクッキーにあり、画面には持たない。アカウントのIDも、画面には出さない）。
// 書くのは、事実だけ（人は同席しない・点数は届かない）。成績や合格について、約束する言葉は書かない。

export interface WatchKid {
  /** ニックネーム（決めていなければ空） */
  nick: string;
  config: WatchConfig;
  /** さいきん7日の予定と入室（新しい日が上） */
  recent?: WatchRecent[];
}

/** さいきんの記録（メールを開かなくても、設定ページで、入室したかがわかるように。2026-12-31） */
function Recent({ rows }: { rows: WatchRecent[] }) {
  if (!rows.length) return null;
  return (
    <div className="mt-3 rounded-[10px] bg-[#F7F6F1] p-3">
      <p className="m-0 text-[13px] font-black">さいきんの記録（7日ぶん）</p>
      <ul className="m-0 mt-1.5 grid list-none gap-1 p-0">
        {rows.map((r) => (
          <li key={`${r.day}-${r.span}`} className="flex flex-wrap items-baseline gap-x-2 text-[13.5px] leading-relaxed">
            <span className="font-bold tabular-nums">
              {r.day} {r.span}
            </span>
            {r.state === "in" ? (
              <span className="font-black text-[#11643A]">✓ 入室 {r.enter}</span>
            ) : r.state === "soon" ? (
              <span className="font-bold text-[#3A3D55]">これから（まだ入室していません）</span>
            ) : (
              <span className="font-black text-[#B3261E]">入室の記録なし</span>
            )}
          </li>
        ))}
      </ul>
      <p className="m-0 mt-1.5 text-[12px] leading-relaxed text-[#5A5D73]">入室は、予定の{WATCH.earlyMin}分前から、予定の終わりまでに、お子さんが自習室で「集中をはじめる」を押したときに、記録されます。</p>
    </div>
  );
}

const sub = "inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-4 text-[14px] font-black text-[#15172B] no-underline disabled:opacity-50";
const main = "inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-[12px] border-[1.5px] border-[#15172B] bg-[#1533B8] px-5 text-[14px] font-black text-white no-underline disabled:opacity-50";
/** はじめて決めるときの見本（月・水・金の19時から60分） */
const FIRST: WatchConfig = { days: { 1: "19:00", 3: "19:00", 5: "19:00" }, length: 60, paused: false };

async function save(kid: number, config: WatchConfig): Promise<{ ok: boolean; data: Record<string, unknown> }> {
  try {
    const res = await fetch("/api/plus/pay", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ as: "parent", action: "watch", kid, config }) });
    return { ok: res.ok, data: (await res.json().catch(() => ({}))) as Record<string, unknown> };
  } catch {
    return { ok: false, data: { error: "通信できませんでした。電波のよいところで、もう一度おためしください。" } };
  }
}

/** きょうの予定の始まりを、もうすぎているか（保存したときの案内に使う。日本時間） */
function todayPassed(c: WatchConfig): boolean {
  const j = new Date(Date.now() + 9 * 3_600_000);
  const hm = c.days[j.getUTCDay()];
  return !!hm && !c.paused && hm <= j.toISOString().slice(11, 16);
}

/** お子さんに伝える文（予定が動いているときだけ）。コピーして、LINE などで送れるように */
function TellKid({ config }: { config: WatchConfig }) {
  const [copied, setCopied] = useState<"" | "ok" | "ng">("");
  const text = watchTellKid(config);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied("ok");
    } catch {
      // コピーできない環境では、下の文を長押しして、えらんでもらう
      setCopied("ng");
    }
  };
  return (
    <div className="mt-3 rounded-[10px] bg-[#F4F8FF] p-3">
      <p className="m-0 text-[13px] font-black">お子さんに、伝えましょう</p>
      <p className="m-0 mt-0.5 text-[12px] leading-relaxed text-[#5A5D73]">予定は、お子さんの画面（{PLUS.name}の部屋のいちばん上）にも出ます。下の文を、コピーして送れます。</p>
      <pre className="m-0 mt-2 select-all overflow-x-auto whitespace-pre-wrap rounded-[8px] border border-[#C9CCE0] bg-white p-2.5 font-sans text-[13px] leading-[1.7] text-[#15172B]">{text}</pre>
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <button type="button" onClick={copy} className={sub}>
          この文をコピーする
        </button>
        {copied && (
          <span role="status" className={`text-[13px] font-bold ${copied === "ok" ? "text-[#11643A]" : "text-[#B3261E]"}`}>
            {copied === "ok" ? "コピーしました。LINE やメールに、はりつけて送れます。" : "コピーできませんでした。上の文を長押しして、えらんでください。"}
          </span>
        )}
      </div>
    </div>
  );
}

function Kid({ index, total, kid }: { index: number; total: number; kid: WatchKid }) {
  const [saved, setSaved] = useState<WatchConfig>(kid.config);
  const [draft, setDraft] = useState<WatchConfig | null>(null);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<{ ok: boolean; text: string } | null>(null);
  const name = kid.nick ? `${kid.nick}さん` : total > 1 ? `お子さん（${index + 1}人目）` : "お子さん";
  const put = async (c: WatchConfig, done: string) => {
    setBusy(true);
    setNote(null);
    const r = await save(index, c);
    setBusy(false);
    if (!r.ok) return setNote({ ok: false, text: typeof r.data.error === "string" ? r.data.error : "うまくいきませんでした。少し待って、もう一度おためしください。" });
    setSaved((r.data.config as WatchConfig | undefined) ?? c);
    setDraft(null);
    setNote({ ok: true, text: done });
  };
  const planned = hasPlan(saved);
  return (
    <li className="list-none rounded-[12px] border border-[#C9CCE0] bg-white p-3">
      <p className="m-0 text-[14.5px] font-black">{name}</p>
      <p className="m-0 mt-1 text-[14px] leading-relaxed">
        自習の予定：{watchLabel(saved)}
        {planned && saved.paused ? "（お知らせは、止めています）" : ""}
      </p>
      {draft ? (
        <div className="mt-3">
          <SchedulePicker name={`watch-length-${index}`} value={toConfig(draft)} onChange={(c) => setDraft({ days: c.days, length: c.length, paused: draft.paused })} />
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" disabled={busy} onClick={() => put(draft, hasPlan(draft) ? `保存しました。控えのメールをお送りしました。${todayPassed(draft) ? "きょうの分は、始まりの時刻をすぎているので、数えません（次の予定から、お知らせします）。" : ""}` : "予定をなくしました。お知らせは、届きません。")} className={main}>
              {busy ? "お待ちください…" : "この予定で保存する"}
            </button>
            <button type="button" disabled={busy} onClick={() => setDraft(null)} className={sub}>
              やめる
            </button>
          </div>
          <p className="m-0 mt-2 text-[12.5px] leading-relaxed text-[#5A5D73]">
            時刻は、朝{Number(WATCH.earliest.slice(0, 2))}時から、{WATCH.latestEnd.replace(/^0/, "")}に終わるところまで、えらべます。曜日のチェックをぜんぶ外して保存すると、予定がなくなり、お知らせは届きません。
          </p>
        </div>
      ) : (
        <div className="mt-2 flex flex-wrap gap-2">
          <button type="button" disabled={busy} onClick={() => { setNote(null); setDraft(planned ? saved : FIRST); }} className={sub}>
            {planned ? "予定を変える" : "予定を決める"}
          </button>
          {planned && (
            <button type="button" disabled={busy} onClick={() => put({ ...saved, paused: !saved.paused }, saved.paused ? "お知らせを、再開しました。" : "お知らせを、止めました。予定は、残してあります。")} className={sub}>
              {saved.paused ? "お知らせを再開する" : "お知らせを止める"}
            </button>
          )}
        </div>
      )}
      {note && <p className={`m-0 mt-2 text-[13.5px] font-bold ${note.ok ? "text-[#11643A]" : "text-[#B3261E]"}`}>{note.text}</p>}
      {!draft && <Recent rows={kid.recent ?? []} />}
      {/* 予定が動いているとき：お子さんに伝える文（予定を決めても、お子さんが知らなければ、入室は起きない） */}
      {!draft && planned && !saved.paused && <TellKid config={saved} />}
    </li>
  );
}

export function ParentWatch({ kids }: { kids: WatchKid[] }) {
  if (!kids.length) return null;
  return (
    <div className="mt-3 rounded-[12px] border border-[#C9CCE0] bg-white p-3" aria-live="polite">
      <h3 className="m-0 text-[15.5px] font-black">見守りの設定</h3>
      <p className="m-0 mt-1 text-[13.5px] leading-relaxed text-[#2A2D45]">決めた曜日と時刻に、お子さんが自習室に入ったかを、メールでお知らせします。予定を決めなければ、何も届きません。</p>
      {/* 1回の流れ（19:00 から 60分の例）を、時計の線で */}
      <div className="mt-3 rounded-[12px] bg-[#F4F8FF] px-3 py-3">
        <WatchLine />
      </div>
      <ul className="m-0 mt-3 grid gap-2 p-0">
        {kids.map((k, i) => (
          <Kid key={i} index={i} total={kids.length} kid={k} />
        ))}
      </ul>
      {/* お子さんがすること（保護者の方が、お子さんに伝えられるように） */}
      <KidHow className="mt-3" />
      <details className="mt-3">
        <summary className="cursor-pointer text-[13.5px] font-black text-[#1533B8]">くわしい説明（届くもの・お子さんにしていただくこと）</summary>
        <ul className="m-0 mt-2 grid list-disc gap-1 pl-5 text-[13.5px] leading-relaxed text-[#2A2D45]">
          <li>未着のお知らせ：予定の時刻から{WATCH.lateMin}分たっても、入室がないとき</li>
          <li>入室のお知らせ：未着のお知らせのあとに、入室があったとき（数分のうちに）</li>
          <li>当日の報告：予定の終わりの{WATCH.reportAfterMin}分後（入室の時刻・集中した時間・解いた問題の数・単元の名前）</li>
          <li>週のまとめ（月曜の朝）に、「予定◯回のうち、◯回に入室」の1行が入ります</li>
        </ul>
        <p className="m-0 mt-2 text-[12.5px] leading-relaxed text-[#5A5D73]">
          点数や、お子さんが書いた文は、入りません。人は同席しません（教科を教える先生は、いません）。お知らせは、5分ごとの確認で送るため、数分おくれることがあります。
        </p>
        <div className="mt-2 rounded-[10px] bg-[#F7F6F1] p-3 text-[13px] leading-relaxed text-[#2A2D45]">
          <p className="m-0 font-black">お子さんにしていただくこと</p>
          <p className="m-0 mt-1">
            予定の時刻に、自由席（{PLUS.site.replace("https://", "")}/station/room）をひらき、{PLUS.name}と同じアカウントでログインして、集中を始めます。予定の{WATCH.earlyMin}分前から、予定の終わりまでに始めると、入室と数えます。ニックネームは、決めなくても記録されます（決めるときは、本名・学校名を入れないでください。ほかの人に見える名前です）。
          </p>
          <p className="m-0 mt-1.5">予定は、お子さんと相談して決めてください。お子さんの画面（{PLUS.name}の部屋のいちばん上と、自由席）にも、同じ予定と、何が届くかが出ます。</p>
        </div>
      </details>
      <MailSamples />
    </div>
  );
}
