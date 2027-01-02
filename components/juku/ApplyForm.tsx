"use client";

import { useState } from "react";
import { trackEvent } from "@/lib/analytics";
import { readSeats, SeatInputs, SeatLines, seatText } from "@/components/juku/SeatInputs";
import {
  emptySeats,
  monthlyPrice,
  SEATS,
  seatTotal,
  yen,
  type SeatCount,
} from "@/lib/team-pass/pricing";
import {
  dateLabel,
  isImmediate,
  payDayLabel,
  startAtOf,
} from "@/lib/team-pass/schedule";
import { TEACHER_SEATS } from "@/lib/team-pass/seats";

const label = "block text-[14px] font-black";
const input =
  "mt-1.5 block min-h-[48px] w-full rounded-xl border-[1.5px] border-[#15172B] bg-white px-3 text-[16px] font-bold text-[#15172B]";

/** 塾向け「教室版」の月払いの申し込み。席の数と開始日から、支払う額と日をその場で見せる */
export function ApplyForm({
  k,
  org0,
  members,
  today,
  maxDate,
  now,
  seats0,
  start0,
}: {
  k?: string;
  org0: string;
  /** いまのコードを使っている人（先生用のページから来たとき） */
  members: string[];
  today: string;
  maxDate: string;
  now: number;
  /** お見積もり（/juku/mitsumori）から来たときの席の数と開始日 */
  seats0?: SeatCount;
  start0?: string;
}) {
  const [org, setOrg] = useState(org0);
  // 引きつぐときのはじめの値：いまの人数を、全員「両方の席」（お試しと同じ中身）として入れておく。はじめての申し込みは、空から
  const [text, setText] = useState(() =>
    seatText(
      seats0 ??
        (members.length
          ? { ...emptySeats(), both: Math.max(1, members.length - TEACHER_SEATS) }
          : emptySeats()),
    ),
  );
  const [start, setStart] = useState(start0 ?? today);
  const [drop, setDrop] = useState<number[]>([]);
  const [agree, setAgree] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const seats = readSeats(text);
  const okN = seats !== null;
  const n = seats ? seatTotal(seats) : 0;
  const amount = seats ? monthlyPrice(seats) : 0;
  const okDate =
    startAtOf(start) !== null && start >= today && start <= maxDate;
  const immediate = okDate && isImmediate(start, now);
  const keep = members.length - drop.length;
  const over = okN && keep > n + TEACHER_SEATS;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (sending) return;
    setSending(true);
    setError(null);
    try {
      const res = await fetch("/api/team-pass/monthly/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ org, seats, startDate: start, k, drop, agree }),
      });
      const j = (await res.json().catch(() => ({}))) as {
        url?: string;
        message?: string;
      };
      if (j.url) {
        trackEvent("begin_checkout", {
          currency: "JPY",
          value: amount,
          plan: "juku_monthly",
          location: "juku_moushikomi",
        });
        window.location.assign(j.url);
        return;
      }
      setError(
        j.message ??
          "お支払いの画面を開けませんでした。少し時間をおいてお試しください。",
      );
    } catch {
      setError(
        "お支払いの画面を開けませんでした。少し時間をおいてお試しください。",
      );
    }
    setSending(false);
  }

  return (
    <form onSubmit={submit} className="mt-6 grid gap-5">
      <label className={label}>
        塾・教室の名前
        <input
          required
          maxLength={80}
          value={org}
          onChange={(e) => setOrg(e.target.value)}
          autoComplete="organization"
          className={input}
        />
      </label>
      <div>
        <SeatInputs value={text} onChange={setText} legend="席の数（生徒さんの人数。合わせて1人から）" />
        <p className="m-0 mt-1.5 text-[12.5px] leading-relaxed text-[#5A5D75]">
          先生1人は無料で入ります。だれがどの席かは、お申し込みのあと、先生用のページで生徒さんごとに選べます。席の数は、あとから変えられます。
        </p>
        {members.length > 0 && (
          <p className="m-0 mt-1.5 text-[12.5px] leading-relaxed text-[#5A5D75]">
            お試しの間は、コースのしくみ（コースの名簿・回ごとの先生カード・出願日からの逆算・先生のチェック）まで使えました。本契約でも使う生徒さんの分は、「{SEATS.course.name}」にしてください。ほかの席にしても、生徒さんがつけた「この回は終わった」の印は、生徒さんの画面に残ります。
          </p>
        )}
      </div>
      <label className={label}>
        開始日
        <input
          required
          type="date"
          min={today}
          max={maxDate}
          value={start}
          onChange={(e) => setStart(e.target.value)}
          className={input}
        />
        <span className="mt-1 block text-[12.5px] font-normal leading-relaxed text-[#5A5D75]">
          この日から使えます。お支払いは開始日と、その後の毎月同じ日です。
        </span>
      </label>

      {members.length > 0 && (
        <fieldset className="m-0 rounded-[14px] border-[1.5px] border-[#15172B] bg-white p-4">
          <legend className="px-1 text-[14px] font-black">
            続けて使う人（{keep}人）
          </legend>
          <p className="m-0 text-[13px] leading-relaxed text-[#3A3D55]">
            いまの招待コードをそのまま引きつぎます。続けない人は、チェックを外してください。先生もこの中に入ります。
          </p>
          <div className="mt-2 grid gap-1 sm:grid-cols-2">
            {members.map((m, i) => (
              <label
                key={i}
                className="flex min-h-[44px] items-center gap-2.5 text-[15px] font-bold"
              >
                <input
                  type="checkbox"
                  className="h-5 w-5 accent-[#1533B8]"
                  checked={!drop.includes(i + 1)}
                  onChange={(e) =>
                    setDrop((d) =>
                      e.target.checked
                        ? d.filter((x) => x !== i + 1)
                        : [...d, i + 1],
                    )
                  }
                />
                {m}
              </label>
            ))}
          </div>
          {over && (
            <p role="alert" className="m-0 mt-2 text-[13px] font-bold text-[#B42318]">
              先生1人を入れて{n + TEACHER_SEATS}
              人までです。席の数をふやすか、続けない人のチェックを外してください。
            </p>
          )}
        </fieldset>
      )}

      {seats && okDate && (
        <section
          aria-live="polite"
          className="rounded-[18px] border-[1.5px] border-[#15172B] bg-[#FFF8E1] p-5"
        >
          <h2 className="m-0 text-[15px] font-black">お申し込みの内容</h2>
          <SeatLines seats={seats} className="mt-2 text-[14px] leading-relaxed" />
          <p className="m-0 text-[14px]">先生{TEACHER_SEATS}人（無料）</p>
          <p className="m-0 mt-1 text-[30px] font-black tabular-nums">
            月{yen(amount)}
            <span className="ml-1 text-[13px] font-bold">（税込）</span>
          </p>
          <dl className="m-0 mt-3 grid gap-2 text-[13.5px] leading-relaxed">
            <div>
              <dt className="font-black">1回目のお支払い</dt>
              <dd className="m-0">
                {immediate
                  ? "きょう、次の画面で"
                  : `${dateLabel(startAtOf(start)!)}（いまはカードの登録だけで、お支払いはありません）`}
              </dd>
            </div>
            <div>
              <dt className="font-black">2回目から</dt>
              <dd className="m-0">
                {payDayLabel(start)}に、登録したカードで自動でお支払い
              </dd>
            </div>
            <div>
              <dt className="font-black">解約</dt>
              <dd className="m-0">
                次のお支払い日の前日まで、いつでも。契約のページから手続きできます。日割りの返金はありません
              </dd>
            </div>
          </dl>
        </section>
      )}

      <label className="flex items-start gap-2.5 text-[14px] leading-relaxed">
        <input
          type="checkbox"
          required
          checked={agree}
          onChange={(e) => setAgree(e.target.checked)}
          className="mt-0.5 h-5 w-5 shrink-0 accent-[#1533B8]"
        />
        <span>
          上の内容と、
          <a
            href="/legal/tokushoho"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-[#1533B8]"
          >
            特定商取引法に基づく表記
          </a>
          を確かめました。1か月ごとに自動で続くことに同意します。
        </span>
      </label>
      {error && (
        <p role="alert" className="m-0 text-[14px] font-bold text-[#B42318]">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={sending || !okN || !okDate || over || !agree}
        className="min-h-[54px] w-full rounded-[14px] bg-[#15172B] text-[16px] font-black text-white disabled:opacity-40"
      >
        {sending
          ? "画面を開いています…"
          : immediate
            ? "お支払いに進む"
            : "カードの登録に進む"}
      </button>
      <p className="m-0 text-[12.5px] leading-relaxed text-[#5A5D75]">
        次は、決済サービス Stripe
        の画面です。カードの番号は Stripe が預かり、アオハルOSには保存されません。
      </p>
    </form>
  );
}
