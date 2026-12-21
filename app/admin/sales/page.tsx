import type { Metadata } from "next";
import Link from "next/link";
import { isAdminUser } from "@/lib/metrics/admin-auth";
import { listRecentOutreach, listRepliedOutreach, salesFunnelStats, salesVariantStats, SALES_FOLDER_ID } from "@/lib/sales/outreach";
import { countApprovedWaiting, countQueuedWithEmail, harvestCoverage, harvestLast, harvestYield, leadsByPref, leadsBreakdown, leadsPipelineStats, listRecentLeads } from "@/lib/sales/leads";
import { approveAllQueuedEmailsAction } from "./actions";
import { PATTERN_LABEL, VARIANTS, VARIANT_LABEL } from "@/lib/sales/patterns";
import { getServiceAccount } from "@/lib/metrics/google-auth";
import { formReasonBreakdown } from "@/lib/sales/forms";
import { salesVolume } from "@/lib/sales/volume";
import { PLACES_DETAILS_CAP, PLACES_SEARCH_CAP, PLACES_SEARCH_ENT_CAP, PLACES_SEARCH_WITH_WEBSITE, getPlacesUsage, pacedCap } from "@/lib/sales/places-usage";

// /admin/sales: 法人営業の見込み先リスト（Places APIでの発見〜提案〜送信）と
// 送信数・開封・返信・面談のアクション履歴を一覧する (@bluespring.co.jp でログインした人だけ)。
// 見込み先は sales_leads (Google Places API のハーベスト)。
// 送信はサーバー(Resend)、開封・クリックは Resend Webhook、返信・面談は営業エージェントが
// ドライブに書く「返信記録」を /internal/sales/replies/ingest が取り込んで更新する。

const STATUS_LABEL: Record<string, string> = {
  new: "新規（未着手）",
  excluded: "除外",
  queued: "提案作成済み・承認待ち",
  contacted: "送信済み",
};
const STATUS_COLOR: Record<string, string> = {
  new: "bg-slate-100 text-slate-600",
  excluded: "bg-slate-100 text-slate-400",
  queued: "bg-amber-100 text-amber-800",
  contacted: "bg-emerald-100 text-emerald-700",
};

export const metadata: Metadata = {
  title: "法人営業ダッシュボード｜アオハルOS",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

function fmt(d: string | null | undefined): string {
  if (!d) return "—";
  return new Date(d).toLocaleString("ja-JP", { timeZone: "Asia/Tokyo", month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit" });
}

// 送信アクション履歴の「状態」の表示名
const OUTREACH_STATUS_LABEL: Record<string, string> = {
  sent: "メール送信済み",
  "form:manual": "フォーム送信待ち",
  "form:manual_sent": "フォーム送信済み",
  manual: "手動対応待ち",
  manual_sent: "送信済み",
  skipped: "見送り",
  failed: "失敗",
};

const KIND_LABEL: Record<string, string> = {
  cf7: "Contact Form 7",
  wpforms: "WPForms",
  mwwpform: "MW WP Form",
  snowmonkey: "Snow Monkey Forms",
  cgi: "CGI のフォーム",
  googleforms: "Google フォーム",
  other: "そのほか",
  記録なし: "記録なし（12月10日まで）",
};

export default async function AdminSalesPage() {
  const admin = await isAdminUser();
  if (!admin.ok) {
    return (
      <main className="mx-auto max-w-2xl px-6 py-24 text-center">
        <h1 className="text-xl font-bold text-slate-900">法人営業ダッシュボード</h1>
        <p className="mt-3 text-sm text-slate-500">社内アカウント（@bluespring.co.jp）でログインすると表示されます。</p>
        <Link href="/" className="mt-6 inline-block text-sm font-bold text-indigo-600 underline underline-offset-2">
          トップへ戻る
        </Link>
      </main>
    );
  }

  const [stats, recent, leadsStats, leads, approvedWaiting, queuedWithEmail, byVariant, breakdown, formReasons, placesUsage, volume, coverage, replied, yieldWeek, byPref, last] = await Promise.all([
    salesFunnelStats(),
    listRecentOutreach(50),
    leadsPipelineStats(),
    listRecentLeads(80),
    countApprovedWaiting(),
    countQueuedWithEmail(),
    salesVariantStats().catch(() => null),
    leadsBreakdown().catch(() => null),
    formReasonBreakdown().catch(() => null),
    getPlacesUsage().catch(() => null),
    salesVolume().catch(() => null),
    harvestCoverage().catch(() => null),
    listRepliedOutreach().catch(() => null),
    harvestYield().catch(() => null),
    leadsByPref().catch(() => null),
    harvestLast().catch(() => null),
  ]);
  const pct = (a: number, b: number) => (b ? `${Math.round((a / b) * 1000) / 10}%` : "—");
  const openRate = stats.sent ? Math.round((stats.opened / stats.sent) * 100) : 0;
  const replyRate = stats.sent ? Math.round((stats.replied / stats.sent) * 100) : 0;
  const serviceAccountEmail = getServiceAccount()?.client_email ?? null;

  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <p className="text-xs font-bold uppercase tracking-wide text-indigo-600">アオハルOS ／ 社内</p>
      <h1 className="mt-2 text-2xl font-bold text-slate-900">法人営業ダッシュボード</h1>
      {/* 2026-12-11 S97：12/10〜11 の夜に足したしくみの短い一覧。2026-12-18 をすぎたら出さない（そのあと、この部分ごと消してよい） */}
      {Date.now() < Date.parse("2026-12-18T00:00:00+09:00") && (
        <details className="mt-3 rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-2 text-xs leading-relaxed text-slate-700">
          <summary className="cursor-pointer font-bold text-indigo-800">12/10〜11 の夜に足したしくみ（12/18 まで表示）</summary>
          <ul className="mt-1 list-disc pl-5">
            <li>発見：調べた割合が低い県を先に。見つかった数が多い組み合わせは30日で探しなおし。足した割合が低いキーワードは後回し。閉業・休業・「閉校」「移転しました」は足さない。県は住所から記録。</li>
            <li>連絡先：問い合わせのリンクがないサイトは /contact/ などを直接ためす。SNS・リンク集から本当のサイトへ。引っ越したサイトは新しい URL に。文字化け（Shift_JIS など）を直して読む。代表のメール（info@ など）を先に。「アット」の書き方も拾う。「準備中」「LINE・電話だけ」は見直しを後回し。ほかの先と同じメールは使わない。</li>
            <li>フォーム：確認画面は入力した値が出ているかで見分ける。お問い合わせの種類・電話のハイフン・Google フォームに対応。学校名・教室名の欄には会社名を入れない。文字数の上限・押せない送信ボタン・押せない同意は見送って理由を残す。1回の実行で同じドメインへは1件。</li>
            <li>メール：ふだんの営業でも送る直前に受け口を確かめる。ご案内メール（塾向け・2通目・学童むけ）は、同じ日に同じドメインへ2通以上送らない。</li>
          </ul>
        </details>
      )}
      <p className="mt-3 text-sm leading-relaxed text-slate-500">
        見込み先は Google Places API で毎日少しずつ発見し（3時間おき）、テンプレートで提案文を組み立てて承認待ちにします。
        じゅんさんが法人営業エージェントに「送信OK」と返信すると「送信承認」ドキュメントが作られ、次の平日09:30 JSTにサーバーが自動送信します（直近5日分の承認をまとめて処理）。フォーム宛ては、同じ日の12:30 JSTにGitHub上のブラウザが自動で入力・送信します（営業お断り・画像認証・住所や学年など答えられない必須項目があるフォームは見送り）。
        開封・クリックは送信メールの追跡で自動的に記録され、返信・面談は営業エージェントに伝えると自動で反映されます。
      </p>

      {/* 返信が来た先（2026-12-11 S31）。返事はじゅんさんが書く。ここは並べるだけ */}
      {replied && replied.length > 0 && (
        <section className="mt-6 rounded-2xl border-2 border-emerald-300 bg-emerald-50 p-5">
          <h2 className="text-base font-bold text-emerald-900">返事を書く（ここ30日に返信が来た先 {replied.length}件）</h2>
          <ul className="mt-3 space-y-2 text-sm text-slate-800">
            {replied.map((r) => (
              <li key={r.id} className="rounded-lg bg-white px-3 py-2 ring-1 ring-emerald-200">
                <div className="flex flex-wrap items-baseline gap-x-2">
                  <b>{r.company || "（名前なし）"}</b>
                  <span className="break-all font-mono text-xs text-slate-500">{r.recipient}</span>
                  <span className="text-xs text-slate-500">
                    返信 {new Date(r.replied_at).toLocaleDateString("ja-JP", { timeZone: "Asia/Tokyo" })}
                    {r.method === "form" ? "（フォームで送った先）" : ""}
                  </span>
                  {r.meeting_at && <span className="rounded bg-emerald-600 px-1.5 text-[10px] font-bold text-white">面談済み</span>}
                </div>
                {r.reply_note && <p className="mt-1 text-xs leading-relaxed text-slate-600">{r.reply_note}</p>}
              </li>
            ))}
          </ul>
        </section>
      )}

      <p className="mt-4">
        <Link href="/admin/sales/campaign" className="inline-flex min-h-[40px] items-center rounded-full border border-indigo-200 bg-indigo-50 px-4 text-sm font-bold text-indigo-700">
          塾向けご案内（学びのOS・無料お試し）を送る →
        </Link>
      </p>

      <section className="mt-8">
        <h2 className="text-lg font-bold text-slate-900">見込み先パイプライン</h2>
        <div className="mt-3 grid gap-4 sm:grid-cols-5">
          {[
            { label: "発見済み（合計）", value: leadsStats.total },
            { label: "新規（未着手）", value: leadsStats.byStatus.new },
            { label: "提案作成済み・承認待ち", value: leadsStats.byStatus.queued },
            { label: "送信済み", value: leadsStats.byStatus.contacted },
            { label: "除外", value: leadsStats.byStatus.excluded },
          ].map((t) => (
            <div key={t.label} className="rounded-2xl border border-slate-200 bg-white p-5">
              <p className="text-xs font-bold text-slate-500">{t.label}</p>
              <p className="mt-1 text-2xl font-bold text-slate-900">{t.value}</p>
            </div>
          ))}
        </div>
        {breakdown && (
          <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-5">
            <h3 className="text-sm font-bold text-slate-900">どこで減っているか（業種ごと）</h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-500">
              発見した見込み先のうち、サイトが分かった数、メールアドレスが拾えた数、フォームだけ分かった数、連絡先が何も拾えなかった数です。「連絡先なし」が多い業種は、連絡先の拾い方を直すと送れる先がふえます。
            </p>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full min-w-[560px] text-left text-xs">
                <thead className="text-slate-500">
                  <tr>
                    {["業種", "発見", "サイトあり", "メールあり", "フォームだけ", "連絡先なし", "送信済み"].map((h) => (
                      <th key={h} className="whitespace-nowrap border-b border-slate-200 px-2 py-1.5 font-bold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {breakdown.rows.map((r) => (
                    <tr key={r.pattern} className="border-b border-slate-100">
                      <td className="px-2 py-1.5 font-bold text-slate-700">{PATTERN_LABEL[r.pattern]}</td>
                      <td className="px-2 py-1.5">{r.total}</td>
                      <td className="px-2 py-1.5">
                        {r.withWebsite}（{pct(r.withWebsite, r.total)}）
                      </td>
                      <td className="px-2 py-1.5">
                        {r.withEmail}（{pct(r.withEmail, r.total)}）
                      </td>
                      <td className="px-2 py-1.5">
                        {r.formOnly}（{pct(r.formOnly, r.total)}）
                      </td>
                      <td className="px-2 py-1.5">
                        {r.noContact}（{pct(r.noContact, r.total)}）
                      </td>
                      <td className="px-2 py-1.5">{r.contacted}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-slate-500">
              除外の理由：
              {breakdown.excludedByReason
                .map(
                  (e) =>
                    `${({ no_contact: "連絡先なし", opt_out_notice: "営業お断りの表示", name_suppressed: "名前で除外", pattern_paused: "業種を止めている", bad_contact: "使えない連絡先", public_gakudo: "公立らしい学童", public_school: "公立らしい高校" } as Record<string, string>)[e.reason] ?? e.reason} ${e.count}件`,
                )
                .join("／")}
            </p>
          </div>
        )}
        {byPref && byPref.length > 0 && (
          <details className="mt-3 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs text-slate-600">
            <summary className="cursor-pointer font-bold text-slate-800">都道府県ごとの見込み先（連絡先あり／なし）</summary>
            <div className="mt-2 overflow-x-auto">
              <table className="min-w-full text-left tabular-nums">
                <thead>
                  <tr className="text-slate-500">
                    <th className="py-1 pr-3">都道府県</th>
                    <th className="py-1 pr-3">ぜんぶ</th>
                    <th className="py-1 pr-3">メールあり</th>
                    <th className="py-1 pr-3">フォームだけ</th>
                    <th className="py-1 pr-3">連絡先なし</th>
                    <th className="py-1 pr-3">連絡先ありの割合</th>
                  </tr>
                </thead>
                <tbody>
                  {byPref.map((r) => (
                    <tr key={r.pref} className="border-t border-slate-100">
                      <td className="py-1 pr-3">{r.pref}</td>
                      <td className="py-1 pr-3">{r.total}</td>
                      <td className="py-1 pr-3">{r.email}</td>
                      <td className="py-1 pr-3">{r.formOnly}</td>
                      <td className="py-1 pr-3">{r.none}</td>
                      <td className="py-1 pr-3">{r.total ? `${Math.round(((r.email + r.formOnly) / r.total) * 100)}%` : "—"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>
        )}
        {volume && (
          <p className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs leading-relaxed text-emerald-900">
            <b>営業の量</b>（日本時間）：きょう ― 新しく送れる先 メール{volume.today.newEmail}・フォームだけ{volume.today.newFormOnly}、見直しで戻った{volume.today.revived}、送った メール{volume.today.sentEmail}・フォーム{volume.today.sentForm}
            ／ きのう ― 新しく送れる先 メール{volume.yesterday.newEmail}・フォームだけ{volume.yesterday.newFormOnly}、見直しで戻った{volume.yesterday.revived}、送った メール{volume.yesterday.sentEmail}・フォーム{volume.yesterday.sentForm}
            ／ この7日 ― 新しく送れる先 メール{volume.week.newEmail}・フォームだけ{volume.week.newFormOnly}、見直しで戻った{volume.week.revived}、送った メール{volume.week.sentEmail}・フォーム{volume.week.sentForm}
          </p>
        )}
        {placesUsage && (
          <p className="mt-3 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs leading-relaxed text-slate-600">
            <b className="text-slate-800">見込み先を拾う回数（{placesUsage.month}・無料の回数の中におさめています）</b>
            ：サイトの URL つきの検索 {placesUsage.searchEnt}／{PLACES_SEARCH_ENT_CAP}回（きょうまでに使ってよいのは {pacedCap(PLACES_SEARCH_ENT_CAP)}回{PLACES_SEARCH_WITH_WEBSITE ? "・使用中" : "・止めています"}）、検索 {placesUsage.search}／{PLACES_SEARCH_CAP}回、くわしい情報 {placesUsage.details}／{PLACES_DETAILS_CAP}回。上限に届くと、その月はそこで止まり、翌月に続きから拾います。このアプリが数えた回数で、Google の請求の数字そのものではありません。
          </p>
        )}
        {yieldWeek && yieldWeek.runs > 0 && (
          <p className="mt-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs leading-relaxed text-slate-600">
            <b className="text-slate-800">発見の手ごたえ（ここ7日）</b>：{yieldWeek.runs}回・検索 {yieldWeek.searches}回 → 見つけた {yieldWeek.found}件 → 新しく足した {yieldWeek.added}件 → 連絡先があって「新規」になった {yieldWeek.contact}件
            {yieldWeek.searches > 0 ? `（検索1回あたり 連絡先のある先 ${Math.round((yieldWeek.contact / yieldWeek.searches) * 100) / 100}件）` : ""}
            。有料にしたときの見こみを考える材料です（12月11日から記録）。
          </p>
        )}
        {last && (
          <p className="mt-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs leading-relaxed text-slate-600">
            <b className="text-slate-800">発見の最後の1回</b>（{new Date(last.at).toLocaleString("ja-JP", { timeZone: "Asia/Tokyo" })}）：
            {last.harvest ? `探した ${last.harvest.combos}組・検索 ${last.harvest.searches}回 → 足した ${last.harvest.added}件（連絡先あり ${last.harvest.contact}件${last.harvest.parked ? `・準備中や売り出し中のサイト ${last.harvest.parked}件` : ""}）${last.harvest.capped ? "・無料の回数の上限で止まった" : ""}` : "発見の記録なし"}
            ／見直し {last.reinspect?.error ? `エラー：${last.reinspect.error}` : `${last.reinspect?.checked ?? 0}件 → 戻った ${last.reinspect?.revived ?? 0}件・営業お断り ${last.reinspect?.optedOut ?? 0}件・同じフォーム ${last.reinspect?.sameForm ?? 0}件・ページが開けない ${last.reinspect?.unreachable ?? 0}件（早めに見直す）・サイトの引っ越し ${last.reinspect?.moved ?? 0}件（新しい URL に直した）・準備中・売り出し中のドメイン ${last.reinspect?.parked ?? 0}件（あとまわし）・LINE や電話だけ ${last.reinspect?.lineTel ?? 0}件（あとまわし）・ほかの先と同じメール ${last.reinspect?.sameEmail ?? 0}件（使わない）`}
            ／URLの取りなおし {last.refetch?.error ? `エラー：${last.refetch.error}` : `${last.refetch?.checked ?? 0}件 → 見つかった ${last.refetch?.found ?? 0}件${last.refetch?.capped ? "（きょうの分の上限）" : ""}`}
          </p>
        )}
        {coverage && (
          <p className="mt-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs leading-relaxed text-slate-600">
            <b className="text-slate-800">探す「地域×キーワード」</b>：全部で {coverage.total}組。まだ探していない {coverage.never}組、探しなおしの時期（60日たった。たくさん見つかった組み合わせは30日） {coverage.due}組、最近探した {coverage.recent}組。まだ探していないものから先に回します。
          </p>
        )}
        {coverage && coverage.byKeyword.length > 0 && (
          <details className="mt-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs leading-relaxed text-slate-600">
            <summary className="cursor-pointer font-bold text-slate-800">キーワードごとの、見つかった数と新しく足した数</summary>
            <p className="mt-1">足した数が見つかった数よりずっと少ないキーワードは、ほかのキーワードと同じ塾が多い（ことばが重なっている）ということです。</p>
            <div className="mt-1 overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-slate-500">
                    <th className="py-1 pr-3">キーワード</th>
                    <th className="py-1 pr-3">探した組</th>
                    <th className="py-1 pr-3">見つかった</th>
                    <th className="py-1 pr-3">新しく足した</th>
                  </tr>
                </thead>
                <tbody>
                  {coverage.byKeyword.map((k) => (
                    <tr key={k.keyword} className="border-t border-slate-100">
                      <td className="py-1 pr-3">{k.keyword}</td>
                      <td className="py-1 pr-3">{k.searched}</td>
                      <td className="py-1 pr-3">{k.found}</td>
                      <td className="py-1 pr-3">
                        {k.added}（{pct(k.added, k.found)}）
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>
        )}
        {leadsStats.byStatus.queued > 0 && (
          <p className="mt-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-2 text-xs text-amber-800">
            「提案作成済み・承認待ち」が{leadsStats.byStatus.queued}件あります。毎朝の法人営業エージェントの報告（通知）に「送信OK」と返信すると、エージェントが「送信承認」ドキュメントを作り、次の平日09:30 JSTの送信ジョブが直近5日分の承認をまとめてメール送信します（フォーム宛ては12:30に自動入力・送信）。
          </p>
        )}
        <div className="mt-3 flex flex-wrap items-center gap-3 rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-3 text-xs text-indigo-900">
          <div className="flex-1 leading-relaxed">
            <p>
              承認待ちのうち、メールで送れる先: <span className="font-bold">{queuedWithEmail}件</span>
              {approvedWaiting > 0 && (
                <>
                  ／ 一括承認済み・送信待ち: <span className="font-bold">{approvedWaiting}件</span>
                </>
              )}
            </p>
            <p className="mt-1 text-indigo-700">
              まとめて承認すると、平日09:30の送信ジョブが1日の上限まで古い順に自動送信します（フォーム宛ては対象外）。
            </p>
          </div>
          {queuedWithEmail - approvedWaiting > 0 && (
            <form action={approveAllQueuedEmailsAction}>
              <button type="submit" className="rounded-full bg-indigo-600 px-4 py-2 font-bold text-white hover:bg-indigo-700">
                メール宛て{queuedWithEmail - approvedWaiting}件をまとめて承認
              </button>
            </form>
          )}
        </div>
        {leadsStats.byStatus.new > 0 && leadsStats.byStatus.queued === 0 && (
          <div className="mt-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs leading-relaxed text-rose-800">
            <p className="font-bold">「新規（未着手）」が{leadsStats.byStatus.new}件たまっていますが、「提案作成済み・承認待ち」に進んでいません。</p>
            <p className="mt-1">
              毎日05:50 JSTの自動処理（テンプレート提案の書き出し）が、Google ドライブへの書き込み権限不足で失敗している可能性があります。
              以下のサービスアカウントに、法人営業フォルダ（フォルダID: <span className="font-mono">{SALES_FOLDER_ID}</span>）を
              「編集者」権限で共有してください（現在は閲覧権限のみの可能性があります）。
            </p>
            <p className="mt-1 font-mono">{serviceAccountEmail ?? "（サービスアカウント未設定）"}</p>
            <p className="mt-1">共有し直せば、コードの変更なしに翌日の自動処理から解消します。</p>
          </div>
        )}
      </section>

      <section className="mt-10">
        <h2 className="text-lg font-bold text-slate-900">見込み先リスト（発見した順・新しい順）</h2>
        {leads.length === 0 ? (
          <p className="mt-3 text-sm text-slate-500">まだ見込み先の発見はありません。</p>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[820px] border-collapse text-sm">
              <thead>
                <tr>
                  {["発見日", "法人名", "パターン", "地域", "連絡先", "状態"].map((h) => (
                    <th key={h} className="border-b-2 border-slate-300 bg-slate-50 px-3 py-2 text-left font-bold text-slate-700">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {leads.map((l) => (
                  <tr key={l.id} className="align-top">
                    <td className="whitespace-nowrap border-b border-slate-200 px-3 py-2 text-slate-500">{fmt(l.discovered_at)}</td>
                    <td className="border-b border-slate-200 px-3 py-2 font-bold text-slate-900">{l.name}</td>
                    <td className="whitespace-nowrap border-b border-slate-200 px-3 py-2 text-slate-600">
                      {PATTERN_LABEL[l.pattern_key]}
                      {l.activity_label ? `（${l.activity_label}）` : ""}
                    </td>
                    <td className="whitespace-nowrap border-b border-slate-200 px-3 py-2 text-slate-600">{l.pref ?? "—"}</td>
                    <td className="border-b border-slate-200 px-3 py-2 text-xs text-slate-500">
                      {l.contact_email ?? l.contact_form_url ?? (l.exclude_reason === "no_contact" ? "連絡先なし" : "—")}
                    </td>
                    <td className="whitespace-nowrap border-b border-slate-200 px-3 py-2">
                      <span className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${STATUS_COLOR[l.status]}`}>{STATUS_LABEL[l.status]}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="mt-8 grid gap-4 sm:grid-cols-4">
        {[
          { label: "送信数", value: stats.sent },
          { label: "開封", value: `${stats.opened}（${openRate}%）` },
          { label: "返信", value: `${stats.replied}（${replyRate}%）` },
          { label: "面談", value: stats.meeting },
        ].map((t) => (
          <div key={t.label} className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-bold text-slate-500">{t.label}</p>
            <p className="mt-1 text-2xl font-bold text-slate-900">{t.value}</p>
          </div>
        ))}
      </section>

      {byVariant && (
        <section className="mt-8">
          <h2 className="text-lg font-bold text-slate-900">文面の比べ（11/15〜・塾／高校／通信制サポート校）</h2>
          <p className="mt-1 text-sm text-slate-500">法人名で3種類に分けて送っています。件名で種類を見分けます。各100通ほど送ったところで比べます。</p>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[560px] border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-left text-slate-500">
                  <th className="py-2 pr-4">文面</th>
                  <th className="py-2 pr-4">送信</th>
                  <th className="py-2 pr-4">開封</th>
                  <th className="py-2 pr-4">返信</th>
                  <th className="py-2 pr-4">面談</th>
                </tr>
              </thead>
              <tbody>
                {VARIANTS.map((v) => {
                  const s = byVariant[v];
                  return (
                    <tr key={v} className="border-b border-slate-100">
                      <td className="py-2 pr-4 font-bold text-slate-900">{VARIANT_LABEL[v]}</td>
                      <td className="py-2 pr-4">{s.sent}</td>
                      <td className="py-2 pr-4">{s.opened}（{pct(s.opened, s.sent)}）</td>
                      <td className="py-2 pr-4">{s.replied}（{pct(s.replied, s.sent)}）</td>
                      <td className="py-2 pr-4">{s.meeting}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {formReasons && (formReasons.skipped.length > 0 || formReasons.failed.length > 0) && (
        <section className="mt-10">
          <h2 className="text-lg font-bold text-slate-900">フォーム宛て：見送り・失敗の理由</h2>
          <p className="mt-2 text-xs leading-relaxed text-slate-500">
            理由の文を、大きな分類にまとめて数えています。「直せるかも」は、送信の作りを直せば届く見こみがある分類です。画像認証・営業お断り・問い合わせ以外のフォームは、送らないのが正しいので直しません。
          </p>
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            {(
              [
                ["見送り", formReasons.skipped],
                ["失敗", formReasons.failed],
              ] as const
            ).map(([title, rows]) => (
              <div key={title} className="rounded-2xl border border-slate-200 bg-white p-5">
                <h3 className="text-sm font-bold text-slate-900">
                  {title}（{rows.reduce((a, r) => a + r.count, 0)}件）
                </h3>
                <ul className="mt-2 space-y-1 text-xs text-slate-700">
                  {rows.map((r) => (
                    <li key={r.label} className="flex items-baseline justify-between gap-3">
                      <span>
                        {r.label}
                        {r.fixable && <span className="ml-1.5 rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold text-amber-800">直せるかも</span>}
                      </span>
                      <span className="font-bold tabular-nums">{r.count}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs text-slate-600">
            ここ7日に並べた分のうち：見送り <span className="font-bold tabular-nums">{formReasons.recent7.skipped}</span>件・失敗{" "}
            <span className="font-bold tabular-nums">{formReasons.recent7.failed}</span>件
          </p>
          {formReasons.unconfirmedByKind.length > 0 && (
            <p className="mt-2 text-xs leading-relaxed text-slate-600">
              「完了表示を確認できない」のフォームの作り：
              {formReasons.unconfirmedByKind.map((k) => `${KIND_LABEL[k.kind] ?? k.kind} ${k.count}件`).join("・")}
              （12月11日から記録。多い作りから、完了の見分け方を足します）
            </p>
          )}
          {formReasons.missingFields.length > 0 && (
            <div className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 p-5">
              <h3 className="text-sm font-bold text-slate-900">答えられなかった必須項目（ここ30日・多い順）</h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                上の方の項目に正しく答えられるようにすると、届く数が増える見こみです。事実でない答えは入れません（わからない項目は見送りのままにします）。
                全期間で数えると、すでに直した項目（住所・郵便番号は12月11日から入れています）がいつまでも上位に残るので、ここ30日ぶんを出しています。
              </p>
              <ul className="mt-2 flex flex-wrap gap-1.5 text-xs">
                {formReasons.missingFields.map((f) => (
                  <li key={f.name} className="rounded-full bg-white px-2.5 py-1 text-slate-700 ring-1 ring-amber-200">
                    {f.name} <span className="font-bold tabular-nums">{f.count}</span>
                  </li>
                ))}
              </ul>
              {formReasons.missingFieldsAll.length > 0 && (
                <details className="mt-3">
                  <summary className="cursor-pointer text-xs text-slate-600">全期間ぶんも見る（直した項目が残っているか確かめる用）</summary>
                  <ul className="mt-2 flex flex-wrap gap-1.5 text-xs">
                    {formReasons.missingFieldsAll.map((f) => (
                      <li key={f.name} className="rounded-full bg-white/70 px-2.5 py-1 text-slate-500 ring-1 ring-amber-100">
                        {f.name} <span className="font-bold tabular-nums">{f.count}</span>
                      </li>
                    ))}
                  </ul>
                </details>
              )}
            </div>
          )}
        </section>
      )}

      <section className="mt-10">
        <h2 className="text-lg font-bold text-slate-900">送信アクション履歴（新しい順）</h2>
        {recent.length === 0 ? (
          <p className="mt-3 text-sm text-slate-500">まだ送信はありません。</p>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[900px] border-collapse text-sm">
              <thead>
                <tr>
                  {["送信日", "法人名", "宛先", "状態", "開封", "返信", "面談", "メモ"].map((h) => (
                    <th key={h} className="border-b-2 border-slate-300 bg-slate-50 px-3 py-2 text-left font-bold text-slate-700">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {recent.map((r) => (
                  <tr key={r.id} className="align-top">
                    <td className="whitespace-nowrap border-b border-slate-200 px-3 py-2 text-slate-500">{fmt(r.sent_at ?? r.created_at)}</td>
                    <td className="border-b border-slate-200 px-3 py-2 font-bold text-slate-900">{r.company || "—"}</td>
                    <td className="border-b border-slate-200 px-3 py-2 text-slate-600">{r.recipient}</td>
                    <td className="whitespace-nowrap border-b border-slate-200 px-3 py-2 text-slate-600">{OUTREACH_STATUS_LABEL[`${r.method}:${r.status}`] ?? OUTREACH_STATUS_LABEL[r.status] ?? r.status}</td>
                    <td className="whitespace-nowrap border-b border-slate-200 px-3 py-2 text-slate-500">{fmt(r.opened_at)}</td>
                    <td className="whitespace-nowrap border-b border-slate-200 px-3 py-2 text-slate-500">{fmt(r.replied_at)}</td>
                    <td className="whitespace-nowrap border-b border-slate-200 px-3 py-2 text-slate-500">{fmt(r.meeting_at)}</td>
                    {/* 見送り・失敗の理由は、最初の一文（80字まで）だけ出し、全文はマウスを重ねると見える（2026-12-11 S49） */}
                    <td
                      className="border-b border-slate-200 px-3 py-2 text-xs text-slate-500"
                      title={r.status === "skipped" || r.status === "failed" ? (r.error ?? undefined) : undefined}
                    >
                      {r.reply_note ||
                        (r.status === "skipped" || r.status === "failed"
                          ? (r.error ?? "").split(/。|画面:/)[0].slice(0, 80) + ((r.error ?? "").length > 80 ? "…" : "")
                          : "") ||
                        ""}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <p className="mt-10 text-xs text-slate-400">
        <Link href="/admin/guide" className="underline underline-offset-2">
          SEO記事ダッシュボードへ
        </Link>
      </p>
    </main>
  );
}
