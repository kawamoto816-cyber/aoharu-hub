import type { Metadata } from "next";
import Link from "next/link";
import { HimekuriCard, HimekuriMaker, type Preset } from "@/components/himekuri/Maker";
import { LearnShell } from "@/components/learn/LearnShell";
import { SeasonLand } from "@/components/season/SeasonLand";
import { SendRow } from "@/components/season/SendRow";
import { HIMEKURI_GRADES, himekuriQuestions } from "@/lib/himekuri";
import { COUNTDOWN } from "@/lib/season/countdown";
import { SEASON_PUBLIC, seasonRobots } from "@/lib/season/flags";

// /learn/himekuri：日めくりカウントダウンメーカー（2026-12-20 第5便 K4）。
// 卒業・入試・学年末テストの日まで「あと何日」を、1日1枚の日めくりにして印刷する。1〜3月に、先生が教室にはる掲示をねらう。
// 1日1問は、えらんだ学年の単元の確認の問い（新しい問題は作らない）。祝日は内閣府の表で確かめた分だけ（lib/himekuri）。
// えらんだ内容は端末にだけ残す。名前や学校名は聞かない。

const SITE = "https://app.bluespring.co.jp";
const PAGE_URL = `${SITE}/learn/himekuri`;
const TITLE = "日めくりカウントダウンメーカー｜卒業・入試まで「あと何日」を1日1問つきで印刷（無料）｜アオハルラーン";
const DESCRIPTION = "卒業式・入試・学年末テストの日まで「あと何日」を、1日1枚の日めくりカレンダーにして印刷できます。学校のある日だけを数えることも、毎日数えることもできます。小1〜中3の学年をえらぶと、確認の問いが1日1問ずつ入ります。教室の掲示や、家庭の受験カレンダーに。登録なし・無料。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PAGE_URL },
  robots: seasonRobots(SEASON_PUBLIC),
};

// 試験の日（lib/season/countdown.ts。どれも公式の資料で確かめた日）
const PRESETS: Preset[] = COUNTDOWN.map((c) => ({ key: c.id, label: c.label, date: c.date, name: `${c.label}（${c.dateText}）` }));
const GRADES = HIMEKURI_GRADES.map((g) => ({ key: g.key, label: g.label }));
// 見本（小6の問い・卒業まであと30日。2027年3月19日を目標にして毎日数えたときの形）
const SAMPLE_Q = himekuriQuestions(HIMEKURI_GRADES.find((g) => g.key === "sho6") ?? HIMEKURI_GRADES[0], 3);

export default function Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "まなぶ", item: `${SITE}/learn` },
      { "@type": "ListItem", position: 2, name: "日めくりカウントダウンメーカー", item: PAGE_URL },
    ],
  };
  return (
    <LearnShell narrow printWide printBare crumbs={[{ href: "/learn", label: "まなぶ" }, { label: "日めくりカウントダウン" }]}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <SeasonLand event="himekuri_view" />
      <div className="print:hidden">
        <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">教室の掲示・受験のカレンダー</p>
        <h1 className="m-0 mt-1 text-[26px] font-black leading-tight">日めくりカウントダウンメーカー</h1>
        <p className="m-0 mt-2 text-[15px] leading-relaxed text-[#3A3D55]">
          卒業式・入試・学年末テストの日まで「あと何日」を、1日1枚の日めくりにして印刷できます。学年をえらぶと、その学年の確認の問いが1日に1問ずつ入り、答えは次の日のカードに出ます。登録なし・無料です。
        </p>
        <div className="mt-4 flex items-start gap-3">
          <div className="w-[150px] shrink-0 overflow-hidden rounded-[10px] border-[1.5px] border-[#15172B]" style={{ aspectRatio: "194 / 279" }}>
            <HimekuriCard day={{ date: "2027-02-17", n: 30 }} label="卒業まで" day0="卒業の日" up={1} q={SAMPLE_Q[1]} prev={SAMPLE_Q[0]} />
          </div>
          <ol className="m-0 grid list-decimal gap-1.5 pl-5 text-[14px] leading-relaxed">
            <li>その日（卒業式・入試・テストの日）をえらぶ</li>
            <li>数え方と、紙の使い方をえらぶ</li>
            <li>印刷して、教室や机にはる。毎朝1枚めくる</li>
          </ol>
        </div>
        <p className="m-0 mt-1 text-[12px] text-[#3A3D55]">左は見本です（A4に1日ぶん）。</p>
      </div>

      <div className="mt-5 print:mt-0">
        <HimekuriMaker presets={PRESETS} grades={GRADES} />
      </div>

      <div className="print:hidden">
        <section className="mt-8">
          <h2 className="m-0 text-[17px] font-black">こんなときに</h2>
          <ul className="m-0 mt-2 grid list-disc gap-1 pl-5 text-[14.5px] leading-relaxed">
            <li>小6・中3の教室で、卒業までのカウントダウンを掲示する</li>
            <li>塾の教室や家の机で、入試の日までを1枚ずつめくる</li>
            <li>学年末テスト・修了式までの日数を、クラスで見えるようにする</li>
          </ul>
        </section>
        <section className="mt-6">
          <h2 className="m-0 text-[17px] font-black">1日1問と、数え方について</h2>
          <ul className="m-0 mt-2 grid list-disc gap-1 pl-5 text-[14px] leading-relaxed text-[#3A3D55]">
            <li>1日1問は、アオハルラーンの単元の「確認の問い」を、教科を順番に回して入れています。カードの QR コードから、その問いの単元の図解が開きます（A4に4日ぶんのときは、QR コードは入りません）。</li>
            <li>
              「学校のある日だけ」では、土曜・日曜と、国民の祝日・休日をのぞいて数えます。祝日は、内閣府の
              <a href="https://www8.cao.go.jp/chosei/shukujitsu/gaiyou.html" target="_blank" rel="noopener noreferrer" className="text-[#1533B8] underline underline-offset-2">
                「国民の祝日について」
              </a>
              にある2027年5月までの分を入れています。
            </li>
            <li>冬休み・学校の行事の休み・土曜授業などは、「数える日を直す」で1日ずつ切りかえられます。</li>
            <li>えらんだ内容は、お使いの端末の中にだけ残ります。名前や学校名は聞きません。</li>
          </ul>
        </section>
        <nav aria-label="ほかのページ" className="mt-8 grid gap-2">
          <SendRow path="/learn/himekuri" text="日めくりカウントダウンメーカー（卒業・入試まであと何日）" place="himekuri" />
          {[
            { href: "/learn/ato-nannichi", label: "試験まであと何日（共通テスト・英検・公立高校入試）" },
            { href: "/learn/gakunen", label: "学年ごとの総復習（小1〜中3。まとめ・まとめテスト・プリント）" },
            { href: "/learn/nyushi-matome", label: "高校入試の総まとめ（中学3年間・5教科）" },
            { href: "/learn/sensei#riyo", label: "授業や学級通信での使い方（無料・出典を書けば自由に使えます）" },
          ].map((x) => (
            <Link key={x.href} href={x.href} className="flex min-h-[48px] items-center justify-between gap-2 rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-3.5 py-2 text-[14px] font-black leading-snug text-[#15172B] no-underline">
              <span>{x.label}</span>
              <span aria-hidden="true">→</span>
            </Link>
          ))}
        </nav>
      </div>
    </LearnShell>
  );
}
