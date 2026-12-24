import { withWinter } from "@/lib/sales/winter";
import { FOLLOWUP, FOLLOWUP_AFTER_DAYS, FOLLOWUP_BODY, FOLLOWUP_DAILY, followupStatus, getFollowupAuto } from "@/lib/sales/campaign-followup";
import type { Metadata } from "next";
import Link from "next/link";
import { isAdminUser } from "@/lib/metrics/admin-auth";
import { looksNonContactFormUrl, looksNonJuku } from "@/lib/sales/contact";
import { mailQuota, RESEND_FREE_DAILY, RESEND_FREE_MONTHLY } from "@/lib/sales/volume";
import { CAMPAIGN, CAMPAIGN_BODY, CAMPAIGN_FORM_BODY, FORM_BATCH, FORM_OPEN_AGAIN, OPEN_FIRST, AUTO_MAX, AUTO_START, AUTO_STEP, campaignFormStatus, campaignHealth, campaignStatus, getCampaignAuto } from "@/lib/sales/campaign";
import { GAKUDO, GAKUDO_BODY, GAKUDO_DAILY, gakudoStatus, getGakudoAuto } from "@/lib/sales/campaign-gakudo";
import { getSalesControls } from "@/lib/sales/outreach";
import { setFollowupAutoAction, enqueueCampaignFormsAction, runCampaignAction, sendCampaignTestAction, setCampaignAutoAction, skipCampaignAction, runGakudoAction, sendGakudoTestAction, setGakudoAutoAction } from "./actions";

// /admin/sales/campaign: 塾向けのご案内を、過去に営業メールを送った学習塾へ、1通ずつ送る（@bluespring.co.jp でログインした人だけ）。
// 送るのはボタンを押したときだけ。1回に送る数は、ふだんの営業送信と同じ上限 (sales_controls.max_per_run)。

export const metadata: Metadata = { title: "塾向けご案内の送信｜アオハルOS", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";
export const maxDuration = 120;

export default async function CampaignPage({ searchParams }: { searchParams: Promise<{ msg?: string }> }) {
  const admin = await isAdminUser();
  if (!admin.ok) {
    return (
      <main className="mx-auto max-w-2xl px-6 py-24 text-center">
        <h1 className="text-xl font-bold text-slate-900">塾向けご案内の送信</h1>
        <p className="mt-3 text-sm text-slate-500">社内アカウント（@bluespring.co.jp）でログインすると表示されます。</p>
      </main>
    );
  }
  const { msg } = await searchParams;
  const [st, controls] = await Promise.all([campaignStatus().catch((e) => (e instanceof Error ? e.message : String(e))), getSalesControls()]);
  const auto = await getCampaignAuto();
  const fs = await campaignFormStatus().catch((e) => (e instanceof Error ? e.message : String(e)));
  const gs = await gakudoStatus().catch((e) => (e instanceof Error ? e.message : String(e)));
  const gauto = await getGakudoAuto();
  const btn = "min-h-[44px] rounded-lg px-4 text-sm font-bold";
  const health = await campaignHealth().catch(() => null);
  const fu = await followupStatus().catch((e) => (e instanceof Error ? e.message : String(e)));
  const fauto = await getFollowupAuto();
  const quota = await mailQuota().catch(() => null);

  return (
    <main className="mx-auto max-w-3xl px-6 py-10 text-slate-900">
      <p className="text-xs font-bold text-slate-500">
        <Link href="/admin/sales" className="underline underline-offset-2">
          法人営業ダッシュボード
        </Link>
        {" / "}塾向けご案内の送信
      </p>
      <h1 className="mt-2 text-2xl font-bold">{CAMPAIGN.name}</h1>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">
        見込み先リストの学習塾のうち、メールアドレスのある宛先へ、1通ずつ送ります。これまでに営業メールを送った塾が先で、そのあと、まだ一度も送っていない塾（書き出しが「はじめてご連絡します」になります）です。お問い合わせフォームしかない塾には、ここからは送れません。送信停止の宛先、届かなかった宛先、返信をくださった宛先、このご案内をもう送った宛先には送りません。送るのは、下のボタンを押したときだけです。
      </p>

      {/* きょう押せるもの（2026-12-10。平日の朝の確認で押すときの見落としを減らす。読むだけ） */}
      <p className="mt-4 rounded-lg border border-indigo-200 bg-indigo-50 p-3 text-sm leading-relaxed text-indigo-900">
        <b>きょう押せるもの</b>：メール {typeof st === "string" ? "？" : `${st.eligible.length}件`}
        {typeof st !== "string" && st.firstCount > 0 ? `（はじめて${st.firstCount}件）` : ""}
        ／フォーム はじめて {typeof fs === "string" ? "？" : `${fs.eligible.length}件`}・以前 {typeof fs === "string" ? "？" : `${fs.again.length}件`}
        ／直近7日の苦情 {health ? `${health.complained}件` : "？"}・届かなかった {health ? `${health.bounced}件（送った${health.sent}件のうち）` : "？"}
        {health && (health.complained > 0 || (health.sent >= 20 && health.bounced / health.sent > 0.02)) ? (
          <b className="ml-1 text-red-700">→ 苦情か届かなかった分が多いので、押す前に確かめてください</b>
        ) : null}
        {controls.paused ? <b className="ml-1 text-red-700">→ 送信は止まっています</b> : null}
        {(typeof st !== "string" && st.nonJuku > 0) || (typeof fs !== "string" && fs.nonJuku.eligible + fs.nonJuku.again > 0) ? (
          <span className="ml-1">
            ／名前から塾ではなさそうな先：メール {typeof st === "string" ? "？" : st.nonJuku}件・フォーム{" "}
            {typeof fs === "string" ? "？" : fs.nonJuku.eligible + fs.nonJuku.again}件（ピアノ・そろばんだけ等。下の一覧で「塾以外？」の印。外してはいません）
          </span>
        ) : null}
        {typeof fs !== "string" && fs.nonContact.eligible + fs.nonContact.again > 0 ? (
          <span className="ml-1">
            ／URL から資料請求・体験申込だけのフォームらしい先 {fs.nonContact.eligible + fs.nonContact.again}件（「資料請求・体験だけ？」の印。送るときにページを見て、問い合わせ以外なら見送ります）
          </span>
        ) : null}
      </p>
      {/* メールの送信数と、Resend の無料プランの枠（2026-12-11 S32。読むだけ。送る数は変えない） */}
      {quota && (
        <p
          className={`mt-2 rounded-lg border p-3 text-xs leading-relaxed ${
            quota.todayUtc >= RESEND_FREE_DAILY * 0.8 || quota.monthUtc >= RESEND_FREE_MONTHLY * 0.8 ? "border-amber-300 bg-amber-50 text-amber-900" : "border-slate-200 bg-white text-slate-600"
          }`}
        >
          <b className="text-slate-800">メールの送信数と無料の枠</b>：きょう（日本時間9時から） {quota.todayUtc}通／{RESEND_FREE_DAILY}通、今月 {quota.monthUtc}通／{RESEND_FREE_MONTHLY}通。自動送信の1日の天井は {AUTO_MAX}通です。
          枠は Resend の無料プランの場合（1日100通・月3,000通。1日は日本時間9時で切りかわり、受け取ったメールも数に入ります）。有料のいちばん下の Pro は月20ドルで月50,000通・1日の上限なしです（2026年12月11日に Resend の料金ページで確認）。どのプランかは Resend の画面でお確かめください。ここで数えているのは、このアプリが送った営業メールだけです。
        </p>
      )}
      {/* メールの「はじめて」が少ないとき、どの段で減っているか（2026-12-11。読むだけ） */}
      {typeof st !== "string" && st.firstFunnel.eligible < 30 && (
        <p className="mt-2 rounded-lg border border-slate-200 bg-white p-3 text-xs leading-relaxed text-slate-600">
          <b className="text-slate-800">メール「はじめて」が少ないわけ</b>：
          {typeof fs !== "string" ? `見つけた学習塾 ${fs.funnel.jukuAll}件のうち、メールがある先 ${fs.funnel.withEmail}件 → ` : ""}
          まだ送っていない先として残っている {st.firstFunnel.freshLeads}件 → もう送った記録がある {st.firstFunnel.alreadySent}件・送信停止や届かなかった等で外した {st.firstFunnel.excluded}件 → はじめて送れる {st.firstFunnel.eligible}件。
          メールのある新しい塾が増えないと、この数は増えません。発見と「連絡先なし」の見直しが、そのまま効きます。
        </p>
      )}
      {/* 「はじめて」のフォームが少ないとき、どの段で減っているか（2026-12-11。読むだけ） */}
      {typeof fs !== "string" && fs.eligible.length < FORM_BATCH && (
        <p className="mt-2 rounded-lg border border-slate-200 bg-white p-3 text-xs leading-relaxed text-slate-600">
          <b className="text-slate-800">フォーム「はじめて」が少ないわけ</b>：見つけた学習塾 {fs.funnel.jukuAll}件 → 連絡先なしで外した {fs.funnel.noContact}件・ほかの理由で外した {fs.funnel.otherExcluded}件・メールがある（メールのご案内へ） {fs.funnel.withEmail}件 → フォームだけの先 {fs.funnel.formOnly}件 → もう記録がある {fs.funnel.touched}件・送信停止 {fs.funnel.suppressed}件・同じフォームの重なり {fs.funnel.duplicate}件 → 並べられる {fs.eligible.length}件。
          {fs.funnel.formOnly - fs.funnel.touched - fs.funnel.suppressed - fs.funnel.duplicate <= 0 ? " いちばん効くのは、新しい塾を見つけること（発見）と、「連絡先なし」の見直しです。" : ""}
        </p>
      )}

      {msg && <p className="mt-4 rounded-lg bg-emerald-50 p-3 text-sm font-bold text-emerald-800">{msg}</p>}

      {typeof st === "string" ? (
        <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm font-bold text-red-700">宛先を読みこめませんでした：{st}</p>
      ) : (
        <>
          <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { l: "これから送れる", v: st.eligible.length },
              { l: "送った", v: st.sent },
              { l: "対象（学習塾・メールあり）", v: st.base },
              { l: "1回に送る上限", v: controls.maxPerRun },
            ].map((x) => (
              <li key={x.l} className="rounded-xl border border-slate-200 bg-white p-4">
                <p className="text-xs font-bold text-slate-500">{x.l}</p>
                <p className="mt-1 text-2xl font-bold tabular-nums">{x.v}</p>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-xs font-bold text-slate-700">
            これから送れる {st.eligible.length} 件のうち、以前に送った塾 {st.eligible.length - st.firstCount} 件・はじめての塾 {st.firstCount} 件
          </p>
          <p className="mt-2 text-xs text-slate-500">
            送らない宛先：送信停止 {st.excluded.suppressed}・届かなかった／苦情 {st.excluded.bounced}・返信あり {st.excluded.replied}・送れないアドレス {st.excluded.unusable}・「送らない」にした {st.excluded.skipped}・同じドメインへの2通め（はじめての宛先） {st.excluded.sameDomain}
          </p>
          <p className="mt-2 rounded-lg bg-amber-50 p-3 text-xs leading-relaxed text-amber-900">
            「返信あり」は、返信の記録（営業エージェントへの報告）がある宛先だけです。お試しのコードを出した塾など、個別にやりとりしている宛先は、下の一覧の「送らない」で外してください。
          </p>
          {controls.paused && <p className="mt-3 rounded-lg bg-amber-50 p-3 text-sm font-bold text-amber-800">送信は止まっています：{controls.pausedReason ?? "理由の記録なし"}</p>}

          <section className={`mt-5 rounded-xl border p-4 ${auto.on ? "border-emerald-300 bg-emerald-50" : "border-slate-200 bg-white"}`}>
            <h2 className="text-sm font-bold">自動送信：{auto.on ? "オン" : "オフ"}</h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              オンにすると、平日の朝の送信ジョブが、ボタンを押さなくてもこのご案内を送ります（日本時間9〜17時台だけ）。1日の上限は {AUTO_START} 件から始め、問題がなければ送った次の平日に {AUTO_STEP} 件ずつふえ、最大 {AUTO_MAX}
              件です。直近7日に届かなかった割合が2%をこえると、ふやしません。苦情があった宛先には、それ以後送りません（全体は止めません）。送信が全体で止まっているときは送りません。文面と宛先の決まりは、下のボタンで送るときと同じです。
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              最大の件数は、メール送信サービス（Resend）の無料プランの上限（1日100通・1か月3,000通）に合わせています。有料プランにしたときは、環境変数 SALES_DAILY_CEILING で上げられます（500まで）。
            </p>
            <p className="mt-2 text-xs font-bold text-slate-800">
              いまの1日の上限 {auto.cap} 件
              {auto.date ? `／さいごに動いた日 ${auto.date}（${auto.sentToday} 通）` : "／まだ動いていません"}
              {auto.note ? `／${auto.note}` : ""}
            </p>
            <form action={setCampaignAutoAction} className="mt-3">
              <input type="hidden" name="on" value={auto.on ? "0" : "1"} />
              <button type="submit" className={`${btn} ${auto.on ? "border border-slate-300 bg-white text-slate-800" : "bg-emerald-700 text-white"}`}>
                {auto.on ? "自動送信をオフにする" : "自動送信をオンにする"}
              </button>
            </form>
          </section>

          <div className="mt-5 flex flex-wrap gap-3">
            <form action={sendCampaignTestAction}>
              <button type="submit" className={`${btn} border border-slate-300 bg-white text-slate-800`}>
                まず自分あてに1通送って確かめる（{admin.email}）
              </button>
            </form>
            {st.eligible.length > 0 && !controls.paused && (
              <form action={runCampaignAction}>
                <button type="submit" className={`${btn} bg-slate-900 text-white`}>
                  次の {Math.min(st.eligible.length, controls.maxPerRun)} 件に送る
                </button>
              </form>
            )}
          </div>
          <p className="mt-2 text-xs leading-relaxed text-slate-500">
            押すと、すぐに送信が始まります（取り消せません）。終わるまで、このページを閉じずにお待ちください。残りがあるときは、時間をおいてもう一度押します。
          </p>

          {st.eligible.length > 0 && (
            <details open className="mt-6 rounded-xl border border-slate-200 bg-white p-4">
              <summary className="cursor-pointer text-sm font-bold">これから送る宛先（全 {st.eligible.length} 件。上から {Math.min(st.eligible.length, controls.maxPerRun)} 件が次に送られます）</summary>
              <ul className="mt-2 divide-y divide-slate-100 text-xs leading-relaxed text-slate-600">
                {st.eligible.map((t, i) => (
                  <li key={t.email} className={`flex items-center justify-between gap-2 py-1 ${i < controls.maxPerRun ? "" : "opacity-60"}`}>
                    <span className="min-w-0">
                      {t.first && <span className="mr-1 rounded bg-amber-100 px-1 text-[10px] font-bold text-amber-900">はじめて</span>}
                      {looksNonJuku(t.company) && <span className="mr-1 rounded bg-amber-100 px-1 text-[10px] font-bold text-amber-800">塾以外？</span>}
                      {t.company}　<span className="break-all font-mono">{t.email}</span>
                    </span>
                    <form action={skipCampaignAction}>
                      <input type="hidden" name="email" value={t.email} />
                      <input type="hidden" name="skip" value="1" />
                      <button type="submit" className="shrink-0 rounded border border-slate-300 px-2 py-0.5 text-[11px] font-bold text-slate-700">
                        送らない
                      </button>
                    </form>
                  </li>
                ))}
              </ul>
            </details>
          )}
          {st.skips.length > 0 && (
            <details className="mt-3 rounded-xl border border-slate-200 bg-white p-4">
              <summary className="cursor-pointer text-sm font-bold">「送らない」にした宛先（{st.skips.length} 件）</summary>
              <ul className="mt-2 divide-y divide-slate-100 text-xs leading-relaxed text-slate-600">
                {st.skips.map((t) => (
                  <li key={t.email} className="flex items-center justify-between gap-2 py-1">
                    <span className="min-w-0">
                      {looksNonJuku(t.company) && <span className="mr-1 rounded bg-amber-100 px-1 text-[10px] font-bold text-amber-800">塾以外？</span>}
                      {t.company}　<span className="break-all font-mono">{t.email}</span>
                    </span>
                    <form action={skipCampaignAction}>
                      <input type="hidden" name="email" value={t.email} />
                      <input type="hidden" name="skip" value="0" />
                      <button type="submit" className="shrink-0 rounded border border-slate-300 px-2 py-0.5 text-[11px] font-bold text-slate-700">
                        送る宛先にもどす
                      </button>
                    </form>
                  </li>
                ))}
              </ul>
            </details>
          )}
        </>
      )}

      <h2 className="mt-10 text-lg font-bold">フォーム宛て（メールアドレスの無い学習塾）</h2>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">
        お問い合わせフォームしか連絡先の無い学習塾のうち、まだ一度も送っていない先へ、同じご案内を出します。ここで「並べる」を押すと送信待ちの列に入り、平日12:30
        と15:30 の自動送信（GitHub 上のブラウザ）が、古い順に1回60件まで入力・送信します（同じドメインへは1日1件）。自動送信がオンのあいだは、はじめての塾は毎日（平日）自動で並びます。営業お断り・画像認証・答えられない必須項目のあるフォームは、自動で見送ります。以前にフォームで送った塾にも、返信・苦情・送信停止の記録が無ければ、下の別のボタンで改めて並べられます（書き出しが「以前、お問い合わせフォームよりご連絡した…」になります）。
      </p>
      {typeof fs === "string" ? (
        <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm font-bold text-red-700">フォーム宛てを読みこめませんでした：{fs}</p>
      ) : (
        <>
          <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {[
              { l: "並べられる（はじめての塾）", v: fs.eligible.length },
              { l: "並べられる（以前に送った塾）", v: fs.again.length },
              { l: "送信待ち（このご案内）", v: fs.waiting },
              { l: "送信済み", v: fs.sent },
              { l: "見送り", v: fs.skipped },
              { l: "失敗", v: fs.failed },
            ].map((x) => (
              <li key={x.l} className="rounded-xl border border-slate-200 bg-white p-4">
                <p className="text-xs font-bold text-slate-500">{x.l}</p>
                <p className="mt-1 text-2xl font-bold tabular-nums">{x.v}</p>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-xs text-slate-500">
            フォーム送信の列ぜんたいの送信待ち：{fs.queueAll}件（ふだんの営業の分もふくみます。1日2回・1回60件まで、古い順に進みます。いまの列だと、あと約{Math.ceil(fs.queueAll / 120)}営業日分）
          </p>
          {fs.eligible.length > 0 && !controls.paused && (
            <div className="mt-4 flex flex-wrap gap-3">
              {[FORM_BATCH, FORM_BATCH * 5].map((n) => (
                <form key={n} action={enqueueCampaignFormsAction}>
                  <input type="hidden" name="n" value={n} />
                  <button type="submit" className={`${btn} ${n === FORM_BATCH ? "bg-slate-900 text-white" : "border border-slate-300 bg-white text-slate-800"}`}>
                    次の {Math.min(fs.eligible.length, n)} 件を並べる{n === FORM_BATCH ? "（1日分）" : "（5日分）"}
                  </button>
                </form>
              ))}
            </div>
          )}
          {fs.again.length > 0 && !controls.paused && (
            <div className="mt-3 flex flex-wrap items-center gap-3">
              {[FORM_BATCH, FORM_BATCH * 5].map((n) => (
                <form key={n} action={enqueueCampaignFormsAction}>
                  <input type="hidden" name="n" value={n} />
                  <input type="hidden" name="again" value="1" />
                  <button type="submit" className={`${btn} border border-slate-300 bg-white text-slate-800`}>
                    以前に送った塾：次の {Math.min(fs.again.length, n)} 件を並べる
                  </button>
                </form>
              ))}
            </div>
          )}
          <p className="mt-2 text-xs text-slate-500">
            以前に送った塾のうち、外した先：返信・苦情の記録あり {fs.againExcluded.replied}・送信停止 {fs.againExcluded.suppressed}・同じサイトの2つめ {fs.againExcluded.sameHost}
          </p>
          <p className="mt-2 text-xs leading-relaxed text-slate-500">押すと、列に入ります（取り消すときは、Claude に伝えてください）。実際に送られるのは、次の平日12:30 からです。</p>
          {fs.eligible.length > 0 && (
            <details className="mt-4 rounded-xl border border-slate-200 bg-white p-4">
              <summary className="cursor-pointer text-sm font-bold">これから並べられるフォーム（全 {fs.eligible.length} 件・上から順）</summary>
              <ul className="mt-2 divide-y divide-slate-100 text-xs leading-relaxed text-slate-600">
                {fs.eligible.slice(0, 300).map((t) => (
                  <li key={t.url} className="py-1">
                    {looksNonJuku(t.company) && <span className="mr-1 rounded bg-amber-100 px-1 text-[10px] font-bold text-amber-800">塾以外？</span>}
                    {looksNonContactFormUrl(t.url) && <span className="mr-1 rounded bg-sky-100 px-1 text-[10px] font-bold text-sky-800">資料請求・体験だけ？</span>}
                    {t.company}　<span className="break-all font-mono">{t.url}</span>
                  </li>
                ))}
              </ul>
              {fs.eligible.length > 300 && <p className="mt-2 text-xs text-slate-500">（先頭の300件だけを出しています）</p>}
            </details>
          )}
          <details className="mt-3 rounded-xl border border-slate-200 bg-white p-4">
            <summary className="cursor-pointer text-sm font-bold">フォームに入れる文面</summary>
            <p className="mt-2 text-xs text-slate-500">件名の欄があるフォームには、メールと同じ件名を入れます。冬休みの宿題セットの案内は、1月6日までに送る分だけに入ります（列に並んでいる分にも、送る直前に足します）。</p>
            <pre className="mt-2 whitespace-pre-wrap text-[13px] leading-relaxed">{withWinter(CAMPAIGN_FORM_BODY, "form")}</pre>
            <p className="mt-2 rounded-lg bg-amber-50 p-3 text-xs leading-relaxed text-amber-900">
              以前に送った塾には、2段落目（「はじめてご連絡します…」）だけを、次の文に変えます：
              <br />
              {FORM_OPEN_AGAIN}
            </p>
          </details>
        </>
      )}

      <h2 className="mt-10 text-lg font-bold">送る文面（メール）</h2>
      <p className="mt-2 text-sm">
        <b>件名：</b>
        {CAMPAIGN.subject}
      </p>
      <pre className="mt-2 whitespace-pre-wrap rounded-xl border border-slate-200 bg-white p-4 text-[13px] leading-relaxed">{withWinter(CAMPAIGN_BODY, "mail")}</pre>
      <p className="mt-2 rounded-lg bg-amber-50 p-3 text-xs leading-relaxed text-amber-900">
        「はじめて」の宛先には、2段落目（「以前、志望理由書の添削について…」）だけを、次の文に変えて送ります：
        <br />
        {OPEN_FIRST}
      </p>
      <p className="mt-2 text-xs text-slate-500">
        資料（PDF）は添付ではなく、文中のリンクで開きます：
        <a href={CAMPAIGN.flyer} target="_blank" rel="noopener noreferrer" className="ml-1 font-bold text-indigo-600 underline underline-offset-2">
          {CAMPAIGN.flyer}
        </a>
        <a href={CAMPAIGN.slides} target="_blank" rel="noopener noreferrer" className="ml-2 font-bold text-indigo-600 underline underline-offset-2">
          {CAMPAIGN.slides}
        </a>
      </p>
      <h2 className="mt-12 border-t border-slate-200 pt-8 text-lg font-bold">{GAKUDO.name}</h2>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">
        民間の学童・放課後の教室へ、メールで1通ずつ送ります（フォームには送りません）。文面は12月9日に確認していただいたものです。公立らしい学童、送信停止・不達・返信のあった宛先、ほかの営業メールをもう送った宛先には送りません。1日 {GAKUDO_DAILY} 通までで、塾むけと合わせて全体の天井（{AUTO_MAX} 通）もこえません。
      </p>
      {typeof gs === "string" ? (
        <p className="mt-3 rounded-lg bg-rose-50 p-3 text-sm text-rose-800">宛先を読めませんでした：{gs}</p>
      ) : (
        <>
          <p className="mt-3 text-sm">
            メールのある見込み先 <b>{gs.base}</b> 件 ／ 送った <b>{gs.sent}</b> 件 ／ これから送れる <b>{gs.eligible.length}</b> 件
          </p>
          <p className="mt-1 text-xs text-slate-500">
            外した宛先：公立らしい {gs.excluded.publicLike}・送信停止 {gs.excluded.suppressed}・不達や苦情 {gs.excluded.bounced}・返信あり {gs.excluded.replied}・ほかの営業メールを送信ずみ {gs.excluded.contactedOther}・使えないアドレス {gs.excluded.unusable}
          </p>
          {gs.base === 0 ? (
            <p className="mt-2 rounded-lg bg-amber-50 p-3 text-xs leading-relaxed text-amber-900">
              学童の見込み先は、まだ拾っていません。拾いはじめるには、docs/sales-leads-gakudo.sql を実行し、環境変数 SALES_HARVEST_GAKUDO=1 を入れます。
            </p>
          ) : null}
        </>
      )}
      <section className={`mt-4 rounded-xl border p-4 ${gauto.on ? "border-emerald-300 bg-emerald-50" : "border-slate-200 bg-white"}`}>
        <h3 className="text-sm font-bold">学童むけの自動送信：{gauto.on ? "オン" : "オフ"}</h3>
        <p className="mt-1 text-xs leading-relaxed text-slate-600">
          オンにすると、平日の送信ジョブが、塾むけのきょうの分が終わったあとに送ります（日本時間9〜17時台だけ）。直近7日に届かなかった割合が2%をこえると、その日は送りません。苦情があった宛先には、それ以後送りません（全体は止めません）。
        </p>
        {gauto.note ? <p className="mt-2 text-xs font-bold text-slate-800">さいごの回：{gauto.note}</p> : null}
        <div className="mt-3 flex flex-wrap gap-2">
          <form action={setGakudoAutoAction}>
            <input type="hidden" name="on" value={gauto.on ? "0" : "1"} />
            <button type="submit" className={`${btn} ${gauto.on ? "border border-slate-300 bg-white text-slate-800" : "bg-emerald-600 text-white"}`}>
              {gauto.on ? "自動送信をオフにする" : "自動送信をオンにする"}
            </button>
          </form>
          <form action={sendGakudoTestAction}>
            <button type="submit" className={`${btn} border border-slate-300 bg-white text-slate-800`}>
              自分あてに確認用を1通送る
            </button>
          </form>
          <form action={runGakudoAction}>
            <button type="submit" className={`${btn} bg-indigo-600 text-white`}>
              10通まで送る
            </button>
          </form>
        </div>
      </section>
      <p className="mt-4 text-sm">
        <b>件名：</b>
        {GAKUDO.subject}
      </p>
      <pre className="mt-2 whitespace-pre-wrap rounded-xl border border-slate-200 bg-white p-4 text-[13px] leading-relaxed">{GAKUDO_BODY}</pre>

      <h2 className="mt-10 text-xl font-bold">{FOLLOWUP.name}</h2>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">
        塾向けご案内（メール）を送って{FOLLOWUP_AFTER_DAYS}日以上たち、返信・苦情・届かなかった記録・送信停止・「送らない」がない塾へ、1回だけ短く送ります。1日 {FOLLOWUP_DAILY} 通までで、塾むけ・学童むけと合わせて全体の天井（{AUTO_MAX} 通）もこえません。
        <b className="text-emerald-700"> 下の文面は、じゅんさんのOK済みです（2026-12-11「このまま使ってください」）。自動送信は、下のボタンでオンにしたときから動きます。</b>
      </p>
      {typeof fu === "string" ? (
        <p className="mt-3 rounded-lg bg-red-50 p-3 text-sm font-bold text-red-700">宛先を読みこめませんでした：{fu}</p>
      ) : (
        <p className="mt-3 text-sm">
          これから送れる <b>{fu.eligible.length}</b> 件／{FOLLOWUP_AFTER_DAYS}日待ち {fu.waiting} 件／2通目を送った {fu.sent} 件
        </p>
      )}
      <section className={`mt-4 rounded-xl border p-4 ${fauto.on ? "border-emerald-300 bg-emerald-50" : "border-slate-200 bg-white"}`}>
        <h3 className="text-sm font-bold">2通目の自動送信：{fauto.on ? "オン" : "オフ"}</h3>
        {fauto.note ? <p className="mt-2 text-xs font-bold text-slate-800">さいごの回：{fauto.note}</p> : null}
        <form action={setFollowupAutoAction} className="mt-3">
          <input type="hidden" name="on" value={fauto.on ? "0" : "1"} />
          <button type="submit" className={`${btn} ${fauto.on ? "border border-slate-300 bg-white text-slate-800" : "bg-emerald-600 text-white"}`}>
            {fauto.on ? "自動送信をオフにする" : "自動送信をオンにする"}
          </button>
        </form>
      </section>
      <p className="mt-4 text-sm">
        <b>件名（案）：</b>
        {FOLLOWUP.subject}
      </p>
      <pre className="mt-2 whitespace-pre-wrap rounded-xl border border-slate-200 bg-white p-4 text-[13px] leading-relaxed">{withWinter(FOLLOWUP_BODY, "followup")}</pre>
    </main>
  );
}
