import type { Metadata } from "next";
import Link from "next/link";
import { isAdminUser } from "@/lib/metrics/admin-auth";
import { listCodes } from "@/lib/plus/code-store";
import { ADMIN_KINDS, CODE_LIMITS, kindLabel, shogakuStock, type AdminKind } from "@/lib/plus/codes";
import { PLUS } from "@/lib/plus/config";
import { subAlive } from "@/lib/plus/rules";
import { getCount, getPlus, listSubUsers } from "@/lib/plus/store";
import { TOC_LIVE } from "@/lib/toc/flags";
import { issuePlusCodeAction, togglePlusCodeAction } from "./actions";

// /admin/plus：アオハル プラスルームのコードを出す（@bluespring.co.jp でログインした人だけ）。docs/plus-room.md の「コード」。
//   奨学コード … 1年パスが1つ売れるごとに、1つ出せる。最初は学校を通して渡す
//   お試しコード … 催しなどで渡す
//   1年パスのコード … 学校・団体がまとめて買ったときなどに渡す
// きょうだい用のコードは、ここでは出さない（家族プランの保護者の方が、設定ページで出す）。
// 生徒は、自分のアカウントで /plus を開いて、コードを入れる。メモには、生徒の名前を書かない。

export const metadata: Metadata = { title: "プラスルームのコード｜アオハルOS", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

const day = (iso: string) => new Date(iso).toLocaleDateString("ja-JP", { timeZone: "Asia/Tokyo", year: "numeric", month: "numeric", day: "numeric" });

export default async function AdminPlusPage({ searchParams }: { searchParams: Promise<{ issued?: string; error?: string }> }) {
  const admin = await isAdminUser();
  if (!admin.ok) {
    return (
      <main className="mx-auto max-w-2xl px-6 py-24 text-center">
        <h1 className="text-xl font-bold text-slate-900">プラスルームのコード</h1>
        <p className="mt-3 text-sm text-slate-500">社内アカウント（@bluespring.co.jp）でログインすると表示されます。</p>
        <Link href="/" className="mt-6 inline-block text-sm font-bold text-indigo-600 underline underline-offset-2">
          トップへ戻る
        </Link>
      </main>
    );
  }
  const { issued, error } = await searchParams;
  const codes = await listCodes().catch(() => []);
  const stock = shogakuStock(await getCount("year_sold").catch(() => 0), codes);
  const just = issued ? codes.find((c) => c.code === issued) : undefined;
  // 月払いの契約の数（名前や連絡先は出さない。数だけ）
  const subs = await Promise.all((await listSubUsers().catch(() => [])).slice(-300).map((id) => getPlus(id).catch(() => null)));
  const alive = subs.filter((r) => r && subAlive(r.sub));
  const tally = { monthly: alive.filter((r) => r!.sub!.plan === "monthly").length, family: alive.filter((r) => r!.sub!.plan === "family").length, leaving: alive.filter((r) => r!.sub!.cancelAtPeriodEnd).length };
  const input = "mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm";

  return (
    <main className="mx-auto max-w-3xl px-6 py-10 text-slate-900">
      <p className="text-xs font-bold text-slate-500">
        <Link href="/admin" className="underline underline-offset-2">
          管理画面
        </Link>
        {" / "}プラスルームのコード
      </p>
      <h1 className="mt-2 text-2xl font-bold">{PLUS.full}のコード</h1>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">
        奨学コード・お試しコード・1年パスのコードを出します。支払いは通りません。生徒が、自分のアカウントで <code className="rounded bg-slate-100 px-1">{PLUS.path}</code>{" "}
        を開いて「コードを持っている人は、ここから入れる」に入れると、入れた日から決めた日数のあいだ使えます。きょうだい用のコードは、家族プランの保護者の方が、設定ページで出します。
      </p>
      <p className="mt-2 text-sm font-bold text-slate-700">
        公開のスイッチ：{TOC_LIVE.plusRoom ? "入（公開ずみ）" : "切（公開の前。コードを入れられるのは、管理者だけ）"}
      </p>

      <section className="mt-5 grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 p-4">
          <p className="text-xs font-bold text-slate-500">月払い・家族プランの契約</p>
          <p className="mt-1 text-lg font-bold">
            月払い {tally.monthly}・家族 {tally.family}
          </p>
          <p className="mt-0.5 text-xs text-slate-500">うち、解約の手続きずみ {tally.leaving}</p>
        </div>
        <div className="rounded-xl border border-slate-200 p-4">
          <p className="text-xs font-bold text-slate-500">売れた1年パス</p>
          <p className="mt-1 text-lg font-bold">{stock.sold}</p>
        </div>
        <div className="rounded-xl border border-slate-200 p-4">
          <p className="text-xs font-bold text-slate-500">奨学コードの在庫</p>
          <p className="mt-1 text-lg font-bold">残り {Math.max(stock.left, 0)}</p>
          <p className="mt-0.5 text-xs text-slate-500">
            売れた1年パス {stock.sold} − 出した席 {stock.issued}
          </p>
        </div>
      </section>

      {error && <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm font-bold text-red-700">{error}</p>}
      {just && (
        <section className="mt-4 rounded-xl border-2 border-emerald-600 bg-emerald-50 p-4">
          <p className="text-sm font-bold text-emerald-800">
            発行しました（{kindLabel(just.kind)}・{just.days}日・{just.max}人まで）
          </p>
          <p className="mt-1 select-all font-mono text-2xl font-bold tracking-wider">{just.code}</p>
          <p className="mt-1 text-xs leading-relaxed text-emerald-900">
            渡すときの文の例：「アオハルにログインして、{PLUS.site.replace("https://", "")}
            {PLUS.path} を開き、『コードを持っている人は、ここから入れる』に、このコードを入れてください。」
          </p>
        </section>
      )}

      <section className="mt-6 rounded-xl border border-slate-200 p-5">
        <h2 className="text-base font-bold">コードを出す</h2>
        <form action={issuePlusCodeAction} className="mt-3 grid gap-3 sm:grid-cols-2">
          <label className="text-sm font-bold">
            種類
            <select name="kind" defaultValue="shogaku" className={input}>
              {(Object.keys(ADMIN_KINDS) as AdminKind[]).map((k) => (
                <option key={k} value={k}>
                  {ADMIN_KINDS[k].label}（ふつうは {ADMIN_KINDS[k].days}日）
                </option>
              ))}
            </select>
          </label>
          <label className="text-sm font-bold">
            使える日数（空なら、種類ごとのふつうの日数）
            <input name="days" type="number" min={CODE_LIMITS.days.min} max={CODE_LIMITS.days.max} placeholder="例 365" className={input} />
          </label>
          <label className="text-sm font-bold">
            使える人数
            <input name="max" type="number" min={CODE_LIMITS.max.min} max={CODE_LIMITS.max.max} defaultValue={1} required className={input} />
          </label>
          <label className="text-sm font-bold">
            入れられる期限（空なら、期限なし）
            <input name="expiresOn" type="date" className={input} />
          </label>
          <label className="text-sm font-bold sm:col-span-2">
            メモ（渡した先の学校・団体の名前など。生徒の名前は書かない）
            <input name="note" maxLength={CODE_LIMITS.note} className={input} />
          </label>
          <label className="flex items-center gap-2 text-sm font-bold sm:col-span-2">
            <input name="force" type="checkbox" className="h-4 w-4" />
            奨学コードを、在庫をこえて出す（最初に学校へ渡す分など）
          </label>
          <div className="sm:col-span-2">
            <button type="submit" className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white">
              コードを出す
            </button>
          </div>
        </form>
      </section>

      <section className="mt-6">
        <h2 className="text-base font-bold">出したコード（{codes.length}）</h2>
        {codes.length === 0 ? (
          <p className="mt-2 text-sm text-slate-500">まだ、ありません。</p>
        ) : (
          <div className="mt-2 overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b-2 border-slate-300 text-xs text-slate-500">
                  <th className="p-2">コード</th>
                  <th className="p-2">種類</th>
                  <th className="p-2">日数</th>
                  <th className="p-2">使った人</th>
                  <th className="p-2">メモ</th>
                  <th className="p-2">出した日／入れられる期限</th>
                  <th className="p-2" />
                </tr>
              </thead>
              <tbody>
                {codes.map((c) => (
                  <tr key={c.code} className={`border-b border-slate-200 ${c.off ? "text-slate-400" : ""}`}>
                    <td className="p-2 font-mono font-bold">{c.code}</td>
                    <td className="p-2">{kindLabel(c.kind)}</td>
                    <td className="p-2">{c.days}日</td>
                    <td className="p-2">
                      {c.users.length}／{c.max}
                    </td>
                    <td className="p-2">{c.note || "—"}</td>
                    <td className="p-2">
                      {day(c.createdAt)}／{c.expiresAt ? day(c.expiresAt) : "なし"}
                    </td>
                    <td className="p-2">
                      <form action={togglePlusCodeAction}>
                        <input type="hidden" name="code" value={c.code} />
                        <input type="hidden" name="off" value={c.off ? "0" : "1"} />
                        <button type="submit" className="rounded border border-slate-300 px-2 py-1 text-xs font-bold text-slate-700">
                          {c.off ? "もどす" : "止める"}
                        </button>
                      </form>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <p className="mt-2 text-xs leading-relaxed text-slate-500">「止める」と、そのコードは新しく入れられなくなります。もう入れた人の期限は、そのままです。</p>
      </section>
    </main>
  );
}
