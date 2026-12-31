import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import { CheckoutSuccessTracker } from "@/components/CheckoutSuccessTracker";
import { SmartSignUpButton } from "@/components/SmartSignUpButton";
import { MimamoriApply, MimamoriManage, MimamoriResend, type ManageState } from "@/components/station/Mimamori";
import { MimamoriReport } from "@/components/station/MimamoriReport";
import { StationShell } from "@/components/station/StationShell";
import { SeasonLand } from "@/components/season/SeasonLand";
import { MimamoriSticky } from "@/components/station/MimamoriSticky";
import { TrackedLink } from "@/components/TrackedLink";
import { getCurrentUserId } from "@/lib/aoharu-entitlements";
import { isAdminUser } from "@/lib/metrics/admin-auth";
import { JISHU, jishuHomeHref, jishuHref } from "@/lib/station/brand";
import { PLUS } from "@/lib/plus/config";
import { FLYER_PDF, MIMAMORI, manageUrl, sampleMails, scheduleLabel, subActive, subEnded, subLabel, type MimamoriConfig, type MimamoriSub, mimamoriMoved, mimamoriOpen } from "@/lib/station/mimamori";
import { sampleReport, SAMPLE_KINDS } from "@/lib/station/mimamori-report";
import { getRecord, getRecordByKey, type MimamoriRecord } from "@/lib/station/mimamori-store";
import { ensureForSession, syncRecord } from "@/lib/station/mimamori-stripe";
import { getRoomMember } from "@/lib/station/room-store";
import { TOC_LIVE } from "@/lib/toc/flags";
import { PRO_JPY } from "@/lib/toc/scenes";

// /station/mimamori：アオハル自習室「見守りコース」（保護者の方のページ。2026-12-28）。
//   ご案内 → お申し込み（お子さんのアカウントでログインして、保護者の方が申し込む）→ 設定（メールのリンクから。予定・送り先・報告の停止・解約）
// 開いた人で、出すものが変わる：
//   ・支払いから戻った直後（?checkout=success&session_id=…）… 受けつけの知らせと、設定ページへの入口
//   ・メールのリンクから（鍵がクッキーにある）… 設定ページ
//   ・ログイン中で、もう使っているアカウント … いまの予定と、リンクの送り直し（設定は変えられない）
//   ・ログイン中で、まだのアカウント … お申し込み（MIMAMORI.open が true のときだけ）
//   ・ログインしていない … ログインの案内
// 申し込みを受けつける前（MIMAMORI.open が false）は、ご案内だけを出して「準備中」と書く。
//   ただし、管理者（@bluespring.co.jp でログイン中）にだけ、ためしの申し込みの画面を出す（2026-12-29。本番で1回、申し込み→メール→解約を通しで確かめるため）。
//   そのあいだだけ、?mihon=apply（お申し込みの画面）・?mihon=manage（設定ページ）で、見本の画面を出せる（何も送らない。じゅんさんが本番で形を確かめるため）。
// 値段・時刻の決まりは lib/station/mimamori.ts。文は、入口（components/station/JishuLanding.tsx）・特定商取引法に基づく表記と食いちがわないようにする。
export const dynamic = "force-dynamic";

const TITLE = `${JISHU.paid}｜保護者の方へ｜${JISHU.name}`;
const DESC = `決めた時刻に入室したかを記録し、未着のお知らせ・当日の報告・週の報告を、保護者の方にメールで届けます。月額${MIMAMORI.priceJpy}円（税込）。人は同席しません。`;

export async function generateMetadata({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }): Promise<Metadata> {
  const sp = await searchParams;
  // 新しい名前に切りかえる前・設定や支払いの画面は、検索に出さない
  // アオハル プラスルームにまとめたあと（受付を終えたあと）も、検索に出さない
  const index = TOC_LIVE.jishushitsu && !mimamoriMoved() && !sp.m && !sp.checkout && !sp.mihon;
  return {
    title: TITLE,
    description: DESC,
    alternates: { canonical: `${MIMAMORI.site}${MIMAMORI.path}` },
    robots: { index, follow: index },
    openGraph: { title: TITLE, description: DESC, url: `${MIMAMORI.site}${MIMAMORI.path}`, images: [{ url: "/og-jishushitsu.png", width: 1200, height: 630, alt: `${JISHU.name}：${JISHU.line}` }] },
    twitter: { card: "summary_large_image", images: ["/og-jishushitsu.png"] },
  };
}

const yen = (n: number) => n.toLocaleString("ja-JP");
const card = "rounded-[16px] border-[1.5px] border-[#15172B] bg-white p-4 sm:p-5";
const primary = "inline-flex min-h-[52px] items-center justify-center rounded-[14px] bg-[#1533B8] px-6 text-center text-[16px] font-black text-white no-underline shadow-[0_4px_0_#0B1F7A]";
const secondary = "inline-flex min-h-[52px] items-center justify-center rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-6 text-center text-[16px] font-black text-[#15172B] no-underline";
const HOUR = 3_600_000;

// いまの時刻は、部品の中では読まない（lint の決まり）。ここで、既定の引数として読む
/** 見本の画面（設定ページ）に出す、見本の予定と契約 */
const DEMO_CONFIG: MimamoriConfig = { days: { 1: "19:00", 3: "19:00", 5: "19:00" }, length: 60, email: "hogosha@example.com", paused: false };
const demoState = (now: number = Date.now()): ManageState => {
  const sub: MimamoriSub = { status: "active", subId: "", customerId: "", periodEnd: new Date(now + 20 * 24 * HOUR).toISOString(), cancelAtPeriodEnd: false };
  return { status: "active", active: true, ended: false, cancelAtPeriodEnd: false, label: subLabel(sub, now) };
};

const stateOf = (rec: MimamoriRecord, now: number = Date.now()): ManageState => ({
  status: rec.sub?.status ?? "",
  active: subActive(rec.sub, now),
  ended: subEnded(rec.sub),
  cancelAtPeriodEnd: rec.sub?.cancelAtPeriodEnd === true,
  label: subLabel(rec.sub, now),
});

/** 支払いから1時間以内か（戻ってきた画面に、設定ページへの入口を出すあいだ） */
const justPaid = (rec: MimamoriRecord, now: number = Date.now()) => now - Date.parse(rec.createdAt) < HOUR;

/** 新しい名前に切りかえる前は、入口は確認用のページ */
const HOME = jishuHomeHref();

function Guide() {
  const mails = sampleMails();
  return (
    <>
      <section className="mt-8 grid gap-3 md:grid-cols-3">
        {[
          ["1", "曜日と時刻を決める", `週1回から毎日まで。1回30分・60分・90分。朝${Number(MIMAMORI.earliest.slice(0, 2))}時から夜9時45分までの間で、ご家庭で決めます。`],
          ["2", "お子さんが、その時刻に入る", `${JISHU.free}（無料の自習室）で集中を始めると、入室と数えます。予定の${MIMAMORI.earlyMin}分前から入れます。`],
          ["3", "保護者の方に、メールが届く", `未着のお知らせ（予定の${MIMAMORI.lateMin}分後）・当日の報告・週の報告（月曜の朝7時）。週の報告から、図でみる1枚レポートをひらけます。`],
        ].map(([n, t, d]) => (
          <div key={n} className={card}>
            <p className="m-0 flex items-center gap-2 text-[16px] font-black">
              <span aria-hidden="true" className="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-[#1533B8] text-[13px] text-white">
                {n}
              </span>
              {t}
            </p>
            <p className="m-0 mt-1.5 text-[13.5px] leading-relaxed text-[#3A3D55]">{d}</p>
          </div>
        ))}
      </section>

      <section className="mt-8 rounded-[20px] border-[1.5px] border-[#15172B] bg-[#DCE6F5] p-4">
        <h2 className="m-0 text-[17px] font-black">届くメール（見本）</h2>
        <div className="mt-2 grid gap-2.5 md:grid-cols-3">
          {mails.map((m) => (
            <div key={m.label} className="rounded-[12px] bg-white px-3.5 py-3 text-[13px] leading-relaxed">
              <p className="m-0 text-[12px] font-black text-[#1533B8]">{m.mail.subject}</p>
              {m.mail.text.split("\n").map((l) => (
                <p key={l} className="m-0">
                  {l}
                </p>
              ))}
            </div>
          ))}
        </div>
        <p className="m-0 mt-2 text-[12px]">見本です（実在のお子さんの記録ではありません）。書くのは事実と数字だけで、評価や指導の言葉は入れません。</p>
      </section>

      {/* 2026-12-28：図でみる1枚レポート（見本）。本物と同じ部品に、見本の数字を入れて出す */}
      <section id="report" className="mt-8 scroll-mt-20 rounded-[20px] border-[1.5px] border-[#15172B] bg-[#FFF6C4] p-4 sm:p-5">
        <p className="m-0 text-[13px] font-black text-[#1533B8]">毎週、月曜の朝に</p>
        <h2 className="m-0 mt-0.5 text-[20px] font-black leading-snug sm:text-[23px]">図でみる1枚レポート</h2>
        <p className="m-0 mt-1.5 max-w-[44em] text-[14.5px] leading-relaxed text-[#3A3D55]">
          お子さんの学びの内容と理解度が、1枚の図で一目でわかります。入室した日と集中の時間、学んだ単元ごとの理解度（◎○△）、学校の全部の単元のうち、どこまで色がついたか（学びの地図）。週の報告のメールから開けて、印刷もできます。
        </p>
        <div className="mt-4 grid items-start gap-5 md:grid-cols-[auto_minmax(0,1fr)]">
          {/* 1枚ぜんたいを、小さくして見せる（本物と同じ部品。文字は、開いた先で読める） */}
          <Link
            href={`${MIMAMORI.path}/report?mihon=1`}
            aria-label="見本のレポートを、大きく開く"
            className="mx-auto block w-fit rounded-[20px] border-[1.5px] border-[#15172B] bg-white p-1.5 no-underline shadow-[4px_4px_0_#15172B]"
          >
            <span aria-hidden="true" className="pointer-events-none block w-[760px] [zoom:0.36] min-[390px]:[zoom:0.4] sm:[zoom:0.56]">
              <MimamoriReport r={sampleReport()} embed />
            </span>
          </Link>
          <div>
            <ol className="m-0 grid list-none gap-2.5 p-0">
              {[
                ["入室と、集中の時間", "予定の日に入室したか（はんこ）と、日ごとの集中の時間。この4週間のうつりかわりも。"],
                ["学んだ単元と、理解度", "この週に学んだ単元ごとに、正解の割合と ◎ よくできた・○ できた・△ もう少し。"],
                ["学びの地図", "学校の全部の単元をならべて、記録のある単元に色がつきます。この週に新しく色がついた単元は、太いわく。"],
              ].map(([t, d], i) => (
                <li key={t} className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-2.5 rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-3.5 py-3">
                  <span aria-hidden="true" className="row-span-2 flex h-7 w-7 items-center justify-center rounded-full bg-[#1533B8] text-[13px] font-black text-white">
                    {i + 1}
                  </span>
                  <h3 className="m-0 text-[15.5px] font-black leading-snug">{t}</h3>
                  <p className="m-0 mt-0.5 text-[13.5px] leading-relaxed text-[#3A3D55]">{d}</p>
                </li>
              ))}
            </ol>
            <p className="m-0 mt-3 flex flex-wrap gap-2">
              {SAMPLE_KINDS.map((k) => (
                <Link key={k.key} href={`${MIMAMORI.path}/report?mihon=${k.key === "chu" ? "1" : k.key}`} className={`${k.key === "chu" ? primary : secondary} !min-h-[48px] !px-4 !text-[14.5px]`}>
                  {k.key === "chu" ? "見本を大きく見る（中学生）" : k.label}
                </Link>
              ))}
            </p>
          </div>
        </div>
        <p className="m-0 mt-2 text-[12px] leading-relaxed">
          見本です（実在のお子さんの記録ではありません）。理解度は、自動で採点する問題（単元模試・チェック問題など）の正解の割合から出した目安で、学校の成績とは別のものです。
        </p>
      </section>

      {/* はじめ方の1枚（PDF）。お申し込みの受付を始めてから出す（紙に「申し込む」と書いてあるため） */}
      {mimamoriOpen() && (
        <p className="m-0 mt-4 text-[14px] font-bold">
          <a href={FLYER_PDF} target="_blank" rel="noopener noreferrer" className="font-black text-[#1533B8] underline underline-offset-2">
            はじめ方を1枚にまとめた紙（PDF）
          </a>
          　印刷して、ご家庭で見られます。
        </p>
      )}

      <section className="mt-8 grid gap-3 sm:grid-cols-2">
        <div className={card}>
          <h2 className="m-0 text-[17px] font-black">料金</h2>
          <p className="m-0 mt-1 text-[26px] font-black leading-tight tabular-nums">
            月額{yen(MIMAMORI.priceJpy)}円<span className="ml-1 text-[13px]">（税込）</span>
          </p>
          <ul className="m-0 mt-2 list-disc pl-5 text-[13.5px] leading-relaxed text-[#3A3D55]">
            <li>お申し込みの日に1回目。その後は毎月同じ日に、自動でお支払いになります</li>
            <li>いつでも解約でき、お支払いずみの1か月の終わりまで使えます（日割りの返金はありません）</li>
            <li>入会金・教材費はありません。{JISHU.free}と、授業・単元模試・プリントは、無料のまま使えます（一部の機能は有料）</li>
            <li>お子さん1人（1つのアカウント）につき、1つのお申し込みです</li>
            {/* 同じ「月980円」が2つあるので、別のものだと書く（2026-12-29） */}
            <li>受験の書類と面接のプラン「Pro」（月{yen(PRO_JPY)}円）とは、別のお申し込みです。{JISHU.paid}に、添削や面接練習はふくまれません</li>
          </ul>
        </div>
        <div className={card}>
          <h2 className="m-0 text-[17px] font-black">お申し込みの前に</h2>
          <ul className="m-0 mt-2 list-disc pl-5 text-[13.5px] leading-relaxed text-[#3A3D55]">
            <li>人は同席しません（先生・見守り役はいません）。教科は教えません</li>
            <li>成績の向上は、お約束しません</li>
            <li>入室は「{JISHU.free}で、集中のタイマーを始めたこと」で数えます。カメラやマイクは使いません</li>
            <li>届くのは、入室の時刻・集中した時間・解いた問題の数と正解の数・単元の名前です（図でみる1枚レポートでは、単元ごとの正解の割合と、学びの地図も）。何が届くかは、お子さんにも画面でお知らせします</li>
            <li>メールが届かないときは、迷惑メールのフォルダと、pr@bluespring.co.jp からの受信の設定をお確かめください</li>
          </ul>
        </div>
      </section>
    </>
  );
}

// よくある質問（2026-12-30）。答えは、決まり（lib/station/mimamori.ts）・規約・特定商取引法に基づく表記と同じ中身だけを書く。
const FAQ: [string, string][] = [
  ["先生や見守り役の人は、いますか。", "いません。人は同席せず、教科も教えません。入室と学習の記録を、システムが自動で集めて、保護者の方にメールでお届けします。勉強の中身は、無料の授業・単元模試・プリントを使えます（一部の機能は有料）。"],
  ["カメラやマイクは使いますか。", `使いません。入室は「${JISHU.free}で、集中のタイマーを始めたこと」で数えます。`],
  ["予定の時刻に入らなかったら、どうなりますか。", `予定の${MIMAMORI.lateMin}分後に、保護者の方へ「未着のお知らせ」が届きます。予定の終わりまでに入室すれば、その日の記録になります。`],
  ["曜日や時刻は、あとで変えられますか。旅行のときは。", "申し込みのあとにメールで届く設定ページから、いつでも変えられます。しばらく自習をしないときは、報告を止めることもできます（止めているあいだも、月額はかかります）。"],
  ["きょうだいで使えますか。", "お子さん1人（1つのアカウント）につき、1つのお申し込みです。きょうだいで使うときは、それぞれのアカウントでお申し込みください。"],
  ["子どもの画面には、何が出ますか。", `お子さんの${JISHU.free}の画面に、きょうの予定と、おうちの人に届くものが出ます。料金や申し込みの案内は、お子さんの画面には出しません。`],
  ["支払いの方法と、解約は。", "お支払いの画面（Stripe の決済システム）に出る方法から、えらびます（クレジットカードなど。出る方法は、端末によって変わります）。解約は、設定ページからいつでもできます。お支払いずみの1か月の終わりまで使え、そのあとのお支払いはありません（日割りの返金はありません）。"],
  ["「Pro」とは、何がちがいますか。", `「Pro」（月${yen(PRO_JPY)}円）は、受験の書類の添削と面接練習のプランです。${JISHU.paid}は、家での自習の入室と記録を保護者の方に届けるもので、別のお申し込みです。`],
];

function Faq() {
  const ld = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) };
  return (
    <section aria-labelledby="mimamori-faq" className="mt-8">
      <h2 id="mimamori-faq" className="m-0 text-[19px] font-black">
        よくある質問
      </h2>
      <div className="mt-2 grid gap-2">
        {FAQ.map(([q, a]) => (
          <details key={q} className="rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-4 py-3">
            <summary className="cursor-pointer text-[15px] font-black leading-snug">{q}</summary>
            <p className="m-0 mt-2 text-[14px] leading-relaxed text-[#3A3D55]">{a}</p>
          </details>
        ))}
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
    </section>
  );
}

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const sp = await searchParams;
  const userId = await getCurrentUserId().catch(() => null);

  // 支払いから戻った直後
  let paid: MimamoriRecord | null = null;
  let paidPending = false;
  if (sp.checkout === "success" && sp.session_id) {
    paid = await ensureForSession(sp.session_id).catch(() => null);
    paidPending = !paid;
  }

  // メールのリンクから（鍵がクッキーにある）
  let parent = paid ? null : await getRecordByKey((await cookies()).get(MIMAMORI.cookie)?.value).catch(() => null);
  if (parent?.sub && !subEnded(parent.sub)) parent = (await syncRecord(parent.userId).catch(() => null)) ?? parent;

  // ログイン中のアカウント
  const mine = !paid && !parent && userId ? await getRecord(userId).catch(() => null) : null;
  const using = !!mine && !subEnded(mine.sub);
  const nickOf = async (id: string) => (await getRoomMember(id).catch(() => null))?.nick ?? "";
  // 見本の画面（受付を始める前だけ）
  const mihon = !MIMAMORI.open && !paid && !parent ? sp.mihon : undefined;
  // 受付の前の、ためしの申し込み（管理者だけ。ほかの人には「準備中」のまま）
  const trial = !MIMAMORI.open && !!userId && !paid && !parent && !using && !mihon && (await isAdminUser().catch(() => ({ ok: false }))).ok;

  // 申し込める人（受付中で、まだ使っていない・設定ページでも支払いの直後でもない）にだけ、条件の札・よくある質問・下の申し込みの帯を出す
  const canApply = mimamoriOpen() && !paid && !paidPending && !parent && !using && !mihon && !sp.m;
  // アオハル プラスルームにまとめたあと：これから申し込む人（使っていない人）には、案内を短くする
  const closedForNew = mimamoriMoved() && !paid && !paidPending && !parent && !using;

  return (
    <StationShell here={JISHU.paid} notice={<></>} preview>
      <SeasonLand event="mimamori_view" id={paid ? "paid" : parent ? "manage" : using ? "using" : userId ? "signed_in" : "guest"} />
      <CheckoutSuccessTracker />

      <p className="m-0 text-[13px] font-black text-[#1533B8]">保護者の方へ</p>
      <h1 className="m-0 mt-1 text-[28px] font-black leading-[1.4] sm:text-[34px]">
        {JISHU.paid}
        <span className="block text-[15px] font-black leading-snug text-[#3A3D55] sm:ml-2 sm:inline sm:align-middle">{JISHU.name}</span>
      </h1>
      <p className="m-0 mt-2 max-w-[44em] text-[15px] leading-relaxed text-[#3A3D55]">
        {closedForNew
          ? `見守りコースは、「${PLUS.full}」の「見守りの設定」にまとめました。新しいお申し込みは、${PLUS.name}のページからお願いします。`
          : "決めた時刻に、お子さんが家から自習室に入ったかを記録して、保護者の方にメールでお届けします。「勉強したの？」と聞くかわりに、記録で確かめられます。"}
        <Link href={HOME} className="ml-1 font-black text-[#1533B8]">
          {JISHU.name}の入口へ →
        </Link>
      </p>

      {/* ひと目でわかる条件（2026-12-30 受付を始めたので、値段と条件を最初の画面に） */}
      {canApply && (
        <ul className="m-0 mt-3 flex list-none flex-wrap gap-1.5 p-0 text-[12.5px] font-black">
          {[`月額${yen(MIMAMORI.priceJpy)}円（税込）`, "いつでも解約", "入会金・教材費なし", "小学生〜高校生", "カメラ・マイクは使いません"].map((x, i) => (
            <li key={x} className={`rounded-full border-[1.5px] border-[#15172B] px-3 py-1 ${i === 0 ? "bg-[#FFE45C]" : "bg-white"}`}>
              {x}
            </li>
          ))}
        </ul>
      )}

      <div id="moushikomi" className="mt-5 scroll-mt-20">
        {paid ? (
          <div className={`${card} !bg-[#E7F6EC]`}>
            <h2 className="m-0 text-[20px] font-black">お申し込みを受けつけました</h2>
            <p className="m-0 mt-1.5 text-[14.5px] leading-relaxed">
              予定：{scheduleLabel(paid.config)}
              <br />
              {paid.config.email} に、申し込みの控えと、設定ページのリンクをお送りしました。
            </p>
            <ul className="m-0 mt-2 list-disc pl-5 text-[13.5px] leading-relaxed text-[#3A3D55]">
              <li>次の予定の時刻から、記録をお届けします</li>
              <li>
                お子さんには、予定の時刻に
                <Link href={JISHU.room} className="mx-1 font-black text-[#1533B8]">
                  {JISHU.free}
                </Link>
                をひらいて、集中を始めるよう、お伝えください（はじめての日は、ニックネームを決めます。本名・学校名は入れないでください）
              </li>
              <li>メールが届かないときは、迷惑メールのフォルダをお確かめのうえ、pr@bluespring.co.jp までお知らせください</li>
            </ul>
            {justPaid(paid) && (
              <a href={manageUrl(paid.key).replace(MIMAMORI.site, "")} className={`${secondary} mt-3`}>
                設定ページをひらく（予定の変更・解約）
              </a>
            )}
          </div>
        ) : paidPending ? (
          <div className={`${card} !bg-[#FFF8D6]`}>
            <h2 className="m-0 text-[18px] font-black">お支払いを確かめています</h2>
            <p className="m-0 mt-1 text-[14px] leading-relaxed">少し待ってから、このページを開きなおしてください。申し込みの控えは、メールでもお送りします。</p>
          </div>
        ) : mihon === "apply" ? (
          <MimamoriApply nick="ソラ" demo />
        ) : mihon === "manage" ? (
          <MimamoriManage config={DEMO_CONFIG} state={demoState()} nick="ソラ" demo />
        ) : parent ? (
          <MimamoriManage config={parent.config} state={stateOf(parent)} nick={await nickOf(parent.userId)} />
        ) : sp.m ? (
          <div className={`${card} !bg-[#FFF8D6]`}>
            <h2 className="m-0 text-[18px] font-black">設定ページをひらけませんでした</h2>
            <p className="m-0 mt-1 text-[14px] leading-relaxed">
              リンクが古くなっているか、時間が切れています。いちばん新しいメールの「予定の変更・報告の停止・解約」のリンクから、もう一度ひらいてください。メールが見つからないときは、pr@bluespring.co.jp までお知らせください。
            </p>
          </div>
        ) : using && mine ? (
          <div className={card}>
            <h2 className="m-0 text-[19px] font-black">このアカウントは、{JISHU.paid}をご利用中です</h2>
            <p className="m-0 mt-1 text-[14.5px] leading-relaxed">
              予定：{mine.config.paused ? "報告を止めています" : scheduleLabel(mine.config)}
            </p>
            <p className="m-0 mt-1 text-[13.5px] leading-relaxed text-[#3A3D55]">予定の変更・報告の停止・解約は、保護者の方に届いたメールのリンク（設定ページ）からできます。この画面からは、変えられません。</p>
            <div className="mt-3">
              <MimamoriResend />
            </div>
          </div>
        ) : trial && userId ? (
          <>
            <p className="m-0 mb-3 rounded-[12px] border-[1.5px] border-dashed border-[#15172B] bg-[#FFF8D6] px-3.5 py-2.5 text-[13.5px] font-bold leading-relaxed">
              管理者にだけ見えています：受付を始める前の、ためしの申し込みです（ほかの人には「準備中」と出ています）。本物のお支払い（月額{yen(MIMAMORI.priceJpy)}円）になります。ためしたあとは、届いたメールの設定ページから解約してください。
            </p>
            <MimamoriApply nick={await nickOf(userId)} />
          </>
        ) : mimamoriMoved() ? (
          <div className={`${card} !bg-[#FFF8D6]`}>
            <h2 className="m-0 text-[18px] font-black">新しいお申し込みは、終わりました</h2>
            <p className="m-0 mt-1 text-[14px] leading-relaxed">
              決めた時刻の入室の記録・未着のお知らせ・当日の報告は、「{PLUS.full}」の「見守りの設定」にまとめました。{JISHU.free}（無料の自習室）は、これまでどおり使えます。
            </p>
            <Link href={PLUS.parentPath} className={`${secondary} mt-3`}>
              {PLUS.full}（保護者の方へ）
            </Link>
          </div>
        ) : !MIMAMORI.open ? (
          <div className={`${card} !bg-[#FFF8D6]`}>
            <h2 className="m-0 text-[18px] font-black">お申し込みの受付は、準備中です</h2>
            <p className="m-0 mt-1 text-[14px] leading-relaxed">
              受付を始めるまで、{JISHU.free}（無料の自習室）をお使いください。
            </p>
            <Link href={jishuHref(JISHU.room)} className={`${secondary} mt-3`}>
              {JISHU.free}を見る
            </Link>
          </div>
        ) : userId ? (
          <MimamoriApply nick={await nickOf(userId)} />
        ) : (
          <div className={`${card} !bg-[#EEF1FF]`}>
            <h2 className="m-0 text-[19px] font-black">お申し込みは、お子さんが使うアカウントで</h2>
            <p className="m-0 mt-1 text-[14px] leading-relaxed text-[#3A3D55]">
              記録をお届けするアカウントを決めるために、お子さんが学習に使うアカウントでログインしてから、保護者の方がお申し込みください。アカウントがまだのときは、無料登録からどうぞ（お子さんの本名は要りません）。
            </p>
            <SmartSignUpButton analyticsLocation="mimamori" redirectUrl={MIMAMORI.path} className={`${primary} mt-3`}>
              ログイン・無料登録をして、申し込む
            </SmartSignUpButton>
          </div>
        )}
      </div>

      {/* プラスルームにまとめたあとは、これから申し込む人に、前のコースの説明（値段・届くメール・1枚レポート）を出さない。もう使っている人には、そのまま出す */}
      {!parent && mihon !== "manage" && !closedForNew && <Guide />}

      {canApply && (
        <>
          <Faq />
          <section aria-labelledby="mimamori-last" className="mt-8 rounded-[20px] border-[1.5px] border-[#15172B] bg-[#EEF1FF] p-5 text-center shadow-[4px_4px_0_#15172B]">
            <h2 id="mimamori-last" className="m-0 text-[20px] font-black leading-snug">
              「勉強したの？」を、
              <wbr />
              記録にかえる。
            </h2>
            <p className="m-0 mt-1.5 text-[14px] leading-relaxed text-[#3A3D55]">
              月額{yen(MIMAMORI.priceJpy)}円（税込）。お申し込みは、曜日と時刻・報告の送り先を決めるだけです。いつでも解約できます。
            </p>
            <TrackedLink href="#moushikomi" event="jishu_cta_click" params={{ to: "apply", place: "mimamori_last" }} className={`${primary} mt-3`}>
              {userId ? "曜日と時刻を決めて、申し込む" : "申し込みへ進む"}
            </TrackedLink>
            <p className="m-0 mt-2 text-[12.5px] text-[#5A5D73]">
              まずは無料の
              <Link href={jishuHref(JISHU.room)} className="mx-0.5 font-black text-[#1533B8]">
                {JISHU.free}
              </Link>
              だけ使うこともできます。
            </p>
          </section>
          <MimamoriSticky price={`月額${yen(MIMAMORI.priceJpy)}円（税込）`} label={userId ? "申し込む" : "申し込みへ"} />
        </>
      )}

      <p className="m-0 mt-8 text-[13px] leading-relaxed text-[#4A4D63]">
        <Link href={`${MIMAMORI.path}/terms`} className="font-black text-[#1533B8]">
          {JISHU.paid}利用規約
        </Link>
        ／
        <Link href="/legal/tokushoho" className="font-black text-[#1533B8]">
          特定商取引法に基づく表記
        </Link>
        ／
        <Link href="/legal/terms" className="font-black text-[#1533B8]">
          アオハルOS利用規約
        </Link>
        ／
        <Link href="/legal/privacy" className="font-black text-[#1533B8]">
          プライバシーポリシー
        </Link>
        ／お問い合わせ：pr@bluespring.co.jp
      </p>
    </StationShell>
  );
}
