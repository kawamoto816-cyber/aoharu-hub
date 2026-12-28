import type { Metadata } from "next";
import Link from "next/link";
import { JishuLanding } from "@/components/station/JishuLanding";
import { StationShell } from "@/components/station/StationShell";
import { TrackedLink } from "@/components/TrackedLink";
import { JISHU_META } from "@/lib/station/brand-meta";
import { BIN, BIN_TIMETABLE, NEXT } from "@/lib/station/gakushubin";
import { TOC_LIVE } from "@/lib/toc/flags";

// /station：アオハルステーションの入口。2026-11-29 に組み直した（代表の判断）。
//   ・まず駅ぜんたいを見せ、のりば案内（ラーニングトレイン・アオハルーム・アオハルパスポート・職員室）から行き先をえらぶ
//   ・売るものは「アオハル ラーニングトレイン（通称ラートレ。旧称：学習便）」1つ。保護者のLINEに届く報告の見本はのりば1に置く
//   ・無料の自習室「アオハルーム」は、ちがい（時刻の約束・見守り役・保護者への報告）が分かる表といっしょにのりば2へ
//   ・アオハルパスポート（/station/passport）と「学校に出せる学習の記録」（/station/passport/record）、職員室（/station/staff）へつなぐ。
//     「ラーニングパスポート」は他社の登録商標（第6648496号）なので使わない。「出席認定」「出席になる」とは書かない（出席の扱いは在籍校の校長の判断）
//   ・準備中の試作（サークル・教壇・掲示板・格付け・コイン・自分の棚）は /station/lab（実験室）。ナビからは外し、いちばん下に置く
// 文言を直すときは、保護者向けご案内（/station/gakushubin）と食いちがわないようにする。
//
// 2026-12-28：新しい名前「アオハル オンライン自習室」（自由席＝無料・見守りコース＝月額980円）の入口は components/station/JishuLanding.tsx。
//   lib/toc/flags.ts の jishushitsu が true になると、このページはそちらになる（確認用：/station/v2）。それまでは、下の中身のまま。

// 検索に出す（2026-11-23 代表の公開OK）。タイトルと説明文は layout.tsx のものを使う。
export const metadata: Metadata = TOC_LIVE.jishushitsu ? { ...JISHU_META, alternates: { canonical: "https://app.bluespring.co.jp/station" }, robots: { index: true, follow: true } } : {
  alternates: { canonical: "https://app.bluespring.co.jp/station" },
  robots: { index: true, follow: true },
  // 共有用の画像は、駅の入口の一言のもの（ラーニングトレインのご案内 /station/gakushubin は og-learning-train.png のまま）
  openGraph: {
    title: "アオハルステーション｜行き先のない勉強は、もうおしまい。",
    description: "時刻表のある列車「ラーニングトレイン」、無料の自習室「アオハルーム」、学んだ記録が残る「アオハルパスポート」。行き先に合わせて、のりばをえらべる学習の駅です。",
    url: "https://app.bluespring.co.jp/station",
    images: [{ url: "/og-station.png", width: 1200, height: 630, alt: "アオハルステーション：行き先のない勉強は、もうおしまい。" }],
  },
  twitter: { card: "summary_large_image", images: ["/og-station.png"] },
};

const REPORTS = [
  { label: "未着のお知らせ　19:35", lines: ["予約の夜便（19:30発）にまだ乗車していません。20:00までは途中から乗れます。"] },
  { label: "当日報告　21:02", lines: ["乗車 19:28 ／ 下車 20:57（90分・完走）", "宣言：連立方程式の演習を20問", "結果：24問を解き、19問正解"] },
  { label: "週報　日曜の夕方", lines: ["予約4便のうち4便に乗車。合計6時間", "84問を解き63問正解。単元模試2回"] },
];

const COMPARE: [string, string, string][] = [
  ["開いている時間", "いつでも", BIN_TIMETABLE.map((t) => `${t.name} ${t.days}`).join("／")],
  ["時刻の約束", "なし。いつ来ても、いつ出てもよい", "あり。予約した便に乗る"],
  ["見守り役", "いません", "毎便います（進行と声かけ）"],
  ["保護者への報告", "ありません", "未着通知・当日報告・週報"],
  ["班とホームルーム", "ありません", "5人の班で週1回"],
  ["声・映像", "ありません（ニックネームと「集中中」の表示だけ）", "Zoom。顔出しは任意"],
];

const STEPS: [string, string, string][] = [
  ["19:25", "入室", "ニックネームで入る"],
  ["19:30", "点呼・宣言", "今日やる量を言う"],
  ["19:35", "25分 × 2", "間に5分休憩"],
  ["20:35", "解き直し 15分", "間違えた問題だけ"],
  ["20:50", "説明して終了", "学んだことを1分で"],
  ["21:00", "報告が届く", "その日のうちに"],
];

const FAQS: [string, string][] = [
  ["分からない問題は誰が教えてくれますか", "見守り役は教科を教えません。教材のアオハルラーンと、その中のAIコーチで解決します。"],
  ["スマートフォン1台でも参加できますか", "できません。パソコンまたはタブレットをご用意ください。"],
];

const PLATFORMS: { href: string; tag: string; name: string; text: string; hot?: boolean }[] = [
  { href: "#train", tag: "のりば1", name: "ラーニングトレイン", text: `見守りつきの90分。保護者にLINEで報告。次は${NEXT.season}` },
  { href: "#room", tag: "のりば2", name: "アオハルーム", text: "無料の自習室。25分の集中をくり返す", hot: true },
  { href: "#passport", tag: "手もと（無料）", name: "アオハルパスポート", text: "学んだ記録を1か所に。学校に出せる記録も" },
  { href: "#staff", tag: "窓口", name: "職員室", text: "保護者・先生のかたはこちら" },
];

const PASSPORT: [string, string, string][] = [
  ["セルフ学習ログ", "アオハルラーンで学んだ単元と、解いた数・正解の数が、日ごとにならびます。", "無料"],
  ["乗車の記録", "ラーニングトレインに乗った日と時刻、宣言したこと。参加している人にだけ出ます。", "参加者"],
  ["アオハルームの記録", "無料の自習室で集中した時間が、日ごとに残ります。", "無料"],
  ["学校に出せる学習の記録", "学校に通いづらい時期や、フリースクールで学んでいるときに、家庭やオンラインで学んだ記録を、学校へ提出できる1枚の書類にします。出席の扱いは、在籍する学校の校長先生が判断します。", "無料"],
];

const card = "rounded-[16px] border-[1.5px] border-[#15172B] bg-white p-4 sm:p-5";
const primary = "inline-flex min-h-[52px] items-center justify-center rounded-[14px] bg-[#1533B8] px-6 text-[16px] font-black text-white no-underline shadow-[0_4px_0_#0B1F7A]";
const secondary = "inline-flex min-h-[52px] items-center justify-center rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-6 text-[16px] font-black text-[#15172B] no-underline";

export default function Page() {
  if (TOC_LIVE.jishushitsu) return <JishuLanding />;
  return (
    <StationShell notice={<></>}>
      {/* 駅の入口：一言と、のりば案内 */}
      <section>
        <p className="m-0 text-[13px] font-black tracking-wide text-[#1533B8]">アオハルステーション</p>
        <h1 className="m-0 mt-2 text-[30px] font-black leading-[1.4] sm:text-[40px]">
          行き先のない勉強は、
          <br />
          もうおしまい。
        </h1>
        <p className="m-0 mt-3 max-w-[40em] text-[15.5px] leading-relaxed text-[#3A3D55]">
          目的地まで、迷わず進める学習の駅をつくりました。時刻表のある列車「ラーニングトレイン」、いつでも入れる無料の自習室、学んだ記録が残るパスポート。行き先に合わせて、のりばをえらんでください。
        </p>
        <nav aria-label="のりば案内" className="mt-5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {PLATFORMS.map((p) => (
            <a key={p.href} href={p.href} className={`block rounded-[16px] border-[1.5px] border-[#15172B] p-4 text-[#15172B] no-underline ${p.hot ? "bg-[#FFE45C] shadow-[4px_4px_0_#15172B]" : "bg-white"}`}>
              <span className="block text-[12px] font-black text-[#1533B8]">{p.tag}</span>
              <span className="block text-[18px] font-black">{p.name}</span>
              <span className="block text-[13px] leading-relaxed text-[#3A3D55]">{p.text}</span>
            </a>
          ))}
        </nav>
      </section>

      {/* のりば1：ラーニングトレイン。約束と、届くものの見本 */}
      <section id="train" className="mt-10 grid scroll-mt-20 items-center gap-6 lg:grid-cols-2">
        <div>
          <p className="m-0 text-[13px] font-black text-[#1533B8]">のりば1　{BIN.name}（通称 {BIN.nick}）</p>
          <p className="m-0 mt-2 inline-block rounded-full bg-[#15172B] px-3 py-1 text-[12.5px] font-black text-[#FFE45C]">
            中学生・次の発車は{NEXT.season}（いまは募集なし）
          </p>
          <h2 className="m-0 mt-3 text-[28px] font-black leading-[1.35] sm:text-[34px]">
            「勉強しなさい」を、
            <br />
            わたしたちが
            <br />
            引き受けます。
          </h2>
          <p className="m-0 mt-3 text-[15.5px] leading-relaxed text-[#3A3D55]">
            決まった時刻にオンラインの自習室に集まり、見守り役のもとで90分学ぶ列車です（旧称：学習便）。乗ったかどうか、何問解いたかを、その日のうちに保護者の方へお届けします。
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <TrackedLink href="/station/gakushubin" event="bin_guide_click" params={{ location: "station_hero" }} className={primary}>
              保護者の方へ：ご案内
            </TrackedLink>
          </div>
          <p className="m-0 mt-3 text-[13px] leading-relaxed text-[#4A4D63]">
            無料の体験：{NEXT.trial}（予定）。
          </p>
          <p className="m-0 mt-2 text-[14px] font-black">
            <Link href="/station/room" className="text-[#1533B8]">生徒のみなさんへ：まず無料の自習室（アオハルーム）に入ってみる →</Link>
          </p>
        </div>
        <div className="rounded-[20px] border-[1.5px] border-[#15172B] bg-[#8FA8C8] p-4 shadow-[5px_5px_0_#15172B]">
          <p className="m-0 text-[12.5px] font-black">保護者の方のLINEに届くもの（見本）</p>
          <div className="mt-2 grid gap-2.5">
            {REPORTS.map((r) => (
              <div key={r.label} className="rounded-[4px_16px_16px_16px] bg-white px-3.5 py-3 text-[13.5px] leading-relaxed">
                <p className="m-0 text-[12.5px] font-black text-[#1B7F3B]">{r.label}</p>
                {r.lines.map((l) => (
                  <p key={l} className="m-0">{l}</p>
                ))}
              </div>
            ))}
          </div>
          <p className="m-0 mt-2 text-[12px]">書くのは事実と数字だけです。評価や指導の言葉は入れません。</p>
        </div>
      </section>

      {/* 1回の流れ */}
      <section className="mt-8">
        <h3 className="m-0 text-[20px] font-black leading-snug">1回は90分。毎回おなじ流れです</h3>
        <p className="m-0 mt-1 text-[14px] leading-relaxed text-[#4A4D63]">夜便の例です。見守り役は進行と声かけだけを行い、教科は教えません。</p>
        <ol className="m-0 mt-4 grid list-none gap-2.5 p-0 sm:grid-cols-3 lg:grid-cols-6">
          {STEPS.map(([t, name, text]) => (
            <li key={t} className="rounded-[14px] border-[1.5px] border-[#15172B] bg-white p-3">
              <span className="block text-[12.5px] font-black text-[#1533B8]">{t}</span>
              <span className="block text-[15px] font-black">{name}</span>
              <span className="block text-[12.5px] text-[#4A4D63]">{text}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* 時刻表と次の予定 */}
      <section className="mt-8">
        <h3 className="m-0 text-[20px] font-black leading-snug">時刻表と次の予定</h3>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {BIN_TIMETABLE.map((t) => (
            <div key={t.name} className={card}>
              <p className="m-0 text-[12px] font-black text-[#1533B8]">時刻表（前回の案）</p>
              <p className="m-0 text-[17px] font-black">{t.name}　{t.days}</p>
              <p className="m-0 text-[14px] text-[#3A3D55]">{t.time}</p>
            </div>
          ))}
          <div className={`${card} !bg-[#FFF6C4]`}>
            <p className="m-0 text-[12px] font-black text-[#1533B8]">次の予定</p>
            <p className="m-0 text-[17px] font-black">{NEXT.season}</p>
            <p className="m-0 text-[14px] text-[#3A3D55]">無料の体験は{NEXT.trial}、本番は{NEXT.main}の予定です。時刻と参加費は、募集を始めるときにお知らせします。</p>
          </div>
        </div>
      </section>

      {/* のりば2：アオハルーム。ラーニングトレインとのちがい */}
      <section id="room" className="mt-12 scroll-mt-20">
        <p className="m-0 text-[13px] font-black text-[#1533B8]">のりば2　アオハルーム</p>
        <h2 className="m-0 mt-1 text-[22px] font-black leading-snug">無料の自習室。ちがいは「約束」と「報告」です</h2>
        <p className="m-0 mt-1 text-[14px] leading-relaxed text-[#4A4D63]">
          ひとりで学ぶのも、みんなで黙って学ぶのも無料です。時刻を決めて見守られ、記録が保護者に届くのがラーニングトレインです。
        </p>
        <div className={`${card} mt-4 overflow-x-auto !p-2`}>
          <table className="w-full min-w-[560px] border-collapse text-left text-[14px]">
            <thead>
              <tr>
                <td className="p-3" />
                <th scope="col" className="p-3 font-black">
                  アオハルーム
                  <span className="block text-[12.5px] text-[#1533B8]">無料の自習室</span>
                </th>
                <th scope="col" className="rounded-t-[10px] bg-[#FFE45C] p-3 font-black">
                  {BIN.name}
                  <span className="block text-[12.5px]">次は{NEXT.season}</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {COMPARE.map(([k, free, paid]) => (
                <tr key={k} className="border-t border-[#C9C6B8]">
                  <th scope="row" className="p-3 font-black">{k}</th>
                  <td className="p-3 text-[#4A4D63]">{free}</td>
                  <td className="bg-[#FFF6C4] p-3 font-bold">{paid}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-4 flex flex-wrap gap-3">
          <TrackedLink href="/station/gakushubin" event="bin_guide_click" params={{ location: "station_compare" }} className={primary}>ラーニングトレインのご案内（保護者の方）</TrackedLink>
          <Link href="/station/room" className={secondary}>無料の自習室に入る（生徒）</Link>
        </div>
      </section>

      {/* 無料の自習室 */}
      <section className="mt-8">
        <h3 className="m-0 text-[18px] font-black leading-snug">アオハルームの使い方</h3>
        <p className="m-0 mt-1 text-[14px] leading-relaxed text-[#4A4D63]">
          みんなで黙って学ぶ部屋です。25分集中して、ふり返り、休憩する。いつでも入れます。無料登録してニックネームを決めると、席に座って、ランキングに名前が出ます。
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className={card}>
            <h4 className="m-0 text-[16px] font-black">ひとりだと続かない日に</h4>
            <p className="m-0 mt-1 text-[14px] leading-relaxed text-[#3A3D55]">やることを決めて集中し、終わったらふり返る。競うのは座っていた時間ではなく、学んだ量（学びポイント）です。</p>
            <Link href="/station/room" className={`${secondary} mt-3`}>アオハルームに入る</Link>
          </div>
          <div className="rounded-[16px] bg-[#15172B] p-4 text-white sm:p-5">
            <p className="m-0 text-[12.5px] font-black text-[#FFE45C]">それでも続かないときは</p>
            <p className="m-0 text-[20px] font-black">時刻を決めて、見守られるラーニングトレインへ</p>
            <p className="m-0 mt-1 text-[14px] leading-relaxed text-white/75">次は春休みと新学期の予定です。それまでは、無料の自習室をどうぞ。</p>
          </div>
        </div>
      </section>

      {/* アオハルパスポート */}
      <section id="passport" className="mt-12 scroll-mt-20">
        <p className="m-0 text-[13px] font-black text-[#1533B8]">手もと　アオハルパスポート</p>
        <h2 className="m-0 mt-1 text-[22px] font-black leading-snug">学んだ記録を、1か所に</h2>
        <p className="m-0 mt-1 text-[14px] leading-relaxed text-[#4A4D63]">
          アプリの中の、あなたの記録のページです（機械のタブレットや冊子を配るものではありません）。どの駅で乗って、どこまで進んだか。旅の記録が残るように、学びの記録を残します。無料の登録で使えます。
        </p>
        <ul className="m-0 mt-4 grid list-none gap-3 p-0 sm:grid-cols-2">
          {PASSPORT.map(([name, text, state]) => (
            <li key={name} className={card}>
              <span className="inline-block rounded-full border border-[#15172B] px-2 py-0.5 text-[11.5px] font-black">{state}</span>
              <h3 className="m-0 mt-1 text-[16px] font-black">{name}</h3>
              <p className="m-0 mt-1 text-[14px] leading-relaxed text-[#3A3D55]">{text}</p>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link href="/station/passport" className={primary}>アオハルパスポートをひらく</Link>
          <Link href="/station/staff" className={secondary}>学校に出す記録の作り方（保護者の方）</Link>
        </div>
      </section>

      {/* 職員室：保護者・先生の窓口 */}
      <section id="staff" className="mt-12 scroll-mt-20">
        <p className="m-0 text-[13px] font-black text-[#1533B8]">窓口　職員室</p>
        <h2 className="m-0 mt-1 text-[22px] font-black leading-snug">見守る大人のかたへ（保護者・先生）</h2>
        <p className="m-0 mt-1 text-[14px] leading-relaxed text-[#4A4D63]">
          保護者の方も、塾・学校・フリースクールの先生も、窓口はここ1つです。お子さま・生徒の記録は、本人が見せると決めた相手だけが見られます。
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className={card}>
            <h3 className="m-0 text-[16px] font-black">保護者の方</h3>
            <p className="m-0 mt-1 text-[14px] leading-relaxed text-[#3A3D55]">ラーニングトレインの内容と、LINEに届く報告のご案内です。</p>
            <TrackedLink href="/station/gakushubin" event="bin_guide_click" params={{ location: "station_staff" }} className={`${secondary} mt-3`}>ご案内を見る</TrackedLink>
          </div>
          <div className={card}>
            <h3 className="m-0 text-[16px] font-black">塾・学校・フリースクールの先生</h3>
            <p className="m-0 mt-1 text-[14px] leading-relaxed text-[#3A3D55]">何人もの生徒の学習を一覧で見たいときは、先生用ダッシュボードつきの教室向けプランがあります。</p>
            <Link href="/juku" className={`${secondary} mt-3`}>塾・教室向けのご案内</Link>
          </div>
        </div>
        <Link href="/station/staff" className={`${primary} mt-4`}>職員室へ：記録の見かたと、学校に出す記録</Link>
      </section>

      {/* 約束しないこと・安全 */}
      <section className="mt-10 grid gap-3 sm:grid-cols-2">
        <div className={card}>
          <h2 className="m-0 text-[17px] font-black">約束しないこと</h2>
          <ul className="m-0 mt-2 list-disc pl-5 text-[14px] leading-relaxed text-[#3A3D55]">
            <li>見守り役は教科を教えません</li>
            <li>成績の向上はお約束しません</li>
            <li>お約束するのは、学習の時間と、その記録です</li>
          </ul>
        </div>
        <div className={card}>
          <h2 className="m-0 text-[17px] font-black">安心のための決まり</h2>
          <ul className="m-0 mt-2 list-disc pl-5 text-[14px] leading-relaxed text-[#3A3D55]">
            <li>表示名はニックネームだけ。本名・学校名は出しません</li>
            <li>生徒どうしの個別メッセージはできません</li>
            <li>顔出しは任意。便は録画し、30日後に削除します</li>
          </ul>
        </div>
      </section>

      {/* よくあるご質問 */}
      <section className="mt-10">
        <h2 className="m-0 text-[22px] font-black leading-snug">よくあるご質問</h2>
        <dl className="m-0 mt-2">
          {FAQS.map(([q, a]) => (
            <div key={q} className="border-b border-[#C9C6B8] py-3">
              <dt className="text-[15px] font-black">Q. {q}</dt>
              <dd className="m-0 mt-1 text-[14px] leading-relaxed text-[#3A3D55]">{a}</dd>
            </div>
          ))}
        </dl>
        <TrackedLink href="/station/gakushubin" event="bin_guide_click" params={{ location: "station_faq" }} className="mt-3 inline-block text-[14px] font-black text-[#1533B8]">よくあるご質問をすべて見る →</TrackedLink>
      </section>

      {/* 申し込み */}
      <section className={`${card} mt-10 !bg-[#EEF1FF] text-center`}>
        <p className="m-0 text-[20px] font-black">ラーニングトレインの次の発車は、{NEXT.season}</p>
        <p className="m-0 mt-1 text-[14px] text-[#3A3D55]">いまは募集をしていません。春の申込は、ご案内のページで始めます。</p>
        <TrackedLink href="/station/gakushubin" event="bin_guide_click" params={{ location: "station_bottom" }} className={`${primary} mt-4`}>保護者の方へ：ご案内</TrackedLink>
      </section>

      <p className="m-0 mt-8 text-[13px] leading-relaxed text-[#4A4D63]">
        ラーニングサークル・教壇・掲示板・格付け・ブルーコインは準備中です。試作は
        <Link href="/station/lab" className="mx-1 font-black text-[#1533B8]">実験室</Link>
        にまとめました。
      </p>
    </StationShell>
  );
}
