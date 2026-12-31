import type { Metadata } from "next";
import { PLUS } from "@/lib/plus/config";
import { TOC_LIVE } from "@/lib/toc/flags";
import Link from "next/link";
import { LearnShell } from "@/components/learn/LearnShell";
import { SeasonLand } from "@/components/season/SeasonLand";
import { SendRow } from "@/components/season/SendRow";
import { TOKI_HOME } from "@/lib/course/toki";
import { reportHref } from "@/lib/report/card";
import { BIN, NEXT } from "@/lib/station/gakushubin";
import { JISHU, jishuLive } from "@/lib/station/brand";
import { COURSE_PRICE_JPY } from "@/lib/station/course-kinds";
import { MIMAMORI, mimamoriMoved } from "@/lib/station/mimamori";

// /learn/hogosha：保護者の方への3画面（2026-12-16 戦略キュー S41）。
//   ① お子さんがすること ② 届く記録 ③ 無料と有料の線。
// 有料の案内は、保護者向けのこのページにだけ出す。値段は lib の定義（BIN・COURSE_PRICE_JPY）と /parents の表と同じものを使う。
// まだ作っていない機能（Pro に入れる予定の計画の作り直しなど）は書かない。
// 2026-12-24 公開（冬休みの提案の8番。じゅんさんの「つづけてください」）。冬休みの見守り方を足した。
const SITE = "https://app.bluespring.co.jp";
const TITLE = "保護者の方へ｜冬休みの家庭学習の見守り方と、届く学習の記録｜アオハルラーン";
const DESCRIPTION = "お子さんがアオハルラーンで何をするのか、保護者の方に何が届くのか、無料と有料の線はどこかを1ページにまとめました。冬休みの家庭学習の見守り方と、声のかけ方の例もあります。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE}/learn/hogosha` },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${SITE}/learn/hogosha` },
};

const yen = (n: number) => n.toLocaleString("ja-JP");
// 見本のカード（実在のお子さんの記録ではない。日付は固定）
const SAMPLE = reportHref({
  date: "2026-12-16",
  items: [
    { unit: "j-math-1-seifu", pre: 1, post: 3, total: 3, teach: { pick: true, judge: true } },
    { unit: "j-sci-1-kazan", pre: 2, post: 3, total: 3, teach: null },
  ],
});

const card = "rounded-[18px] border-[1.5px] border-[#15172B] bg-white p-4 sm:p-5";
const h2 = "m-0 flex items-center gap-2 text-[19px] font-black";
const num = "flex h-7 w-7 flex-none items-center justify-center rounded-full bg-[#1533B8] text-[13px] font-black text-white";

export default function HogoshaPage() {
  return (
    <LearnShell narrow crumbs={[{ href: "/learn", label: "まなぶ" }, { label: "保護者の方へ" }]}>
      <SeasonLand event="hogosha_view" />
      <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">保護者の方へ</p>
      <h1 className="m-0 mt-1 text-[26px] font-black leading-tight">お子さんの学び方と、届く記録</h1>
      <p className="m-0 mt-2 text-[15px] leading-relaxed text-[#3A3D55]">
        アオハルラーンは、小学校から高校までの授業と問題を、無料で、登録しなくても使える学習サイトです。お子さんが何をして、保護者の方に何が届くのか、冬休みはどう見守るとよいかをまとめました。
      </p>

      <section className={`${card} mt-6`}>
        <h2 className={h2}>
          <span className={num}>1</span>お子さんがすること
        </h2>
        <ol className="m-0 mt-3 grid list-decimal gap-1.5 pl-5 text-[14.5px] leading-relaxed">
          <li>目標を1つ決める（定期テスト・前の学年の苦手・検定など）</li>
          <li>1日1単元。読む前に、確認の問いを3問ためす</li>
          <li>図と授業で、わからなかった所を読む</li>
          <li>まちがえているキャラクター「ハル」に、正しく教える</li>
          <li>もう一度ためして、きょうの記録を家の人に送る</li>
        </ol>
        <p className="m-0 mt-3 text-[13.5px] leading-relaxed text-[#3A3D55]">1問もできなかったときは、その単元の前に必要な単元（前の学年もふくむ）を1つだけ案内します。</p>
      </section>

      <section className={`${card} mt-4`}>
        <h2 className={h2}>
          <span className={num}>2</span>届く記録
        </h2>
        <p className="m-0 mt-3 text-[14.5px] leading-relaxed">
          お子さんが単元を終えると、「家の人に見せるカード」を作れます。LINE などで送られてくるリンクを開くと、その日に学んだ単元、読む前とあとの正解の数、ハルに教えたかどうか、つぎにやること、つまずきやすい所が見られます。
        </p>
        <ul className="m-0 mt-2 grid list-disc gap-1 pl-5 text-[13.5px] leading-relaxed text-[#3A3D55]">
          <li>名前・学校・メールアドレスは入りません。</li>
          <li>記録はサーバーに保存せず、リンクの中にだけ入っています。</li>
        </ul>
        <Link href={SAMPLE} className="mt-3 inline-flex min-h-[44px] items-center rounded-full border-[1.5px] border-[#15172B] bg-[#FFE45C] px-4 text-[14px] font-black text-[#15172B] no-underline">
          見本のカードを開く →
        </Link>
      </section>

      <section className={`${card} mt-4`}>
        <h2 className={h2}>
          <span className={num}>3</span>無料と有料の線
        </h2>
        <p className="m-0 mt-3 text-[14px] font-black text-[#1533B8]">無料（登録なしで使えます）</p>
        <p className="m-0 mt-1 text-[14px] leading-relaxed">
          図解の授業・確認の問い・単元模試・前の学年へのさかのぼり・ハルに教える・家の人に見せるカード・定期テスト前や検定のための計画づくり。
        </p>
        <p className="m-0 mt-4 text-[14px] font-black text-[#1533B8]">有料（必要なときだけ）</p>
        <ul className="m-0 mt-1.5 grid list-none gap-2 p-0">
          {/* 見守りコース（アオハル プラスルームの公開のあとは、下のプラスルームの行に「見守りの設定」として書く） */}
          {jishuLive() && !mimamoriMoved() && (
            <li className="rounded-[12px] bg-[#F6F5EE] px-3.5 py-2.5 text-[14px] leading-relaxed">
              <b>{JISHU.paid}</b>（小学生〜高校生）決めた時刻に自習室に入ったかを記録し、未着のお知らせ・当日の報告・週の報告を、保護者の方にメールで届けます。毎週、図でみる1枚レポートも。月額{yen(MIMAMORI.priceJpy)}円（税込）・いつでも解約。人は同席しません{MIMAMORI.open ? "" : "。お申し込みの受付は、準備中です"}
              <Link href={JISHU.mimamori} className="ml-1 text-[#1533B8] underline underline-offset-2">くわしく</Link>
            </li>
          )}
          <li className="rounded-[12px] bg-[#F6F5EE] px-3.5 py-2.5 text-[14px] leading-relaxed">
            <b>{BIN.name}</b>（中学生）決まった時刻に、見守りつきで90分学ぶオンラインの自習便。いまは募集をしていません。次は{NEXT.season}の予定です
            <Link href="/station/gakushubin" className="ml-1 text-[#1533B8] underline underline-offset-2">くわしく</Link>
          </li>
          <li className="rounded-[12px] bg-[#F6F5EE] px-3.5 py-2.5 text-[14px] leading-relaxed">
            {TOC_LIVE.plusRoom ? (
              <>
                <b>{PLUS.full}</b>（小学生〜高校生）月{yen(PLUS.price.monthly)}円・家族 月{yen(PLUS.price.family)}円・1年パス {yen(PLUS.price.year)}円。学習の記録を残し、めあてを決めて続けるための部屋です。保護者の方には、週のまとめがメールで届き、決めた時刻に自習室へ入ったかを知らせる「見守りの設定」（未着のお知らせ・当日の報告。人は同席しません）も使えます。直前コース（共通テスト・大学入試・公立高校入試・私立高校入試）の2週目からの伴走も、ふくまれます
                <Link href={PLUS.parentPath} className="ml-1 text-[#1533B8] underline underline-offset-2">くわしく</Link>
              </>
            ) : (
              <>
                <b>直前コース</b>（共通テスト・大学入試・公立高校入試・私立高校入試）各 {yen(COURSE_PRICE_JPY)}円・1回払い・自動更新なし
                <Link href="/station/course" className="ml-1 text-[#1533B8] underline underline-offset-2">くわしく</Link>
              </>
            )}
          </li>
          <li className="rounded-[12px] bg-[#F6F5EE] px-3.5 py-2.5 text-[14px] leading-relaxed">
            <b>アオハルOS Pro</b>（高校生の推薦・総合型選抜）月980円。添削・模擬面接・志望理由書づくりが回数無制限、いつでも解約できます
            <Link href="/parents" className="ml-1 text-[#1533B8] underline underline-offset-2">くわしく</Link>
          </li>
        </ul>
        <p className="m-0 mt-3 text-[12.5px] leading-relaxed text-[#3A3D55]">お子さんの画面には、有料の案内は出しません。</p>
      </section>

      <section className={`${card} mt-4 !bg-[#FFFBE6]`}>
        <h2 className={h2}>
          <span className={num}>4</span>冬休みの見守り方
        </h2>
        <ol className="m-0 mt-3 grid list-decimal gap-3 pl-5 text-[14.5px] leading-relaxed">
          <li>
            <b>はじめの日だけ、いっしょに</b>
            <br />
            コースをえらんで、1コマめを始めるところまで横にいる。あとは本人が、1日1コマずつ進めます。
          </li>
          <li>
            <b>時間より「いつやるか」を決める</b>
            <br />
            「朝ごはんのあと」「おふろの前」のように、毎日することの前後に置くと、始める時刻を思い出しやすくなります。1コマは10〜15分くらいが目安です。
          </li>
          <li>
            <b>休んだ日を責めない</b>
            <br />
            時間割は、日づけがずれても続きから始められます。帰省や行事の日は休みでかまいません。
          </li>
        </ol>
        <p className="m-0 mt-4 text-[14px] font-black text-[#1533B8]">声のかけ方の例</p>
        <ul className="m-0 mt-1 grid list-disc gap-1 pl-5 text-[14px] leading-relaxed">
          <li>「何点だった？」のかわりに「きょうは、どの単元？」</li>
          <li>「早くやりなさい」のかわりに「何時からにする？」</li>
          <li>「わかった？」のかわりに「1つ、教えてくれる？」</li>
        </ul>
        <p className="m-0 mt-2 text-[12.5px] leading-relaxed text-[#3A3D55]">合う言い方は、ご家庭でちがいます。学校の宿題があるときは、そちらを先にしてください。</p>
        <Link href={TOKI_HOME} className="mt-3 flex min-h-[52px] items-center justify-between gap-2 rounded-[14px] border-[1.5px] border-[#15172B] bg-[#FFE45C] px-4 py-2 text-[15px] font-black text-[#15172B] no-underline">
          <span>アオハル冬期講習（0円・申込なし）を見る</span>
          <span aria-hidden="true">→</span>
        </Link>
      </section>

      <div className="mt-5">
        <SendRow path="/learn/hogosha" text="アオハルラーン：保護者の方へ（学び方と届く記録・冬休みの見守り方）" place="hogosha" />
      </div>
    </LearnShell>
  );
}
