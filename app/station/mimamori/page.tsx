import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import { CheckoutSuccessTracker } from "@/components/CheckoutSuccessTracker";
import { SmartSignUpButton } from "@/components/SmartSignUpButton";
import { MimamoriApply, MimamoriManage, MimamoriResend, type ManageState } from "@/components/station/Mimamori";
import { StationShell } from "@/components/station/StationShell";
import { SeasonLand } from "@/components/season/SeasonLand";
import { getCurrentUserId } from "@/lib/aoharu-entitlements";
import { JISHU, jishuHomeHref } from "@/lib/station/brand";
import { MIMAMORI, manageUrl, sampleMails, scheduleLabel, subActive, subEnded, subLabel, type MimamoriConfig, type MimamoriSub } from "@/lib/station/mimamori";
import { getRecord, getRecordByKey, type MimamoriRecord } from "@/lib/station/mimamori-store";
import { ensureForSession, syncRecord } from "@/lib/station/mimamori-stripe";
import { getRoomMember } from "@/lib/station/room-store";
import { TOC_LIVE } from "@/lib/toc/flags";

// /station/mimamori：アオハル オンライン自習室「見守りコース」（保護者の方のページ。2026-12-28）。
//   ご案内 → お申し込み（お子さんのアカウントでログインして、保護者の方が申し込む）→ 設定（メールのリンクから。予定・送り先・報告の停止・解約）
// 開いた人で、出すものが変わる：
//   ・支払いから戻った直後（?checkout=success&session_id=…）… 受けつけの知らせと、設定ページへの入口
//   ・メールのリンクから（鍵がクッキーにある）… 設定ページ
//   ・ログイン中で、もう使っているアカウント … いまの予定と、リンクの送り直し（設定は変えられない）
//   ・ログイン中で、まだのアカウント … お申し込み（MIMAMORI.open が true のときだけ）
//   ・ログインしていない … ログインの案内
// 申し込みを受けつける前（MIMAMORI.open が false）は、ご案内だけを出して「準備中」と書く。
//   そのあいだだけ、?mihon=apply（お申し込みの画面）・?mihon=manage（設定ページ）で、見本の画面を出せる（何も送らない。じゅんさんが本番で形を確かめるため）。
// 値段・時刻の決まりは lib/station/mimamori.ts。文は、入口（components/station/JishuLanding.tsx）・特定商取引法に基づく表記と食いちがわないようにする。
export const dynamic = "force-dynamic";

const TITLE = `${JISHU.paid}｜保護者の方へ｜${JISHU.name}`;
const DESC = `決めた時刻に入室したかを記録し、未着のお知らせ・当日の報告・週の報告を、保護者の方にメールで届けます。月額${MIMAMORI.priceJpy}円（税込）。人は同席しません。`;

export async function generateMetadata({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }): Promise<Metadata> {
  const sp = await searchParams;
  // 新しい名前に切りかえる前・設定や支払いの画面は、検索に出さない
  const index = TOC_LIVE.jishushitsu && !sp.m && !sp.checkout && !sp.mihon;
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
          ["3", "保護者の方に、メールが届く", `未着のお知らせ（予定の${MIMAMORI.lateMin}分後）・当日の報告・週の報告（月曜の朝7時）。`],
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
          </ul>
        </div>
        <div className={card}>
          <h2 className="m-0 text-[17px] font-black">お申し込みの前に</h2>
          <ul className="m-0 mt-2 list-disc pl-5 text-[13.5px] leading-relaxed text-[#3A3D55]">
            <li>人は同席しません（先生・見守り役はいません）。教科は教えません</li>
            <li>成績の向上は、お約束しません</li>
            <li>入室は「{JISHU.free}で、集中のタイマーを始めたこと」で数えます。カメラやマイクは使いません</li>
            <li>届くのは、入室の時刻・集中した時間・解いた問題の数・単元の名前です。お子さんにも、同じことを画面でお知らせします</li>
            <li>メールが届かないときは、迷惑メールのフォルダと、pr@bluespring.co.jp からの受信の設定をお確かめください</li>
          </ul>
        </div>
      </section>
    </>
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
        決めた時刻に、お子さんが家から自習室に入ったかを記録して、保護者の方にメールでお届けします。「勉強したの？」と聞くかわりに、記録で確かめられます。
        <Link href={HOME} className="ml-1 font-black text-[#1533B8]">
          {JISHU.name}の入口へ →
        </Link>
      </p>

      <div className="mt-5">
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
        ) : !MIMAMORI.open ? (
          <div className={`${card} !bg-[#FFF8D6]`}>
            <h2 className="m-0 text-[18px] font-black">お申し込みの受付は、準備中です</h2>
            <p className="m-0 mt-1 text-[14px] leading-relaxed">
              受付を始めるまで、{JISHU.free}（無料の自習室）をお使いください。
            </p>
            <Link href={JISHU.room} className={`${secondary} mt-3`}>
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

      {!parent && mihon !== "manage" && <Guide />}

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
