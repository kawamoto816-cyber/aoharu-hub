import type { Metadata } from "next";
import Link from "next/link";
import { ORG_MAX } from "@/lib/donyu/inquiry";
import { listInquiries } from "@/lib/donyu/store";
import { isAdminUser } from "@/lib/metrics/admin-auth";
import { dashboardUrl, ensureManagerKey, listTrialTeamPasses, TEACHER_SEATS, TRIAL_MAX_STUDENTS } from "@/lib/team-pass/store";
import { isMonthlyOpen, listMonthlyPasses, nextAmount, seatsOf } from "@/lib/team-pass/monthly";
import { SEAT_KEYS, SEATS, seatsLabel, yen } from "@/lib/team-pass/pricing";
import { issueTrialCodeAction } from "./actions";
import { Inquiries } from "./Inquiries";

// /admin/team-pass: 無料お試し用の招待コードを出す（@bluespring.co.jp でログインした人だけ）。
// 法人営業のメールで「試す」と返信をくれた塾・学校に、支払いなしで使えるコードを1つ渡すためのページ。
// 使い方は有料のコードと同じ（生徒・先生が /juku/code で自分のアカウントに入れる）。
// お試しのコードは、全員が「コースの席」と同じ中身＝両方の席＋コースのしくみ（教室版の席の種類は、月払いの本契約にだけある。lib/team-pass/seats.ts）。
// 2026-12-27：導入のご案内（/donyu）のフォームから届いた申し込み・ご相談を、新しい順に出す（コードは自動では出さない。ここで人が確かめて出す）。

export const metadata: Metadata = { title: "お試し用の招待コード｜アオハルOS", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

const day = (iso: string) => new Date(iso).toLocaleDateString("ja-JP", { timeZone: "Asia/Tokyo", year: "numeric", month: "numeric", day: "numeric" });
const defaultEndsOn = () => new Date(Date.now() + 30 * 86400000 + 9 * 3600000).toISOString().slice(0, 10);
const codeUrl = (code: string) => `https://app.bluespring.co.jp/juku/code?c=${encodeURIComponent(code)}`;

export default async function AdminTeamPassPage({ searchParams }: { searchParams: Promise<{ issued?: string; error?: string; org?: string }> }) {
  const admin = await isAdminUser();
  if (!admin.ok) {
    return (
      <main className="mx-auto max-w-2xl px-6 py-24 text-center">
        <h1 className="text-xl font-bold text-slate-900">お試し用の招待コード</h1>
        <p className="mt-3 text-sm text-slate-500">社内アカウント（@bluespring.co.jp）でログインすると表示されます。</p>
        <Link href="/" className="mt-6 inline-block text-sm font-bold text-indigo-600 underline underline-offset-2">
          トップへ戻る
        </Link>
      </main>
    );
  }
  const { issued, error, org } = await searchParams;
  const passes = await listTrialTeamPasses();
  // 導入のご相談。読めないときは、コードを出す画面まで止めない
  const inquiries = await listInquiries().catch(() => null);
  const orgDefault = typeof org === "string" ? org.slice(0, ORG_MAX) : "";
  const contracts = await listMonthlyPasses().catch(() => []);
  // 前に出したコードにも、先生用ダッシュボードの鍵を用意する
  for (const p of passes) await ensureManagerKey(p).catch(() => "");
  const just = issued ? passes.find((p) => p.code === issued) : undefined;
  // 期限の初期値：今日から30日後（日本時間）
  const defEnds = defaultEndsOn();
  const input = "mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm";

  return (
    <main className="mx-auto max-w-3xl px-6 py-10 text-slate-900">
      <p className="text-xs font-bold text-slate-500">
        <Link href="/admin" className="underline underline-offset-2">
          管理画面
        </Link>
        {" / "}お試し用の招待コード
      </p>
      <h1 className="mt-2 text-2xl font-bold">無料お試し用の招待コード</h1>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">
        営業メールに「試す」と返信をくれた塾・学校や、導入のご案内（/donyu）のフォームから申し込んだ塾・学校に渡すコードを出します。支払いは通りません。生徒と先生が、それぞれのアカウントで{" "}
        <code className="rounded bg-slate-100 px-1">/juku/code</code> にコードを入れると、期限まで全機能が使えます（教室版の「{SEATS.course.name}」と同じ中身）。
      </p>
      <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm font-bold">
        <Link href="/juku/mitsumori" className="text-indigo-600 underline underline-offset-2">
          お見積もりのページ（先生に送れます）
        </Link>
        <Link href="/juku/home" className="text-indigo-600 underline underline-offset-2">
          生徒のページ
        </Link>
        <Link href="/juku#ryokin" className="text-indigo-600 underline underline-offset-2">
          料金（{SEAT_KEYS.map((k) => `${SEATS[k].name} ${yen(SEATS[k].price)}`).join("・")}）
        </Link>
      </p>

      {error && <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm font-bold text-red-700">{error}</p>}
      {just && (
        <section className="mt-4 rounded-xl border-2 border-emerald-600 bg-emerald-50 p-4">
          <p className="text-sm font-bold text-emerald-800">発行しました（{just.org}）</p>
          <p className="mt-1 font-mono text-2xl font-bold tracking-wider">{just.code}</p>
          <p className="mt-2 text-sm">
            生徒{just.seats - TEACHER_SEATS}人＋指導者{TEACHER_SEATS}人・{day(just.endsAt)}まで
          </p>
          <p className="mt-2 text-xs text-slate-600">メールに貼る案内（コピーして使えます）</p>
          <textarea
            readOnly
            rows={13}
            className="mt-1 block w-full rounded-lg border border-slate-300 bg-white p-3 font-mono text-xs leading-relaxed"
            defaultValue={[
              `招待コード：${just.code}`,
              `使える人数：生徒${just.seats - TEACHER_SEATS}人＋先生${TEACHER_SEATS}人`,
              `使える期限：${day(just.endsAt)}まで（お支払いは要りません。期限後の請求もありません）`,
              "",
              "▼ 使い方",
              "1. 下のページを、生徒さん・先生がそれぞれのスマホやパソコンで開きます。",
              `   ${codeUrl(just.code)}`,
              "2. 無料の会員登録（またはログイン）をします。",
              "3. 招待コードが入っていることを確かめて、ボタンを押します。",
              ...(just.mgr
                ? [
                    "",
                    "▼ 先生用のページ（コードを入れた生徒さんの学習状況が見られます。このURLは先生だけでお持ちください）",
                    dashboardUrl(just.mgr),
                  ]
                : []),
            ].join("\n")}
          />
        </section>
      )}

      <form id="hakko" action={issueTrialCodeAction} className="mt-6 grid scroll-mt-4 gap-4 rounded-xl border border-slate-200 bg-white p-5 sm:grid-cols-3">
        <label className="text-sm font-bold sm:col-span-3">
          発行先（塾・学校の名前）
          <input key={orgDefault} name="org" required maxLength={80} placeholder="例：会津さくら学院" defaultValue={orgDefault} className={input} />
        </label>
        <label className="text-sm font-bold">
          生徒の人数（1〜{TRIAL_MAX_STUDENTS}）
          <input name="students" type="number" required min={1} max={TRIAL_MAX_STUDENTS} defaultValue={10} className={input} />
        </label>
        <label className="text-sm font-bold">
          期限（この日まで）
          <input name="endsOn" type="date" required defaultValue={defEnds} max="2027-03-31" className={input} />
        </label>
        <div className="flex items-end">
          <button type="submit" className="min-h-[42px] w-full rounded-lg bg-slate-900 px-4 text-sm font-bold text-white">
            コードを発行する
          </button>
        </div>
        <p className="text-xs leading-relaxed text-slate-500 sm:col-span-3">
          先生の分として、人数に{TEACHER_SEATS}人を足して発行します。同じ人が2回入れても1人分です。期限は最長で2027年3月31日です。
        </p>
      </form>

      <Inquiries inquiries={inquiries} />

      <h2 className="mt-8 text-lg font-bold">月払いの本契約（{contracts.length}件）</h2>
      <p className="mt-1 text-sm text-slate-500">
        申し込みの画面は、いま{isMonthlyOpen() ? "開いています" : "閉じています（Vercel の環境変数 JUKU_MONTHLY_CHECKOUT を on にすると開きます）"}。お金の動きは Stripe で確かめてください。
      </p>
      {contracts.length > 0 && (
        <div className="mt-2 overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-300 text-xs text-slate-500">
                <th className="py-2 pr-3">塾・教室</th>
                <th className="py-2 pr-3">コード</th>
                <th className="py-2 pr-3">席</th>
                <th className="py-2 pr-3">状態</th>
                <th className="py-2 pr-3">開始日</th>
                <th className="py-2 pr-3">支払い</th>
                <th className="py-2">次の支払い</th>
              </tr>
            </thead>
            <tbody>
              {contracts.map((p) => {
                const next = nextAmount(p);
                return (
                  <tr key={p.code} className="border-b border-slate-100">
                    <td className="py-2 pr-3 font-bold">{p.org ?? "—"}</td>
                    <td className="py-2 pr-3 font-mono">{p.code}</td>
                    <td className="py-2 pr-3 tabular-nums">
                      {seatsLabel(seatsOf(p))}
                      {p.monthly!.oddPrice ? "（前の料金の品目あり）" : ""}
                    </td>
                    <td className="py-2 pr-3">
                      {p.monthly!.status}
                      {p.monthly!.cancelAtPeriodEnd ? "・解約予定" : ""}
                    </td>
                    <td className="py-2 pr-3">{p.monthly!.startDate}</td>
                    <td className="py-2 pr-3 tabular-nums">{p.monthly!.payments}回</td>
                    <td className="py-2">{next === null ? "なし" : `${day(p.monthly!.periodEnd)}・${next.toLocaleString("ja-JP")}円`}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      <h2 className="mt-8 text-lg font-bold">これまでに出したコード</h2>
      {passes.length === 0 ? (
        <p className="mt-2 text-sm text-slate-500">まだありません。</p>
      ) : (
        <div className="mt-2 overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-300 text-xs text-slate-500">
                <th className="py-2 pr-3">発行先</th>
                <th className="py-2 pr-3">コード</th>
                <th className="py-2 pr-3">使った人数</th>
                <th className="py-2 pr-3">期限</th>
                <th className="py-2 pr-3">発行日</th>
                <th className="py-2">先生用</th>
              </tr>
            </thead>
            <tbody>
              {passes.map((p) => (
                <tr key={p.code} className="border-b border-slate-100">
                  <td className="py-2 pr-3 font-bold">{p.org ?? "—"}</td>
                  <td className="py-2 pr-3 font-mono">{p.code}</td>
                  <td className="py-2 pr-3 tabular-nums">
                    {p.users.length} / {p.seats}
                  </td>
                  <td className="py-2 pr-3">{day(p.endsAt)}</td>
                  <td className="py-2 pr-3">{day(p.createdAt)}</td>
                  <td className="py-2">
                    {p.mgr ? (
                      <a href={dashboardUrl(p.mgr)} target="_blank" rel="noopener noreferrer" className="font-bold text-indigo-600 underline underline-offset-2">
                        ダッシュボード
                      </a>
                    ) : (
                      "—"
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}
