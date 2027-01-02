import type { Metadata } from "next";
import Link from "next/link";
import { isAdminUser } from "@/lib/metrics/admin-auth";
import { buildMetricsReport, FUNNEL_EVENTS, type MetricsReport } from "@/lib/metrics/sources";
import { START_D_START, START_TEST_START, START_VARIANTS } from "@/lib/start/ab";
import { startCounts } from "@/lib/start/counter";

// /admin: 社内向けダッシュボード (@bluespring.co.jp でログインした人だけ)。
// GA4 / Search Console / Supabase / Stripe を1画面にまとめる。
// 検索エンジンには載せない (robots: noindex)。

export const metadata: Metadata = {
  title: "管理ダッシュボード｜アオハルOS",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

const APP_LABEL: Record<string, string> = {
  tensakun: "テンサクン",
  shiboriyu: "しぼりゆ",
  mensatsu: "メンサツ",
  "jiko-kotei": "ジココーテー",
  "16color": "16カラー",
  jikoapi: "ジコアピ",
  "career-design": "キャリデザ",
  edufit: "edufit",
  campuscope: "キャンパスコープ",
  "corporate-scope": "コーポレートスコープ",
};

const EVENT_LABEL: Record<string, string> = {
  segment_click: "分岐カード",
  try_entry_click: "/try 入口",
  parents_cta_click: "保護者CTA",
  share_to_child: "子に送る",
  sign_up_click: "登録クリック",
  guide_cta_click: "記事CTA",
  tensaku_full_rescore: "書き直して再添削",
  voice_submit: "声が届いた",
  season_offer_view: "パスの案内を見た",
  bin_link_click: "学習便の案内クリック",
  bin_guide_click: "学習便 入口→ご案内",
  bin_apply_click: "学習便 申込フォームを開く",
  bin_free_click: "学習便 案内から無料のページへ",
  ask_parent_link: "保護者リンク作成",
  begin_checkout: "決済開始",
  purchase: "購入",
};

function sum(nums: number[]) {
  return nums.reduce((a, b) => a + b, 0);
}

function fmt(n: number) {
  return n.toLocaleString("ja-JP");
}

function md(d: string) {
  return `${Number(d.slice(5, 7))}/${Number(d.slice(8, 10))}`;
}

function Tile({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4">
      <p className="text-[11px] font-bold text-slate-500">{label}</p>
      <p className="mt-1 text-2xl font-bold tabular-nums text-slate-900">{value}</p>
      {sub && <p className="mt-1 text-[11px] text-slate-400">{sub}</p>}
    </div>
  );
}

function SourceError({ name, error }: { name: string; error?: string }) {
  return (
    <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-800">
      <p className="font-bold">{name} のデータを取得できませんでした</p>
      <p className="mt-1 break-all font-mono text-[11px]">{error}</p>
    </div>
  );
}

export default async function AdminPage({
  searchParams,
}: {
  searchParams: Promise<{ days?: string }>;
}) {
  const admin = await isAdminUser();
  if (!admin.ok) {
    return (
      <main className="mx-auto max-w-2xl px-6 py-24 text-center">
        <h1 className="text-xl font-bold text-slate-900">管理ダッシュボード</h1>
        <p className="mt-3 text-sm text-slate-500">
          社内アカウント（@bluespring.co.jp）でログインすると表示されます。
        </p>
        <Link href="/" className="mt-6 inline-block text-sm font-bold text-indigo-600 underline underline-offset-2">
          トップへ戻る
        </Link>
      </main>
    );
  }

  const params = await searchParams;
  const daysRaw = Number(params.days ?? "14");
  const days = Number.isFinite(daysRaw) ? Math.min(Math.max(Math.round(daysRaw), 7), 90) : 14;
  const report: MetricsReport = await buildMetricsReport(days);

  const ga = report.ga4.data;
  const gsc = report.searchConsole.data;
  const usage = report.usage.data;
  const stripe = report.stripe.data;

  const dates = usage?.usageDaily.map((r) => r.date) ?? ga?.daily.map((r) => r.date) ?? [];
  const gaByDate = new Map(ga?.daily.map((r) => [r.date, r]) ?? []);
  const gscByDate = new Map(gsc?.daily.map((r) => [r.date, r]) ?? []);
  const signupByDate = new Map(usage?.signupsDaily.map((r) => [r.date, r.signups]) ?? []);
  const usageByDate = new Map(usage?.usageDaily.map((r) => [r.date, r]) ?? []);

  const totalSessions = sum(ga?.daily.map((r) => r.sessions) ?? []);
  const totalSignups = sum(usage?.signupsDaily.map((r) => r.signups) ?? []);
  const totalCompletions = sum(Object.values(usage?.completionsByApp ?? {}));
  const totalClicks = sum(gsc?.daily.map((r) => r.clicks) ?? []);
  const eventTotals = Object.fromEntries(
    FUNNEL_EVENTS.map((e) => [e, sum(ga?.daily.map((r) => r.events[e] ?? 0) ?? [])])
  );

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-indigo-600">アオハルOS ／ 社内</p>
          <h1 className="mt-1 text-2xl font-bold text-slate-900">管理ダッシュボード</h1>
          <p className="mt-1 text-xs text-slate-400">
            {admin.email} ・ 生成 {new Date(report.generatedAt).toLocaleString("ja-JP", { timeZone: "Asia/Tokyo" })} ・
            直近 {days} 日
          </p>
        </div>
        <nav className="flex gap-2 text-xs">
          {[7, 14, 30, 90].map((d) => (
            <Link
              key={d}
              href={`/admin?days=${d}`}
              className={`rounded-full border px-3 py-1 font-bold ${
                d === days ? "border-indigo-600 bg-indigo-600 text-white" : "border-slate-200 text-slate-600"
              }`}
            >
              {d}日
            </Link>
          ))}
          <a
            href={`/api/admin/metrics?days=${days}`}
            className="rounded-full border border-slate-200 px-3 py-1 font-bold text-slate-600"
          >
            JSON
          </a>
          <Link
            href={`/admin/social?days=${days}`}
            className="rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 font-bold text-indigo-700"
          >
            配信ダッシュボード →
          </Link>
          <Link
            href="/admin/sales"
            className="rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 font-bold text-indigo-700"
          >
            法人営業ダッシュボード →
          </Link>
          <Link
            href="/admin/team-pass"
            className="rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 font-bold text-indigo-700"
          >
            お試し用の招待コード →
          </Link>
          <Link
            href="/admin/voices"
            className="rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 font-bold text-indigo-700"
          >
            利用者の声 →
          </Link>
          <Link
            href="/admin/plus"
            className="rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 font-bold text-indigo-700"
          >
            プラスルームのコード →
          </Link>
        </nav>
      </div>

      <section className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <Tile label={`セッション（${days}日）`} value={ga ? fmt(totalSessions) : "—"} sub="GA4" />
        <Tile label={`新規登録（${days}日）`} value={usage ? fmt(totalSignups) : "—"} sub={usage ? `累計 ${fmt(usage.totalUsers)} 人` : "Supabase"} />
        <Tile
          label={`結果まで到達（${days}日）`}
          value={usage ? fmt(totalCompletions) : "—"}
          sub="添削レポート・評価レポート・構成案"
        />
        <Tile
          label="有料契約"
          value={stripe ? fmt(stripe.activeSubscriptions) : "—"}
          sub={stripe ? `MRR ¥${fmt(stripe.mrrJpy)}${stripe.pastDue ? ` ・ 支払遅延 ${stripe.pastDue}` : ""}` : "Stripe"}
        />
        <Tile label={`検索クリック（${days}日）`} value={gsc ? fmt(totalClicks) : "—"} sub="Search Console（2日遅れ）" />
      </section>

      <StartAbSection counts={await startCounts().catch(() => null)} />
      <LearnFlowSection flow={ga?.learnFlow ?? null} days={days} />

      <div className="mt-4 space-y-3">
        {!report.ga4.ok && <SourceError name="GA4" error={report.ga4.error} />}
        {!report.searchConsole.ok && <SourceError name="Search Console" error={report.searchConsole.error} />}
        {!report.usage.ok && <SourceError name="Supabase" error={report.usage.error} />}
        {!report.stripe.ok && <SourceError name="Stripe" error={report.stripe.error} />}
      </div>

      <section className="mt-10">
        <h2 className="text-sm font-bold text-slate-900">ファネル（{days}日合計）</h2>
        <div className="mt-3 grid gap-2 sm:grid-cols-4 lg:grid-cols-8">
          {FUNNEL_EVENTS.map((e) => (
            <div key={e} className="rounded-xl border border-slate-200 bg-white px-3 py-2">
              <p className="text-[10px] font-bold text-slate-500">{EVENT_LABEL[e] ?? e}</p>
              <p className="text-lg font-bold tabular-nums text-slate-900">{ga ? fmt(eventTotals[e]) : "—"}</p>
            </div>
          ))}
        </div>
        {usage && (
          <p className="mt-3 text-xs text-slate-500">
            プラン別ユーザー：
            {Object.entries(usage.usersByPlan)
              .map(([p, n]) => `${p} ${fmt(n)}`)
              .join(" ／ ")}
            。結果到達の内訳：
            {Object.entries(usage.completionsByApp).length
              ? Object.entries(usage.completionsByApp)
                  .map(([a, n]) => `${APP_LABEL[a] ?? a} ${fmt(n)}`)
                  .join(" ／ ")
              : "まだありません"}
          </p>
        )}
      </section>

      <section className="mt-10">
        <h2 className="text-sm font-bold text-slate-900">日次推移</h2>
        <div className="mt-3 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
          <table className="w-full min-w-[720px] text-xs">
            <thead>
              <tr className="bg-slate-50 text-left font-bold text-slate-500">
                <th className="px-3 py-2">日付</th>
                <th className="px-3 py-2 text-right">セッション</th>
                <th className="px-3 py-2 text-right">新規U</th>
                <th className="px-3 py-2 text-right">登録クリック</th>
                <th className="px-3 py-2 text-right">新規登録</th>
                <th className="px-3 py-2 text-right">利用（全）</th>
                <th className="px-3 py-2 text-right">テンサクン</th>
                <th className="px-3 py-2 text-right">しぼりゆ</th>
                <th className="px-3 py-2 text-right">メンサツ</th>
                <th className="px-3 py-2 text-right">検索表示</th>
                <th className="px-3 py-2 text-right">検索クリック</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 tabular-nums">
              {[...dates].reverse().map((d) => {
                const g = gaByDate.get(d);
                const s = gscByDate.get(d);
                const u = usageByDate.get(d);
                return (
                  <tr key={d}>
                    <td className="px-3 py-1.5 font-mono text-slate-500">{md(d)}</td>
                    <td className="px-3 py-1.5 text-right">{g ? fmt(g.sessions) : "—"}</td>
                    <td className="px-3 py-1.5 text-right">{g ? fmt(g.newUsers) : "—"}</td>
                    <td className="px-3 py-1.5 text-right">{g ? fmt(g.events.sign_up_click ?? 0) : "—"}</td>
                    <td className="px-3 py-1.5 text-right font-bold">{fmt(signupByDate.get(d) ?? 0)}</td>
                    <td className="px-3 py-1.5 text-right">{u ? fmt(u.total) : "—"}</td>
                    <td className="px-3 py-1.5 text-right">{u ? fmt(u.byApp.tensakun ?? 0) : "—"}</td>
                    <td className="px-3 py-1.5 text-right">{u ? fmt(u.byApp.shiboriyu ?? 0) : "—"}</td>
                    <td className="px-3 py-1.5 text-right">{u ? fmt(u.byApp.mensatsu ?? 0) : "—"}</td>
                    <td className="px-3 py-1.5 text-right">{s ? fmt(s.impressions) : "—"}</td>
                    <td className="px-3 py-1.5 text-right">{s ? fmt(s.clicks) : "—"}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-10 grid gap-6 lg:grid-cols-3">
        <div>
          <h2 className="text-sm font-bold text-slate-900">流入チャネル</h2>
          <ul className="mt-3 space-y-1 text-xs">
            {(ga?.channels ?? []).map((c) => (
              <li key={c.channel} className="flex justify-between rounded-lg bg-white px-3 py-1.5 ring-1 ring-slate-100">
                <span className="text-slate-700">{c.channel}</span>
                <span className="font-bold tabular-nums">{fmt(c.sessions)}</span>
              </li>
            ))}
            {ga && ga.channels.length === 0 && <li className="text-slate-400">データなし</li>}
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-bold text-slate-900">閲覧の多いページ</h2>
          <ul className="mt-3 space-y-1 text-xs">
            {(ga?.pages ?? []).map((p) => (
              <li key={p.path} className="flex justify-between gap-2 rounded-lg bg-white px-3 py-1.5 ring-1 ring-slate-100">
                <span className="truncate font-mono text-slate-700">{p.path}</span>
                <span className="shrink-0 font-bold tabular-nums">{fmt(p.views)}</span>
              </li>
            ))}
            {ga && ga.pages.length === 0 && <li className="text-slate-400">データなし</li>}
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-bold text-slate-900">検索クエリ（上位）</h2>
          <ul className="mt-3 space-y-1 text-xs">
            {(gsc?.queries ?? []).map((q) => (
              <li key={q.query} className="flex justify-between gap-2 rounded-lg bg-white px-3 py-1.5 ring-1 ring-slate-100">
                <span className="truncate text-slate-700">{q.query}</span>
                <span className="shrink-0 tabular-nums text-slate-500">
                  {fmt(q.clicks)} / {fmt(q.impressions)} ・ {q.position}位
                </span>
              </li>
            ))}
            {gsc && gsc.queries.length === 0 && <li className="text-slate-400">まだ検索流入がありません</li>}
          </ul>
        </div>
      </section>

      <SearchPagesSection gsc={gsc} />

      <footer className="mt-12 text-[11px] text-slate-400">
        新規登録＝アオハルOSにログインして subscriptions 行が作られたユーザー数。結果まで到達＝テンサクン採点・メンサツ評価レポート・しぼりゆ構成案の完走回数。
      </footer>
    </main>
  );
}

// 入口ページ (/start) の ABC テスト (lib/start/ab.ts)。表示・ボタン・登録の完了の数と、表示あたりの割合
const START_LABEL: Record<string, string> = { a: "A　塾に行く前に、まずここで", b: "B　きょうの時間割", c: "C　月謝ゼロで、どこまで", d: `D　えらぶと、きょうの1歩（${START_D_START}〜）` };
function StartAbSection({ counts }: { counts: Awaited<ReturnType<typeof startCounts>> | null }) {
  const pct = (a: number, b: number) => (b ? `${((a / b) * 100).toFixed(1)}%` : "—");
  return (
    <section className="mt-10">
      <h2 className="text-sm font-bold text-slate-900">
        入口ページ /start の ABC テスト（{START_TEST_START}〜・累計）
      </h2>
      {!counts ? (
        <p className="mt-2 text-xs text-slate-500">数を読めませんでした。</p>
      ) : (
        <div className="mt-3 overflow-x-auto rounded-lg border border-slate-200 bg-white">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-xs text-slate-500">
              <tr>
                <th className="px-3 py-2 text-left">案</th>
                <th className="px-3 py-2 text-right">表示</th>
                <th className="px-3 py-2 text-right">ボタン</th>
                <th className="px-3 py-2 text-right">登録の完了</th>
                <th className="px-3 py-2 text-right">登録率（表示あたり）</th>
              </tr>
            </thead>
            <tbody>
              {START_VARIANTS.map((v) => (
                <tr key={v} className="border-t border-slate-100">
                  <td className="px-3 py-1.5">{START_LABEL[v]}</td>
                  <td className="px-3 py-1.5 text-right">{fmt(counts[v].view)}</td>
                  <td className="px-3 py-1.5 text-right">{fmt(counts[v].cta)}</td>
                  <td className="px-3 py-1.5 text-right">{fmt(counts[v].signup)}</td>
                  <td className="px-3 py-1.5 text-right font-bold">{pct(counts[v].signup, counts[v].view)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="px-3 py-2 text-xs text-slate-500">確認用の表示（?v=a など）は数えません。登録の完了は、14日以内に /start を見た端末での登録です。D は途中から足したので、A〜C とは数えはじめた日がちがいます（割合でくらべてください）。案ごとに表示が数百ずつになるまでは、差は偶然の範囲のことが多いです。</p>
        </div>
      )}
    </section>
  );
}

// アオハルラーンの流れ（2026-12-16 戦略キュー S02）。単元ページに着いてから、ためす・わかる・教える・報告までの回数と人数。
// 「着いた人あたり」は、単元ページを開いた人数（unit_land）で割った割合。unit_land を数えはじめる前の日は 0 になる。
const LEARN_FLOW_LABEL: Record<string, string> = {
  parents_view: "保護者の方へ（/parents）：開いた",
  parents_grade_pick: "保護者の方へ：お子さんの学年をえらんだ",
  toc_scene_click: "場面カード：リンクをおした（保護者の方へ・はじめての方へ）",
  show_parent: "おうちの人に見せる：おした（はじめての方へ）",
  adult_door_click: "印刷する方へ：保護者の方・先生のページへ進んだ",
  site_guide_click: "このサイトでできること：はじめての方へ進んだ（単元ページ）",
  start_pick: "はじめての方へ D案：だれが使うかをえらんだ",
  course_open: "直前コース：ページを開いた",
  course_top_step: "直前コース：最初の画面のボタンをおした（新しい形）",
  course_diag_start: "直前コース：診断の模試を開いた",
  learn_top_view: "アオハルラーン新しい表紙：開いた",
  learn_top_grade: "アオハルラーン新しい表紙：学年の棚をえらんだ",
  learn_top_subject: "アオハルラーン新しい表紙：教科をひらいた",
  learn_top_unit: "アオハルラーン新しい表紙：単元へ進んだ",
  learn_top_book: "アオハルラーン新しい表紙：「1冊ひらいてみる」をさわった",
  learn_top_cover: "アオハルラーン新しい表紙：ほかの棚（模試・プリントなど）へ進んだ",
  jishu_view: "アオハル自習室：入口を開いた",
  jishu_cta_click: "アオハル自習室：入口のボタン（自由席・見守りコース）をおした",
  jishu_link_click: "アオハル自習室：表紙の「保護者の方へ」から入口へ",
  mimamori_view: "見守りコース：保護者の方のページを開いた",
  mimamori_apply: "見守りコース：「お支払いの画面へ進む」をおした",
  mimamori_cancel: "見守りコース：解約するをおした",
  mimamori_report_view: "見守りコース：図でみる1枚レポートを見た（見本をふくむ）",
  mimamori_report_open: "見守りコース：設定ページからレポートを開いた",
  mimamori_report_print: "見守りコース：レポートの印刷をおした",
  juku_report_view: "教室版：月ごとの学習レポートを開いた（見本をふくむ）",
  juku_report_print: "教室版：月ごとの学習レポートの印刷をおした",
  price_pick: "料金（場面でえらぶ）：「あと、どのくらい直しますか」をえらび直した",
  home_exam_click: "表紙（入試の直前）：コースへの入口・上の帯をおした",
  home_top_click: "表紙（2027-01-02 からの形）：数・入口・棚・先生の欄をおした",
  toki_home_view: "冬期講習：入口を開いた",
  toki_grade_view: "冬期講習：学年のページを開いた",
  toki_band_click: "冬期講習：ページの上の案内をおした",
  toki_here_view: "冬期講習：単元ページで「ここから始める」を見た",
  toki_cal_add: "冬期講習：カレンダーに入れるをおした",
  toki_home_how: "冬期講習：ホーム画面に置くやり方を開いた",
  toki_start: "冬期講習：時間割を始めた（コース）",
  toki_koma_open: "冬期講習：コマを開いた",
  toki_stamp: "冬期講習：出席スタンプをおした",
  toki_stamp3: "冬期講習：スタンプが3こになった",
  toki_test_done: "冬期講習：たしかめテストを終えた",
  toki_saka_open: "冬期講習：前の学年へさかのぼった",
  toki_shuryo: "冬期講習：修了した",
  toki_print: "冬期講習：時間割の印刷をおした",
  toki_cert_print: "冬期講習：修了証の印刷をおした",
  toki_cert_send: "冬期講習：修了証を送った",
  toki_cert_view: "冬期講習：修了証を開かれた（送られた先）",
  matsu_home_view: "学年末：入口を開いた",
  matsu_grade_view: "学年末：学年のページを開いた",
  matsu_set_view: "学年末：プリントセットを開いた",
  matsu_print: "学年末：時間割の印刷をおした",
  shukudai_view: "冬休み：宿題セットを開いた（先生）",
  shukudai_print: "冬休み：宿題セットの印刷をおした",
  hogosha_view: "冬休み：保護者のページを開いた",
  oshogatsu_view: "冬休み：お正月のページを開いた",
  karuta_print: "冬休み：かるたの印刷をおした",
  sugoroku_print: "冬休み：すごろくの印刷をおした",
  unit_land: "単元ページに着いた",
  unit_try_start: "3問でためす：始めた",
  unit_try_done: "3問でためす：終えた",
  jugyo_start: "止まる授業：始めた",
  jugyo_complete: "止まる授業：見終えた",
  moshi_start: "単元模試：始めた",
  moshi_finish: "単元模試：終えた",
  unit_teach_start: "えらんで教える：始めた",
  unit_teach_done: "えらんで教える：終えた",
  oshieru_ai_start: "オシエル（AI）：始めた",
  oshieru_ai_complete: "オシエル（AI）：終えた",
  report_card_make: "成果カード：作った",
  report_card_send: "成果カード：送った",
  report_view: "成果カード：開かれた（保護者の画面）",
  gakushubin_signup: "学習便：登録",
  tut_pain: "チュートリアル：あるあるを選んだ",
  tut_demo_done: "チュートリアル：体験を終えた",
  tut_declare: "チュートリアル：宣言した",
  tut_first_unit_done: "チュートリアル：最初の1単元を終えた",
  matome_view: "まとめ：開いた",
  matome_print: "まとめ：印刷をおした",
  matome_test_view: "一問一答：開いた",
  matome_test_print: "一問一答：印刷をおした",
  worksheet_view: "プリント：開いた",
  worksheet_print: "プリント：印刷をおした",
  worksheet_set_view: "プリント集（学年・科目）：開いた",
  worksheet_pack_view: "まとめて印刷：開いた",
  worksheet_pack_print: "まとめて印刷：印刷をおした",
  fuyu_plan_make: "冬休みの計画：作った",
  fuyu_print: "冬休みの計画：印刷をおした",
  fuyu_unit_open: "冬休みの計画：単元を開いた",
  fuyu_test_open: "冬休みの計画：一問一答を開いた",
  ato_nannichi_view: "あと何日：開いた",
  koko_guide_view: "県別ガイド：開いた",
  classroom_share_click: "Classroom で配る：おした",
  page_send: "ページを送る（LINE・コピー・共有）：おした",
  link_snippet_copy: "リンクの文をコピー（先生向け）：おした",
  kyotsu_chokuzen_view: "共通テストの直前チェック：開いた",
  kyotsu_chokuzen_print: "共通テストの直前チェック：印刷をおした",
  nyushi_matome_view: "高校入試の総まとめ：開いた",
  nyushi_matome_print: "高校入試の総まとめ：印刷をおした",
  sengen_view_maker: "宣言カード：作る画面を開いた",
  sengen_make: "宣言カード：作った",
  sengen_send: "宣言カード：送った",
  sengen_card_view: "宣言カード：開かれた（送られた先）",
  jigaku_view: "自学ノートのネタ：開いた",
  gakunen_view: "学年の総復習：開いた",
  gakunen_test_view: "学年まとめテスト：開いた",
  gakunen_test_print: "学年まとめテスト：印刷をおした",
  yogo_view: "用語集：開いた",
  yogo_print: "用語集：印刷をおした",
  yogo_cards_view: "暗記カード：開いた",
  yogo_cards_done: "暗記カード：さいごまでめくった",
  yogo_cards_print: "暗記カード：印刷をおした",
  hyakunin_view: "百人一首：開いた",
  hyakunin_print: "百人一首：印刷をおした",
  hyakunin_quiz_start: "百人一首 下の句えらび：始めた",
  hyakunin_quiz_done: "百人一首 下の句えらび：終えた",
  himekuri_view: "日めくりカウントダウン：開いた",
  himekuri_print: "日めくりカウントダウン：印刷をおした",
  hyakunin_test_view: "百人一首テスト：開いた",
  hyakunin_test_print: "百人一首テスト：印刷をおした",
  testmaker_view: "範囲テストメーカー：開いた",
  testmaker_make: "範囲テストメーカー：単元をえらんでテストができた",
  testmaker_print: "範囲テストメーカー：印刷をおした",
  kimariji_view: "百人一首の決まり字：開いた",
  kimariji_print: "百人一首の決まり字：印刷をおした",
  kimariji_quiz_start: "決まり字で札をとる：始めた",
  kimariji_quiz_done: "決まり字で札をとる：終えた",
};
function LearnFlowSection({ flow, days }: { flow: { event: string; count: number; users: number }[] | null; days: number }) {
  const land = flow?.find((f) => f.event === "unit_land")?.users ?? 0;
  const pct = (a: number) => (land ? `${((a / land) * 100).toFixed(1)}%` : "—");
  return (
    <section className="mt-10">
      <h2 className="text-sm font-bold text-slate-900">アオハルラーンの流れ（{days}日合計）</h2>
      {!flow ? (
        <p className="mt-2 text-xs text-slate-500">数を読めませんでした。</p>
      ) : (
        <div className="mt-3 overflow-x-auto rounded-lg border border-slate-200 bg-white">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-xs text-slate-500">
              <tr>
                <th className="px-3 py-2 text-left">できごと</th>
                <th className="px-3 py-2 text-right">回数</th>
                <th className="px-3 py-2 text-right">人数</th>
                <th className="px-3 py-2 text-right">着いた人あたり</th>
              </tr>
            </thead>
            <tbody>
              {flow.map((f) => (
                <tr key={f.event} className="border-t border-slate-100">
                  <td className="px-3 py-1.5">{LEARN_FLOW_LABEL[f.event] ?? f.event}</td>
                  <td className="px-3 py-1.5 text-right tabular-nums">{fmt(f.count)}</td>
                  <td className="px-3 py-1.5 text-right tabular-nums">{fmt(f.users)}</td>
                  <td className="px-3 py-1.5 text-right font-bold tabular-nums">{f.event === "unit_land" ? "—" : pct(f.users)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="px-3 py-2 text-xs text-slate-500">
            GA4 のイベントごとの回数と人数です。「着いた人あたり」は、単元ページに着いた人数で割った割合です（同じ人を追いかけた数ではありません）。単元ページに着いた数は、2026年12月16日のパッチを本番に出した日から数えます。
          </p>
        </div>
      )}
    </section>
  );
}

// 検索から来たページ (クリックの多い順) と、そのページの検索語 (/guide/ と /learn/。Google が伏せていない分だけ)
function SearchPagesSection({ gsc }: { gsc: MetricsReport["searchConsole"]["data"] }) {
  if (!gsc?.pages?.length) return null;
  const qsOf = new Map<string, { q: string; c: number; imp: number }[]>();
  for (const r of [...(gsc.pageQueries ?? []), ...(gsc.learnPageQueries ?? [])]) {
    const a = qsOf.get(r.page) ?? [];
    if (!a.some((x) => x.q === r.query)) a.push({ q: r.query, c: r.clicks, imp: r.impressions });
    qsOf.set(r.page, a);
  }
  const n = (x: number) => x.toLocaleString("ja-JP");
  return (
    <section className="mt-10">
      <h2 className="text-sm font-bold text-slate-900">検索の入口ページ（クリックの多い順・上位30）</h2>
      <p className="mt-1 text-[11px] text-slate-500">検索語は Google が見せている分だけ（多くのクリックは検索語が伏せられます）。数字はクリック / 表示。</p>
      <div className="mt-3 overflow-x-auto rounded-lg border border-slate-200 bg-white">
        <table className="w-full text-xs">
          <thead className="bg-slate-50 text-slate-500">
            <tr>
              <th className="px-3 py-2 text-left font-bold">ページ</th>
              <th className="px-3 py-2 text-right font-bold">クリック / 表示</th>
              <th className="px-3 py-2 text-right font-bold">順位</th>
              <th className="px-3 py-2 text-left font-bold">検索語（クリック）</th>
            </tr>
          </thead>
          <tbody>
            {gsc.pages.slice(0, 30).map((p) => {
              const qs = (qsOf.get(p.page) ?? []).sort((a, b) => b.c - a.c || b.imp - a.imp).slice(0, 4);
              return (
                <tr key={p.page} className="border-t border-slate-100 align-top">
                  <td className="max-w-[260px] truncate px-3 py-1.5 font-mono text-slate-700">{p.page}</td>
                  <td className="whitespace-nowrap px-3 py-1.5 text-right tabular-nums">
                    {n(p.clicks)} / {n(p.impressions)}
                  </td>
                  <td className="px-3 py-1.5 text-right tabular-nums text-slate-500">{p.position}</td>
                  <td className="px-3 py-1.5 text-slate-600">{qs.length ? qs.map((x) => `${x.q}（${x.c}）`).join("、") : "—"}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
