import Link from "next/link";
import { kindLabel, sizeLabel, wantLabel, type DonyuInquiry } from "@/lib/donyu/inquiry";

// 導入のご案内（/donyu）のフォームから届いた、お試しの申し込み・ご相談の一覧（2026-12-27）。
// /admin/team-pass（@bluespring.co.jp でログインした人だけ）の中に出す。ここでは読むだけ。
// コードは自動では出さない：人が中身を確かめて、同じページの欄で発行し、pr@bluespring.co.jp からメールで送る。
// 「この名前を、発行先の欄に入れる」は、教室・学校の名前を ?org= で同じページに渡すだけ（発行はしない）。

const dayTime = (iso: string) =>
  new Date(iso).toLocaleString("ja-JP", { timeZone: "Asia/Tokyo", month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit" });
/** 一覧に出す数（保存は300件まで。lib/donyu/store.ts） */
const INQUIRY_SHOWN = 30;

/** inquiries が null のときは「読めなかった」 */
export function Inquiries({ inquiries }: { inquiries: DonyuInquiry[] | null }) {
  return (
    <>
      <h2 className="mt-8 text-lg font-bold">導入のご案内から届いた、お試しの申し込み・ご相談{inquiries ? `（${inquiries.length}件）` : ""}</h2>
      <p className="mt-1 text-sm leading-relaxed text-slate-500">
        <Link href="/donyu" className="font-bold text-indigo-600 underline underline-offset-2">
          導入のご案内（/donyu）
        </Link>
        のフォームから届いたものです（新しい順・{INQUIRY_SHOWN}件まで）。届いたときに、社内あてのメールも出ています。コードは自動では出していません。中身を確かめてから、上の欄で発行して、pr@bluespring.co.jp からメールでお送りください。
      </p>
      {inquiries === null ? (
        <p className="mt-2 rounded-lg bg-red-50 p-3 text-sm font-bold text-red-700">いまは読めませんでした。少しおいて、開き直してください。</p>
      ) : inquiries.length === 0 ? (
        <p className="mt-2 text-sm text-slate-500">まだありません。</p>
      ) : (
        <ul className="mt-2 grid list-none gap-2 p-0">
          {inquiries.slice(0, INQUIRY_SHOWN).map((q) => (
            <li key={q.id} className="rounded-xl border border-slate-200 bg-white p-4 text-sm">
              <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <b className="text-base">{q.org}</b>
                <span className="text-slate-600">{kindLabel(q.kind)}</span>
                <span className="text-xs tabular-nums text-slate-500">{dayTime(q.at)}</span>
              </p>
              <p className="mt-1 flex flex-wrap gap-1.5">
                {q.wants.map((w) => (
                  <span key={w} className={`rounded-full px-2 py-0.5 text-xs font-bold ${w === "trial" ? "bg-emerald-100 text-emerald-800" : "bg-slate-100 text-slate-700"}`}>
                    {wantLabel(w)}
                  </span>
                ))}
              </p>
              <dl className="mt-2 grid gap-x-4 gap-y-1 sm:grid-cols-[auto_1fr]">
                <dt className="text-xs font-bold text-slate-500">メール</dt>
                <dd className="m-0 break-all font-mono text-[13px]">{q.email}</dd>
                <dt className="text-xs font-bold text-slate-500">お名前</dt>
                <dd className="m-0">{q.name || "（なし）"}</dd>
                <dt className="text-xs font-bold text-slate-500">生徒の人数の目安</dt>
                <dd className="m-0">{sizeLabel(q.size)}</dd>
                {q.note && (
                  <>
                    <dt className="text-xs font-bold text-slate-500">ひとこと</dt>
                    <dd className="m-0 whitespace-pre-wrap break-words leading-relaxed">{q.note}</dd>
                  </>
                )}
              </dl>
              {q.wants.includes("trial") && (
                <p className="mt-2">
                  <Link href={`/admin/team-pass?org=${encodeURIComponent(q.org)}#hakko`} className="text-xs font-bold text-indigo-600 underline underline-offset-2">
                    この名前を、発行先の欄に入れる ↑
                  </Link>
                </p>
              )}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
