import type { Metadata } from "next";
import Link from "next/link";
import { StationShell } from "@/components/station/StationShell";
import { TrackedLink } from "@/components/TrackedLink";
import { JISHU } from "@/lib/station/brand";
import { NEXT } from "@/lib/station/gakushubin";
import { MIMAMORI } from "@/lib/station/mimamori";
import { paidWatch } from "@/lib/station/paid";
import { PLUS } from "@/lib/plus/config";
import { jishuNow, stHref } from "@/lib/station/preview";
import { TOC_LIVE } from "@/lib/toc/flags";

// /station/staff：職員室。見守る大人（保護者・塾や学校やフリースクールの先生）の窓口を1つにまとめたページ（2026-11-29 代表の指示・第3段）。
// 大人用のアカウントや名簿はまだ作らない。子ども本人がアオハルパスポートで作る共有リンク（数字だけ）と、学校に出す記録（印刷）を使う。
// 文部科学省の通知（元文科初第698号・別記2）の要件は、2026-11-29 に本文を読んで短くまとめた。対面指導はこのサービスに無いので、「記録を出せば出席扱いになる」と読める書き方はしない。
// 2026-12-28：新しい名前（アオハル自習室。スイッチが入っているか、確認用の /station/v2/staff で開いたとき）では、
//   「保護者の方」の箱を「見守りコース」のご案内にする（ここは保護者・先生のページなので、値段を書いてよい）。値段は lib/station/mimamori.ts から読む。
const JISHU_TITLE = `職員室（保護者・先生のかたへ）｜${JISHU.name}`;
const DESC =
  "お子さま・生徒の学習の記録を、保護者の方や先生が見るための窓口です。数字だけを見られる共有リンクと、学校に提出できる学習の記録の作り方をまとめています。";
const JISHU_META: Metadata = {
  title: JISHU_TITLE,
  description: DESC,
  alternates: { canonical: "https://app.bluespring.co.jp/station/staff" },
  robots: { index: true, follow: true },
  openGraph: {
    title: JISHU_TITLE,
    description: DESC,
    url: "https://app.bluespring.co.jp/station/staff",
    images: [{ url: "/og-jishushitsu.png", width: 1200, height: 630, alt: `${JISHU.name}：${JISHU.line}` }],
  },
  twitter: { card: "summary_large_image", images: ["/og-jishushitsu.png"] },
};

export const metadata: Metadata = TOC_LIVE.jishushitsu ? JISHU_META : {
  title: "職員室（保護者・先生のかたへ）｜アオハルステーション",
  description:
    "お子さま・生徒の学習の記録を、保護者の方や先生が見るための窓口です。数字だけを見られる共有リンクと、学校に提出できる学習の記録の作り方をまとめています。",
  // 検索に出す（2026-11-29 代表の公開OK）
  alternates: { canonical: "https://app.bluespring.co.jp/station/staff" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "職員室（保護者・先生のかたへ）｜アオハルステーション",
    description:
      "お子さま・生徒の学習の記録を、保護者の方や先生が見るための窓口です。数字だけを見られる共有リンクと、学校に提出できる学習の記録の作り方をまとめています。",
    url: "https://app.bluespring.co.jp/station/staff",
    images: [
      {
        url: "/og-station.png",
        width: 1200,
        height: 630,
        alt: "アオハルステーション：行き先のない勉強は、もうおしまい。",
      },
    ],
  },
  twitter: { card: "summary_large_image", images: ["/og-station.png"] },
};

const card =
  "rounded-[16px] border-[1.5px] border-[#15172B] bg-white p-4 sm:p-5";
const secondary =
  "inline-flex min-h-[48px] items-center justify-center rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-5 text-[15px] font-black text-[#15172B] no-underline";

const SEE: [string, string][] = [
  [
    "お子さまが、アオハルパスポートを開く",
    "学習に使っているアカウントでログインして、「見守る大人に見せる」の「リンクをつくる」を押します。",
  ],
  [
    "できたリンクを、送ってもらう",
    "LINE やメールで受け取ります。リンクは、お子さま本人がいつでも作り直せます（前のリンクは開けなくなります）。",
  ],
  [
    "リンクを開く",
    "ログインは要りません。学んだ日・解いた問題の数・単元・学習の時間が見られます。お子さまが書いた文は出ません。",
  ],
];

const SCHOOL: [string, string][] = [
  [
    "先に、学校に相談する",
    "どんな記録が必要か、どのくらいの期間ごとに出すかは、学校によってちがいます。担任の先生や、不登校の支援を担当する先生にたずねてください。",
  ],
  [
    "記録をつくる",
    "お子さまのアカウントでアオハルパスポートを開き、「学校に出す記録をつくる」から期間をえらびます。",
  ],
  [
    "印刷して、名前を書いて出す",
    "氏名と学校名はサービスに保存していないので、印刷したあとに書きこみます。PDF で保存して送ることもできます。",
  ],
];

const FAQS: [string, string][] = [
  [
    "費用はかかりますか",
    "かかりません。アオハルパスポート、共有リンク、学校に出す記録は、無料の登録で使えます。",
  ],
  [
    "保護者や先生の登録は必要ですか",
    "要りません。お子さま・生徒が作った共有リンクを開くだけで、ログインなしで見られます。",
  ],
  [
    "共有リンクを止めたいときは",
    "お子さま本人が、アオハルパスポートで「リンクを作り直す」を押します。前のリンクは、その場で開けなくなります。",
  ],
  [
    "記録が出ていない日があります",
    "記録が残るのは、登録したアカウントでログインして学んだ分です。登録より前の分や、ログインしないで学んだ分は入りません。",
  ],
  [
    "どんな情報が保存されますか",
    "ニックネーム、学年、学んだ単元、解いた数と正解の数、学習の時刻と時間です。本名と学校名は保存しません。学校に出す記録の氏名の欄は、印刷したあとに手で書きます。",
  ],
  [
    "記録を出せば、出席扱いになりますか",
    "なりません。出席の扱いは、在籍する学校の校長先生が、対面での指導の状況などもふまえて判断します。この記録は、そのときに学習の状況を伝える資料の1つです。",
  ],
];

/** 有料の見守り（公開の前＝見守りコース／アオハル プラスルームの公開のあと＝プラスルームの「見守りの設定」。lib/station/paid.ts） */
const PAID = paidWatch();

/** 新しい名前のときだけ足す質問（共有リンクと、見守りコースのちがい） */
const FAQ_MIMAMORI: [string, string] = PAID.moved
  ? [
      `共有リンクと「${PAID.name}」は、どうちがいますか`,
      `共有リンクは、お子さまが見せると決めたときに、保護者の方や先生が開いて見るものです（無料）。${PAID.label}は、ご家庭で決めた時刻の入室と、その日の学習の記録（数だけ）が、保護者の方にメールで届きます（${PLUS.name}の料金にふくまれます。お申し込みは保護者の方から）。どちらも、人は同席しません。`,
    ]
  : [
      `共有リンクと「${JISHU.paid}」は、どうちがいますか`,
      `共有リンクは、お子さまが見せると決めたときに、保護者の方や先生が開いて見るものです（無料）。「${JISHU.paid}」は、ご家庭で決めた時刻の入室と、その日の学習の記録が、保護者の方にメールで届きます（月額${MIMAMORI.priceJpy}円・税込。お申し込みは保護者の方から）。どちらも、人は同席しません。`,
    ];

function Steps({ items }: { items: [string, string][] }) {
  return (
    <ol className="m-0 mt-3 grid list-none gap-2.5 p-0 sm:grid-cols-3">
      {items.map(([name, text], i) => (
        <li
          key={name}
          className="rounded-[14px] border-[1.5px] border-[#15172B] bg-white p-3"
        >
          <span className="block text-[12.5px] font-black text-[#1533B8]">
            {i + 1}
          </span>
          <span className="block text-[15px] font-black">{name}</span>
          <span className="block text-[13px] leading-relaxed text-[#3A3D55]">
            {text}
          </span>
        </li>
      ))}
    </ol>
  );
}

export default function Page() {
  // 新しい名前で出すか（スイッチが入っているか、確認用の /station/v2/staff で開いたとき）
  const jishu = jishuNow();
  const faqs = jishu ? [FAQS[0], FAQ_MIMAMORI, ...FAQS.slice(1)] : FAQS;
  return (
    <StationShell here="職員室" notice={<></>}>
      <p className="m-0 text-[13px] font-black text-[#1533B8]">窓口　職員室</p>
      <h1 className="m-0 mt-1 text-[28px] font-black leading-snug">
        見守る大人のかたへ
      </h1>
      <p className="m-0 mt-2 max-w-[42em] text-[15px] leading-relaxed text-[#3A3D55]">
        保護者の方も、塾・学校・フリースクールの先生も、窓口はここ1つです。お子さま・生徒の学習の記録は、本人が見せると決めた相手だけが見られます。
      </p>

      <section className="mt-8">
        <h2 className="m-0 text-[20px] font-black">学習の記録を見る</h2>
        <p className="m-0 mt-1 text-[14px] leading-relaxed text-[#4A4D63]">
          大人用の登録は要りません。お子さま・生徒が作るリンクを使います。
        </p>
        <Steps items={SEE} />
        <p className="m-0 mt-2 text-[13px] leading-relaxed text-[#4A4D63]">
          リンクを知っている人はだれでも開けます。先生に見せるときは、保護者の方から送ってください。
        </p>
      </section>

      <section className="mt-10">
        <h2 className="m-0 text-[20px] font-black">学校に出せる学習の記録</h2>
        <p className="m-0 mt-1 max-w-[46em] text-[14px] leading-relaxed text-[#4A4D63]">
          学校に通いづらい時期や、フリースクールで学んでいるときに、家庭やオンラインで学んだ事実を、1枚の書類にできます。書くのは記録された数字だけです。出席の扱いを決めるものではありません。出席の扱いは、在籍する学校の校長先生が判断します。
        </p>
        <Steps items={SCHOOL} />
        <div className="mt-3 flex flex-wrap gap-3">
          <Link href={stHref("/station/passport/record")} className={secondary}>
            学校に出す記録をつくる（お子さまのアカウントで）
          </Link>
        </div>
        <div className={`${card} mt-4`}>
          <h3 className="m-0 text-[16px] font-black">出席の扱いについて</h3>
          <p className="m-0 mt-1 text-[14px] leading-relaxed text-[#3A3D55]">
            家庭でオンラインの教材などを使って学んだ場合に、指導要録上「出席扱い」とできるかどうかは、文部科学省の通知にもとづいて、在籍する学校の校長先生が判断します。通知には、次のような要件が挙げられています。
          </p>
          <ul className="m-0 mt-2 list-disc pl-5 text-[14px] leading-relaxed text-[#3A3D55]">
            <li>保護者と学校のあいだに、十分な連携・協力の関係があること</li>
            <li>訪問などによる対面での指導が、定期的に続けて行われること</li>
            <li>理解の程度に合わせた、計画的な学習のプログラムであること</li>
            <li>
              校長先生が、対面での指導や学習の状況を十分に把握していること
            </li>
          </ul>
          <p className="m-0 mt-2 text-[13.5px] leading-relaxed text-[#3A3D55]">
            {`${jishu ? JISHU.name : "アオハルステーション"}が用意できるのは、このうち「学習の状況」を伝えるための記録です。対面での指導は行っていません。記録を出せば出席扱いになる、というものではありません。要件の全文は、文部科学省のページでお確かめください。`}
          </p>
          <p className="m-0 mt-2 text-[13px] leading-relaxed text-[#4A4D63]">
            文部科学省「不登校児童生徒への支援の在り方について（通知）」（令和元年10月25日・元文科初第698号）
            <a
              href="https://www.mext.go.jp/a_menu/shotou/seitoshidou/1422155.htm"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-1 font-black text-[#1533B8]"
            >
              通知の本文
            </a>
            <a
              href="https://www.mext.go.jp/a_menu/shotou/seitoshidou/1422155_00005.htm"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 font-black text-[#1533B8]"
            >
              別記2（自宅での ICT 等を活用した学習）
            </a>
          </p>
        </div>
      </section>

      <section className="mt-10 grid gap-3 sm:grid-cols-2">
        {jishu ? (
          <div className={card}>
            <h2 className="m-0 text-[17px] font-black">保護者の方</h2>
            <p className="m-0 mt-1 text-[14px] leading-relaxed text-[#3A3D55]">
              {PAID.moved
                ? `${PAID.label}では、ご家庭で決めた曜日と時刻に、お子さんが入室したかを記録します。未着のお知らせ・当日の報告が、保護者の方にメールで届きます（${PLUS.name}の料金にふくまれます。${PAID.priceIn} など）。人は同席せず、教科は教えません。`
                : `「${JISHU.paid}」では、ご家庭で決めた曜日と時刻に、お子さんが入室したかを記録します。未着のお知らせ・当日の報告・週の報告が、保護者の方にメールで届きます（月額${MIMAMORI.priceJpy}円・税込）。人は同席せず、教科は教えません。`}
            </p>
            {PAID.closed && <p className="m-0 mt-2 text-[12.5px] font-bold text-[#5A4A00]">お申し込みの受付は、準備中です。</p>}
            <TrackedLink
              href={PAID.href}
              event="jishu_cta_click"
              params={{ to: PAID.to, place: "staff" }}
              className={`${secondary} mt-3`}
            >
              {PAID.guide}
            </TrackedLink>
            <p className="m-0 mt-3 text-[12.5px] leading-relaxed text-[#4A4D63]">
              見守り役（人）が進行する回（旧称：ラーニングトレイン）は、いまは募集していません。次は{NEXT.season}の予定です。
              <TrackedLink
                href="/station/gakushubin"
                event="bin_guide_click"
                params={{ location: "staff" }}
                className="ml-1 font-black text-[#1533B8]"
              >
                ご案内 →
              </TrackedLink>
            </p>
          </div>
        ) : (
        <div className={card}>
          <h2 className="m-0 text-[17px] font-black">保護者の方</h2>
          <p className="m-0 mt-1 text-[14px] leading-relaxed text-[#3A3D55]">
            決まった時刻に集まり、見守り役のもとで学ぶ「ラーニングトレイン」では、乗ったかどうかと解いた数を、その日のうちに
            LINE でお届けします。次は春休みと新学期の予定です。
          </p>
          <TrackedLink
            href="/station/gakushubin"
            event="bin_guide_click"
            params={{ location: "staff" }}
            className={`${secondary} mt-3`}
          >
            ラーニングトレインのご案内
          </TrackedLink>
        </div>
        )}
        <div className={card}>
          <h2 className="m-0 text-[17px] font-black">
            塾・学校・フリースクールの先生
          </h2>
          <p className="m-0 mt-1 text-[14px] leading-relaxed text-[#3A3D55]">
            何人もの生徒の学習を一覧で見たいときは、先生用ダッシュボードつきの教室向けプランがあります（有料）。
          </p>
          <Link href="/juku" className={`${secondary} mt-3`}>
            塾・教室向けのご案内
          </Link>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="m-0 text-[20px] font-black">よくあるご質問</h2>
        <dl className="m-0 mt-2">
          {faqs.map(([q, ans]) => (
            <div key={q} className="border-b border-[#C9C6B8] py-3">
              <dt className="text-[15px] font-black">Q. {q}</dt>
              <dd className="m-0 mt-1 text-[14px] leading-relaxed text-[#3A3D55]">
                {ans}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={`${card} mt-10`}>
        <h2 className="m-0 text-[17px] font-black">記録の扱い</h2>
        <ul className="m-0 mt-2 list-disc pl-5 text-[14px] leading-relaxed text-[#3A3D55]">
          <li>
            表示するのはニックネーム・学年・数字だけです。本名と学校名は保存していません
          </li>
          <li>
            共有リンクには、本人が書いた文（今日やること・ふり返り）を出しません
          </li>
          <li>
            {jishu
              ? `無料の「${JISHU.free}」から、保護者の方へ報告を送ることはありません。報告のメールが届くのは、${PAID.moved ? `保護者の方が、メールアドレスを登録した（または、お申し込みになった）「${PLUS.full}」` : `保護者の方がお申し込みになった「${JISHU.paid}」`}だけです`
              : "無料の自習室「アオハルーム」から、保護者の方へ報告を送ることはありません"}
          </li>
        </ul>
      </section>
    </StationShell>
  );
}
