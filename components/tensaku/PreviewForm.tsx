"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { SmartSignUpButton } from "@/components/SmartSignUpButton";
import { trackEvent } from "@/lib/analytics";
import { learnIdFromLocation, markDone } from "@/lib/learn/progress";
import { SeasonPassOffer } from "@/components/billing/SeasonPassOffer";
import { VoiceForm } from "@/components/voices/VoiceForm";
import { TicketBuyButton } from "@/components/billing/TicketBuyButton";
import { ProQuickButton } from "@/components/billing/ProQuickButton";
import { DeadlineNote } from "@/components/tensaku/DeadlineNote";

// /tensaku の添削フォーム。
//   未登録: 貼る → 指摘が3つ返る (お試し) → 全文の添削は無料登録で
//   登録済み: このページのまま全文添削 (点数・観点別・すべての指摘・次に直すこと)。テンサクンと同じ回数枠 (無料は月2本)
// テンサクン本体はスマホで画面がはみ出すため、スマホで来た人が登録後も止まらないよう、ここで最後まで受けられるようにした。
// 書いた文章は、登録の画面を挟んでも消えないように、このタブの sessionStorage にだけ一時保存する (サーバーには保存しない)。

export type Kind = "shibo" | "shoronbun" | "jiko";
const KIND_LABEL: Record<Kind, string> = { shibo: "志望理由書", shoronbun: "小論文", jiko: "自己推薦書・自己PR" };
const MIN = 80;
const PREVIEW_MAX = 1200; // lib/tensaku/preview.ts の MAX_CHARS と同じ
const FULL_MAX = 2000;
const TASK_MAX = 600; // lib/tensaku/preview.ts の TASK_MAX_CHARS と同じ
const DRAFT_KEY = "tensaku_draft_v1";

interface Point {
  quote: string;
  problem: string;
  hint: string;
}
interface PreviewResult {
  summary: string;
  points: Point[];
}
interface FullResult {
  total: number;
  summary: string;
  criteria: { name: string; score: number; comment: string }[];
  points: Point[];
  nextStep: string;
  /** 無料の2本目から：見せていない残りの指摘の数 */
  lockedPoints?: number;
}
interface Status {
  signedIn: boolean;
  unlimited?: boolean;
  remaining?: number | null;
  quota?: number;
  /** 1通分（300円）で買った、残りの添削の回数 */
  tickets?: number;
}

const ERR: Record<string, string> = {
  too_short: `もう少し長く貼ってください（${MIN}字以上）。`,
  too_long_preview: `お試しは${PREVIEW_MAX}字までです。無料登録すると${FULL_MAX}字まで全文を添削できます。`,
  too_long: `${FULL_MAX}字までにしてください。`,
  limit_ip: "お試しは1日3回までです。無料登録すると、このページで全文を添削できます（月2本まで無料）。",
  limit_daily: "本日のお試し枠が埋まりました。無料登録すると、このページで全文を添削できます。",
  not_configured: "添削は準備中です。少し時間をおいてお試しください。",
  quota_exceeded: "今月の無料添削（2本）を使い切りました。来月1日にまた使えます。今すぐ続けるなら、受験シーズンパスかProで回数の制限なく添削できます。",
  payment_issue: "お支払いの確認が取れていないため、添削を一時停止しています。登録メールのご案内をご確認ください。",
  no_plan: "このプランでは使えない機能です。",
  unauthenticated: "ログインが切れました。もう一度ログインしてください。",
  failed: "うまく添削できませんでした。少し時間をおいてもう一度お試しください（回数には数えていません）。",
};

// 前回の全文添削の点数（書き直して点の上がり方を見せるため）。端末ごと・種類ごと。60日より古いものは使わない。
const LAST_SCORE_KEY = "aoharu_tensaku_last_score";
type LastScore = { total: number; criteria: Record<string, number>; at: number };
function readLastScore(kind: Kind): LastScore | null {
  try {
    const all = JSON.parse(localStorage.getItem(LAST_SCORE_KEY) || "{}") as Record<string, LastScore>;
    const v = all[kind];
    if (!v || typeof v.total !== "number" || Date.now() - v.at > 60 * 86_400_000) return null;
    return v;
  } catch {
    return null;
  }
}
function saveLastScore(kind: Kind, r: FullResult) {
  try {
    const all = JSON.parse(localStorage.getItem(LAST_SCORE_KEY) || "{}") as Record<string, LastScore>;
    all[kind] = { total: r.total, criteria: Object.fromEntries(r.criteria.map((c) => [c.name, c.score])), at: Date.now() };
    localStorage.setItem(LAST_SCORE_KEY, JSON.stringify(all));
  } catch {
    /* 保存できなくても添削の結果はそのまま見せる */
  }
}

function readDraft(): { kind?: Kind; target?: string; task?: string; text?: string } {
  try {
    return JSON.parse(sessionStorage.getItem(DRAFT_KEY) ?? "{}");
  } catch {
    return {};
  }
}

function PointList({ points, handFont }: { points: Point[]; handFont: string }) {
  return (
    <ol className="m-0 mt-4 flex list-none flex-col gap-4 p-0">
      {points.map((p, i) => (
        <li key={i} className="rounded-xl bg-[#F7F6F1] p-4">
          <div className="flex items-start gap-2.5">
            <span className="flex h-6 w-6 flex-none items-center justify-center rounded-full bg-[#D9341F] text-xs font-bold text-white">{i + 1}</span>
            <div className="min-w-0">
              {p.quote && (
                <p className="m-0 text-sm text-[#3A3D55]">
                  「<span className="underline decoration-[#D9341F] decoration-wavy decoration-2 underline-offset-4">{p.quote}</span>」
                </p>
              )}
              <p className={`${handFont} mb-0 mt-2 text-[15px] leading-[1.75] text-[#D9341F]`}>{p.problem}</p>
              {p.hint && (
                <p className="mb-0 mt-2 text-sm leading-[1.75] text-[#15172B]">
                  <span className="font-bold">直す方向：</span>
                  {p.hint}
                </p>
              )}
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function PreviewForm({ handFont, initialKind = "shibo" }: { handFont: string; initialKind?: Kind }) {
  const [kind, setKind] = useState<Kind>(initialKind);
  const [target, setTarget] = useState("");
  const [task, setTask] = useState("");
  const [text, setText] = useState("");
  const [loading, setLoading] = useState<null | "preview" | "full">(null);
  const [error, setError] = useState<string | null>(null);
  // お試しの回数上限や字数オーバーで止まった人に、その場で無料登録の入口を出すため
  const [errorCode, setErrorCode] = useState<string | null>(null);
  const [preview, setPreview] = useState<PreviewResult | null>(null);
  const [full, setFull] = useState<FullResult | null>(null);
  const [prev, setPrev] = useState<LastScore | null>(null);
  const [status, setStatus] = useState<Status | null>(null);
  // 「まなぶ」のカードから来たとき (?learn=<カードid>)、添削の結果が出たらそのカードを「習得」にする
  const [learnId, setLearnId] = useState<string | null>(null);
  const topRef = useRef<HTMLDivElement>(null);

  // 登録の画面から戻ってきたときに、書いた文章を戻す
  useEffect(() => {
    const d = readDraft();
    /* eslint-disable react-hooks/set-state-in-effect -- 初回だけ sessionStorage から復元する */
    if (d.text) setText(d.text);
    if (d.target) setTarget(d.target);
    if (d.task) setTask(d.task);
    if (d.kind && d.kind in KIND_LABEL) setKind(d.kind);
    setLearnId(learnIdFromLocation());
    /* eslint-enable react-hooks/set-state-in-effect */
    fetch("/api/tensaku/full", { cache: "no-store" })
      .then((r) => r.json())
      .then((s: Status) => setStatus(s))
      .catch(() => setStatus({ signedIn: false }));
  }, []);

  useEffect(() => {
    try {
      sessionStorage.setItem(DRAFT_KEY, JSON.stringify({ kind, target, task, text }));
    } catch {
      /* 保存できない環境では何もしない */
    }
  }, [kind, target, task, text]);

  const len = text.trim().length;
  const signedIn = Boolean(status?.signedIn);
  const tickets = status?.tickets ?? 0;
  const outOfQuota = signedIn && !status?.unlimited && status?.remaining === 0 && tickets === 0;
  const max = signedIn ? FULL_MAX : PREVIEW_MAX;
  const returnUrl = `/tensaku?kind=${kind}`;

  // 送信前に止めた回も数える (どこで離脱しているかを広告の結果と突き合わせるため)
  function block(code: "too_short" | "too_long_preview") {
    setError(ERR[code]);
    setErrorCode(code);
    trackEvent("tensaku_preview_blocked", { kind, reason: code, length: len });
  }

  async function runPreview() {
    setError(null);
    setErrorCode(null);
    setPreview(null);
    setFull(null);
    if (len < MIN) return block("too_short");
    if (len > PREVIEW_MAX) return block("too_long_preview");
    setLoading("preview");
    trackEvent("tensaku_preview_submit", { kind, length: len });
    try {
      const res = await fetch("/api/tensaku/preview", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind, target, task, text }),
      });
      const json = await res.json();
      if (!res.ok) {
        const code = String(json.error ?? res.status);
        setError(ERR[code] ?? ERR.failed);
        setErrorCode(code);
        trackEvent("tensaku_preview_error", { kind, reason: code });
        // GA4 の標準レポートで理由まで見られるよう、回数上限とそれ以外を別のイベント名でも送る
        trackEvent(code === "limit_ip" || code === "limit_daily" ? "tensaku_preview_limit" : "tensaku_preview_fail", { kind, reason: code });
      } else {
        setPreview(json as PreviewResult);
        trackEvent("tensaku_preview_result", { kind });
        if (learnId) {
          markDone(learnId);
          trackEvent("learn_card_done", { card: learnId });
        }
      }
    } catch {
      setError(ERR.failed);
      setErrorCode("network");
      trackEvent("tensaku_preview_fail", { kind, reason: "network" });
    } finally {
      setLoading(null);
    }
  }

  async function runFull() {
    setError(null);
    setErrorCode(null);
    setPreview(null);
    setFull(null);
    if (len < MIN) return setError(ERR.too_short);
    if (len > FULL_MAX) return setError(ERR.too_long);
    setLoading("full");
    trackEvent("tensaku_full_submit", { kind, length: len });
    try {
      const res = await fetch("/api/tensaku/full", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind, target, task, text }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(ERR[json.error as string] ?? ERR.failed);
        trackEvent("tensaku_full_error", { reason: String(json.error ?? res.status) });
        if (json.error === "quota_exceeded") setStatus((s) => (s ? { ...s, remaining: 0 } : s));
      } else {
        const r = json as FullResult;
        const last = readLastScore(kind);
        setPrev(last);
        saveLastScore(kind, r);
        setFull(r);
        trackEvent("tensaku_full_result", { kind, total: r.total });
        if (last) trackEvent("tensaku_full_rescore", { kind, total: r.total, delta: r.total - last.total });
        if (learnId) {
          markDone(learnId);
          trackEvent("learn_card_done", { card: learnId });
        }
        setStatus((s) =>
          s && !s.unlimited && typeof s.remaining === "number"
            ? s.remaining > 0
              ? { ...s, remaining: s.remaining - 1 }
              : { ...s, tickets: Math.max(0, (s.tickets ?? 0) - 1) }
            : s,
        );
      }
    } catch {
      setError(ERR.failed);
    } finally {
      setLoading(null);
    }
  }

  return (
    <div ref={topRef} id="form" className="scroll-mt-6 rounded-[18px] border-[1.5px] border-[#15172B] bg-white p-5 shadow-[6px_6px_0_#15172B] sm:p-7">
      <div role="group" aria-label="書類の種類" className="flex flex-wrap gap-2">
        {(Object.keys(KIND_LABEL) as Kind[]).map((k) => (
          <button
            key={k}
            type="button"
            aria-pressed={kind === k}
            onClick={() => setKind(k)}
            className={`min-h-[40px] rounded-full border-[1.5px] border-[#15172B] px-4 text-sm font-bold ${kind === k ? "bg-[#15172B] text-white" : "bg-white text-[#15172B]"}`}
          >
            {KIND_LABEL[k]}
          </button>
        ))}
      </div>

      <label className="mt-5 block text-sm font-bold" htmlFor="tensaku-target">
        志望先（任意）
      </label>
      <input
        id="tensaku-target"
        value={target}
        onChange={(e) => setTarget(e.target.value)}
        maxLength={60}
        placeholder="例: 同志社大学 社会学部"
        className="mt-2 w-full rounded-xl border-[1.5px] border-[#C9C7BC] px-4 py-3 text-base outline-none focus:border-[#1533B8]"
      />
      <DeadlineNote target={target} />

      {/* 課題・設問（2026-12-04）。小論文で課題の条件を読まずに指摘してしまうことがあったので、志望先とは別の欄にした */}
      <label className="mt-5 block text-sm font-bold" htmlFor="tensaku-task">
        {kind === "shoronbun" ? "課題文・設問（できるだけ写してください）" : "設問・書く条件（任意）"}
      </label>
      <textarea
        id="tensaku-task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        maxLength={TASK_MAX}
        rows={kind === "shoronbun" ? 4 : 2}
        placeholder={
          kind === "shoronbun"
            ? "例: 子どものスマートフォンの使いすぎについて、家庭としておこなえる取り組みのなかで、あなたが効果的だと考えるものを挙げ、800字以内で論じなさい。"
            : "例: 本学で学びたいことと、卒業後の目標を800字以内で書きなさい。"
        }
        className="mt-2 w-full resize-y rounded-xl border-[1.5px] border-[#C9C7BC] px-4 py-3 text-base leading-[1.8] outline-none focus:border-[#1533B8]"
      />
      <p className="m-0 mt-1 text-xs text-[#5A5D73]">
        {kind === "shoronbun"
          ? "課題の条件（「家庭で」「地域で」など）をAIが読んだうえで添削します。課題がないと、条件どおりに書いたところを「範囲が狭い」と読みちがえることがあります。"
          : "書く条件があれば、それにそって添削します。"}
      </p>

      <label className="mt-5 block text-sm font-bold" htmlFor="tensaku-text">
        文章を書く・貼る（{MIN}〜{max}字）
      </label>
      <textarea
        id="tensaku-text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={9}
        placeholder="ここに直接書いても、書いたものを貼っても大丈夫です。書きかけや短い文章でも、指摘が返ってきます。名前や学校名は入れずに書いてください。"
        className="mt-2 w-full resize-y rounded-xl border-[1.5px] border-[#C9C7BC] px-4 py-3 text-base leading-[1.9] outline-none focus:border-[#1533B8]"
      />
      <div className="mt-1 flex justify-between text-xs text-[#5A5D73]">
        <span>入力した文章はアオハルOSに保存しません。</span>
        <span className={len > max ? "font-bold text-[#D9341F]" : ""}>
          {len} / {max}字
        </span>
      </div>

      {signedIn && !outOfQuota ? (
        <>
          <button
            type="button"
            onClick={runFull}
            disabled={loading !== null}
            className="mt-5 flex min-h-[56px] w-full items-center justify-center rounded-[14px] bg-[#1533B8] text-[17px] font-bold text-white shadow-[0_4px_0_#0B1F7A] disabled:opacity-60"
          >
            {loading === "full" ? "採点しています…（30秒ほど）" : "全文を添削して採点する"}
          </button>
          <p className="mb-0 mt-2 text-center text-xs text-[#5A5D73]">
            {status?.unlimited
              ? "Proプラン：回数の制限なし"
              : status?.remaining === 0 && tickets > 0
                ? `1通分の添削 あと${tickets}回`
                : typeof status?.remaining === "number"
                  ? `今月の無料添削 あと${status.remaining}本${tickets > 0 ? `（ほかに1通分の添削 ${tickets}回）` : ""}`
                  : "無料プランは月2本まで"}
          </p>
          {!status?.unlimited && status?.remaining === 1 && !full && (
            <p className="mb-0 mt-1 text-center text-xs">
              <a href="/season?from=tensaku_last1" className="font-bold text-[#1533B8] underline">
                出願まで何度も直すなら：受験シーズンパス
              </a>
            </p>
          )}
        </>
      ) : (
        <>
          <button
            type="button"
            onClick={runPreview}
            disabled={loading !== null}
            className="mt-5 flex min-h-[56px] w-full items-center justify-center rounded-[14px] bg-[#1533B8] text-[17px] font-bold text-white shadow-[0_4px_0_#0B1F7A] disabled:opacity-60"
          >
            {loading === "preview" ? "赤ペンを入れています…（20秒ほど）" : "無料で3つ指摘してもらう"}
          </button>
          <p className="mb-0 mt-2 text-center text-xs text-[#5A5D73]">{signedIn ? "お試しは1日3回まで（回数に数えません）" : "登録なし・1日3回まで"}</p>
        </>
      )}

      {outOfQuota && <TicketBuyButton location="tensaku_quota" className="mt-5" />}

      {outOfQuota && (
        <SeasonPassOffer
          location="tensaku_quota"
          lead="今月の無料添削（2本）を使い切りました。来月1日にまた2本使えます。出願や面接が近いなら、直すたびに何度でも添削できます。"
        />
      )}

      {error && (
        <p role="alert" className="mb-0 mt-5 rounded-xl bg-[#FFF1EE] px-4 py-3 text-sm font-bold text-[#B42318]">
          {error}
        </p>
      )}

      {error && !signedIn && (errorCode === "limit_ip" || errorCode === "limit_daily" || errorCode === "too_long_preview") && (
        <>
          <SmartSignUpButton
            analyticsLocation={`tensaku_${errorCode}`}
            redirectUrl={returnUrl}
            className="mt-4 flex min-h-[56px] w-full items-center justify-center rounded-[14px] bg-[#FFE45C] text-[17px] font-black text-[#15172B] shadow-[0_4px_0_#15172B]"
          >
            無料登録して、このまま全文を添削してもらう
          </SmartSignUpButton>
          <p className="mb-0 mt-2 text-center text-xs text-[#5A5D73]">登録だけ・カード不要・月2本まで無料。書いた文章は消えません</p>
        </>
      )}

      {learnId && (preview || full) && (
        <Link href={`/learn/${learnId.split("-")[0]}`} className="mt-5 flex min-h-[48px] items-center justify-center rounded-xl border-[1.5px] border-[#1533B8] bg-[#E6EAFB] text-sm font-black text-[#1533B8] no-underline">
          スキル盤のマスが青く光りました。カードにもどる →
        </Link>
      )}

      {preview && (
        <div className="mt-7 border-t border-[#E4E2D8] pt-6" aria-live="polite">
          <p className="m-0 text-xs font-bold text-[#D9341F]">赤ペン先生からの3つの指摘</p>
          {preview.summary && <p className="mb-0 mt-2 text-[15px] font-bold leading-[1.8]">{preview.summary}</p>}
          <PointList points={preview.points} handFont={handFont} />

          {!signedIn && (
            <>
              <div className="relative mt-5 overflow-hidden rounded-xl border-[1.5px] border-dashed border-[#9A9CB0] p-4">
                <div aria-hidden="true" className="select-none blur-[3px]">
                  <p className="m-0 text-sm font-bold">総合点 ●● / 100　結論 ●　具体性 ●　大学との接続 ●</p>
                  <p className="mb-0 mt-2 text-sm">改善のポイント：●●●●●●●●●●●●●●●●●●●●</p>
                  <p className="mb-0 mt-2 text-sm">そのほかの指摘 ●件……</p>
                </div>
                <p className="m-0 mt-3 text-center text-sm font-bold">点数・すべての指摘・次に直すことは、無料登録するとこのページで見られます</p>
              </div>
              <SmartSignUpButton
                analyticsLocation="tensaku_result"
                redirectUrl={returnUrl}
                className="mt-4 flex min-h-[56px] w-full items-center justify-center rounded-[14px] bg-[#FFE45C] text-[17px] font-black text-[#15172B] shadow-[0_4px_0_#15172B]"
              >
                無料登録して、全文を添削してもらう
              </SmartSignUpButton>
              <p className="mb-0 mt-2 text-center text-xs text-[#5A5D73]">登録だけ・カード不要・月2本まで無料。書いた文章は消えません</p>
            </>
          )}
        </div>
      )}

      {full && (
        <div className="mt-7 border-t border-[#E4E2D8] pt-6" aria-live="polite">
          <div className="flex items-end gap-3">
            <p className="m-0 text-[48px] font-black leading-none text-[#1533B8]">{full.total}</p>
            <p className="m-0 pb-1 text-sm font-bold text-[#5A5D73]">/ 100点</p>
          </div>
          {prev && (
            <p
              className={`mb-0 mt-3 inline-block rounded-full px-3 py-1 text-sm font-black ${
                full.total > prev.total ? "bg-[#E7F6EC] text-[#1B7F3B]" : "bg-[#EEEDE7] text-[#3A3D55]"
              }`}
            >
              前回 {prev.total}点 → 今回 {full.total}点
              {full.total > prev.total ? `（+${full.total - prev.total}点）` : full.total < prev.total ? `（${full.total - prev.total}点）` : "（同じ点）"}
            </p>
          )}
          {full.summary && <p className="mb-0 mt-3 text-[15px] font-bold leading-[1.8]">{full.summary}</p>}

          <ul className="m-0 mt-5 flex list-none flex-col gap-3 p-0">
            {full.criteria.map((c) => (
              <li key={c.name}>
                <div className="flex justify-between text-sm font-bold">
                  <span>{c.name}</span>
                  <span>
                    {prev && typeof prev.criteria[c.name] === "number" && c.score !== prev.criteria[c.name] && (
                      <span className={`mr-1.5 text-xs ${c.score > prev.criteria[c.name] ? "text-[#1B7F3B]" : "text-[#B42318]"}`}>
                        {c.score > prev.criteria[c.name] ? "+" : ""}
                        {c.score - prev.criteria[c.name]}
                      </span>
                    )}
                    {c.score} / 25
                  </span>
                </div>
                <div className="mt-1 h-2 rounded-full bg-[#EEEDE7]">
                  <div className="h-2 rounded-full bg-[#1533B8]" style={{ width: `${(c.score / 25) * 100}%` }} />
                </div>
                {c.comment && <p className="mb-0 mt-1 text-[13px] leading-[1.7] text-[#3A3D55]">{c.comment}</p>}
              </li>
            ))}
          </ul>

          {full.nextStep && (
            <p className="mb-0 mt-5 rounded-xl bg-[#FFF6C4] px-4 py-3 text-sm leading-[1.8]">
              <span className="font-bold">次にここを直すと点が上がります：</span>
              {full.nextStep}
            </p>
          )}

          <p className="mb-0 mt-6 text-xs font-bold text-[#D9341F]">直すべき箇所（{full.points.length + (full.lockedPoints ?? 0)}つ）</p>
          <PointList points={full.points} handFont={handFont} />
          {(full.lockedPoints ?? 0) > 0 && (
            <div className="mt-4 rounded-xl border-[1.5px] border-dashed border-[#15172B]/40 bg-white px-4 py-4">
              <p className="m-0 text-sm font-bold">ほかに直すべき箇所が、あと{full.lockedPoints}つあります。</p>
              <p className="mb-0 mt-1 text-xs leading-relaxed text-[#5A5D73]">
                無料プランでは、登録して最初の1本だけ、すべての指摘と観点ごとのコメントを見られます。2本目からは、点数といちばん大事な指摘1つまでです。
              </p>
              <TicketBuyButton location="tensaku_locked" className="mt-3" />
            </div>
          )}

          <button
            type="button"
            onClick={() => topRef.current?.scrollIntoView({ behavior: "smooth" })}
            className="mt-5 flex min-h-[52px] w-full items-center justify-center rounded-[14px] border-2 border-[#15172B] text-[15px] font-bold text-[#15172B]"
          >
            直して、もう一度添削する ↑
          </button>

          {/* 添削の結果を見た人に：使った人の声を集める（名前なし・載せるかは本人が選ぶ）。2026-11-15 まで書き直した人だけに出していて、声が0件だった */}
          {signedIn && <VoiceForm kind={kind} before={prev ? prev.total : null} after={full.total} />}

          {/* 無料プランの人に：まず小さく始められる2つ（1通300円・Pro 月980円）を、パスより先に見せる。
              2026-11 の実績で買われたのはこの2つで、パス（7,800円）だけを見せていた間は支払い画面に進む人がほとんどいなかった */}
          {signedIn && !status?.unlimited && (
            <div className="mt-6 rounded-[16px] border-[1.5px] border-[#15172B] bg-white p-4">
              <p className="m-0 text-sm font-black">このあとも直して、点を上げたい人へ</p>
              <p className="mb-0 mt-1 text-xs leading-relaxed text-[#5A5D73]">無料は月2本までです。続きは、1通だけ・今月だけ、のどちらでも始められます。</p>
              {(full.lockedPoints ?? 0) === 0 && <TicketBuyButton location="tensaku_full_result" className="mt-3" />}
              <ProQuickButton location="tensaku_full_result" className="mt-3" />
            </div>
          )}

          {/* 出願まで何度も使う人には、使い放題のパスも見せる */}
          {signedIn && !status?.unlimited && (
            <SeasonPassOffer
              location="tensaku_full_result"
              lead={
                prev && full.total > prev.total
                  ? `前回から+${full.total - prev.total}点。直すほど点は上がります。無料は月2本までですが、パスなら直すたびに何度でも添削できます。`
                  : status?.remaining === 1
                    ? `いまは${full.total}点。今月の無料の添削は、あと1本です。出願まで何度も直すなら、パスなら回数を気にせず添削できます。`
                    : `いまは${full.total}点。上の指摘を直したら、もう一度添削して点の上がり方を確かめましょう。無料は月2本までですが、パスなら直すたびに何度でも添削できます。`
              }
            />
          )}
        </div>
      )}
    </div>
  );
}
