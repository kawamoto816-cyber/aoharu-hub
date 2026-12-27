import { AfterWinter, BeforeSangakki, SangakkiSwap } from "@/components/course/UntilWinter";
import type { Metadata } from "next";
import Link from "next/link";
import { LearnShell } from "@/components/learn/LearnShell";
import { SENSEI_DOCS, senseiHref } from "@/lib/learn/sensei";
import { CopyBox } from "@/components/season/CopyBox";
import { LECTURES } from "@/lib/lecture";
import { LINK_GUIDE } from "@/lib/season/flags";

// /learn/sensei: 先生・学校向けの無料のひな形 3 種の入口。
const URL = "https://app.bluespring.co.jp/learn/sensei";
const TITLE =
  "先生向けの無料のひな形｜授業ガイド・保護者へのお知らせ・学校に出す記録｜アオハルラーン｜アオハルOS";
const DESC =
  "アオハルラーンを授業や家庭学習で使う先生へ。授業で使う1枚ガイド、保護者向けお知らせのひな形、学校に出す記録のひな形を、無料で印刷・PDF保存できます。登録は要りません。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESC, url: URL },
};

export default function Page() {
  return (
    <LearnShell
      crumbs={[
        { href: "/", label: "アオハルOS" },
        { href: "/learn", label: "まなぶ" },
        { label: "先生向けのひな形" },
      ]}
    >
      <h1 className="m-0 text-[28px] font-black leading-[1.35]">
        先生向けの、無料のひな形
      </h1>
      <p className="m-0 mt-3 max-w-[640px] text-[14px] leading-[1.9]">
        アオハルラーンを授業や家庭学習で使うときの資料です。開いて【
        】の欄を画面で書きこみ、そのまま印刷するか、PDFで保存して配ってください。登録は要りません。
      </p>
      <ul className="m-0 mt-6 grid list-none gap-3 p-0 sm:grid-cols-3">
        {SENSEI_DOCS.map((d) => (
          <li key={d.slug}>
            <Link
              href={senseiHref(d.slug)}
              className="flex h-full flex-col rounded-[16px] border-[1.5px] border-[#15172B] bg-white p-4 text-[#15172B] no-underline shadow-[3px_3px_0_#1533B8] transition-transform hover:-translate-y-0.5"
            >
              <span className="text-[12px] font-black text-[#1533B8]">
                {d.who}
              </span>
              <span className="mt-1 text-[17px] font-black leading-snug">
                {d.title}
              </span>
              <span className="mt-2 text-[13px] leading-[1.75] text-[#3A3D55]">
                {d.lead}
              </span>
              <span className="mt-auto pt-3 text-[13px] font-black">
                開く →
              </span>
            </Link>
          </li>
        ))}
      </ul>
      {/* 授業・宿題・学級で使える道具（2026-12-20 第5便 M5）。どれも無料・登録なしのページへの案内だけ。使い方の決まりは、下の「使い方」のまま */}
      <section aria-labelledby="dogu-h" className="mt-10 max-w-[640px]">
        <h2 id="dogu-h" className="m-0 text-[18px] font-black">
          授業・宿題・学級で使える道具
        </h2>
        <p className="m-0 mt-2 text-[14px] leading-[1.9]">どれも無料で、登録はいりません。印刷して配れます。</p>
        <ul className="m-0 mt-3 grid list-none gap-2 p-0">
          {[
            { when: "sangakki", href: "/learn/gakunenmatsu", name: "学年末テスト対策（小1〜中2）", desc: "学年をえらぶと、時間割と、範囲の単元の対策プリント（表紙と答えつき）を印刷" },
            { when: "winter", href: "/learn/toki-koshu/sho5/shukudai", name: "冬休みの宿題セット", desc: "単元をえらぶと、宿題の表・プリント・答えを1回で印刷（小1〜高校）" },
            { when: "winter", href: "/learn/oshogatsu", name: "お正月の学習あそび", desc: "ことわざかるた35枚と、学年別の一問一答すごろく（印刷用）" },
            { href: "/learn/test-maker", name: "範囲テストメーカー", desc: "テスト範囲の単元をえらんで、確認テストと答えを印刷。えらんだ範囲のまま、リンクで渡せます（小学校〜高校）" },
            { href: "/learn/gakunen", name: "学年ごとの総復習", desc: "学年の全教科のまとめ・まとめテスト・プリントを1か所に（小1〜中3）" },
            { href: "/learn/worksheet", name: "単元ごとのプリント", desc: "穴うめ・確認の問い・まちがい直し。答えつき" },
            { href: "/learn/yogo", name: "用語集と暗記カード", desc: "授業に出てくる重要語の意味。カードは、画面でめくるか、印刷して折って使えます" },
            { href: "/learn/hyakunin-isshu/test", name: "百人一首テスト メーカー", desc: "番号の範囲をえらんで、下の句・上の句・作者を書くテストを印刷" },
            { href: "/learn/himekuri", name: "日めくりカウントダウンメーカー", desc: "卒業・入試・テストの日まで「あと何日」を、1日1問つきで掲示" },
            { href: "/learn/fuyu", name: "冬休みの学習計画メーカー", desc: "学年と教科をえらんで、14日の復習の計画表を印刷" },
          ].map((x) => {
            const li = (
            <li key={x.href}>
              <Link href={x.href} className="flex min-h-[56px] items-center justify-between gap-2 rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-3.5 py-2.5 text-[#15172B] no-underline">
                <span>
                  <b className="block text-[15px]">{x.href === "/learn/fuyu" ? <SangakkiSwap before={x.name} after="14日の学習計画メーカー" /> : x.name}</b>
                  <span className="text-[12.5px] leading-relaxed text-[#3A3D55]">{x.desc}</span>
                </span>
                <span aria-hidden="true" className="font-black text-[#1533B8]">→</span>
              </Link>
            </li>
            );
            const when = "when" in x ? x.when : "";
            return when === "sangakki" ? <AfterWinter key={x.href}>{li}</AfterWinter> : when === "winter" ? <BeforeSangakki key={x.href}>{li}</BeforeSangakki> : li;
          })}
        </ul>
      </section>
      {/* 図解・まとめ・プリントの使い方（2026-12-19 じゅんさんOK の文案） */}
      <section id="riyo" aria-labelledby="riyo-h" className="mt-10 max-w-[640px] scroll-mt-4 rounded-[16px] border-[1.5px] border-[#15172B] bg-white p-5">
        <h2 id="riyo-h" className="m-0 text-[18px] font-black">
          アオハルラーンの図解・まとめ・プリントの使い方
        </h2>
        <p className="m-0 mt-2 text-[14px] leading-[1.9]">学校・塾・家庭での授業や学習のためなら、申し込みなし・無料で、次のことができます。</p>
        <ul className="m-0 mt-2 grid list-disc gap-1 pl-5 text-[14px] leading-[1.8]">
          <li>印刷して、児童・生徒に配る</li>
          <li>教室の画面やプロジェクターに映す</li>
          <li>学級通信・授業のスライド・家庭学習のおたよりに、図やまとめをのせる</li>
          <li>単元のページやプリントのリンク・QRコードを配る（Google Classroom など）</li>
        </ul>
        <p className="m-0 mt-3 text-[14px] leading-[1.9]">
          のせるときは、近くに<b>「出典：アオハルラーン（app.bluespring.co.jp/learn）」</b>と書いてください。
        </p>
        <p className="m-0 mt-3 text-[14px] font-black">次のことは、できません。</p>
        <ul className="m-0 mt-1 grid list-disc gap-1 pl-5 text-[14px] leading-[1.8]">
          <li>売ること、有料の教材・サービスに入れること</li>
          <li>出典を消したり、自分で作ったものとして出したりすること</li>
          <li>ページをまとめてコピーして、別のサイトやアプリにのせること</li>
        </ul>
        <p className="m-0 mt-3 text-[13px] leading-[1.8] text-[#3A3D55]">
          写真や図版のうち、別の出典が書いてあるものは、その出典の条件にしたがってください。迷ったとき・上にない使い方をしたいときは、pr@bluespring.co.jp までご相談ください。
        </p>
        {LINK_GUIDE && (
          <div className="mt-4 border-t border-[#E4E2D8] pt-4">
            <h3 className="m-0 text-[15px] font-black">サイトやブログからリンクするとき</h3>
            <p className="m-0 mt-1.5 text-[14px] leading-[1.9]">
              塾や学校のサイト、ブログ、おたよりからのリンクは自由です。連絡はいりません。下の文をコピーして、そのまま貼りつけられます。
            </p>
            <div className="mt-2 grid gap-2">
              <CopyBox place="sensei" label="プリントの一覧へのリンク" text={`<a href="https://app.bluespring.co.jp/learn/worksheet">無料プリント（小・中・高 ${LECTURES.length}単元・答えつき）｜アオハルラーン</a>`} />
              <CopyBox place="sensei" label="まとめ・一問一答へのリンク" text={`<a href="https://app.bluespring.co.jp/learn/matome">学年・科目ごとのまとめと一問一答テスト｜アオハルラーン</a>`} />
              <CopyBox place="sensei" label="高校入試の総まとめへのリンク" text={`<a href="https://app.bluespring.co.jp/learn/nyushi-matome">高校入試の総まとめ（中学3年間・5教科）｜アオハルラーン</a>`} />
            </div>
          </div>
        )}
      </section>
      <p className="m-0 mt-8 text-[13px] leading-[1.8] text-[#3A3D55]">
        先生用のページで生徒さんの進み具合を見る・課題を出すしくみ（教室版）は、
        <Link href="/donyu" className="font-bold text-[#1533B8] underline underline-offset-2">
          塾・教室・学校向け 導入のご案内
        </Link>
        にまとめています。
      </p>
      <p className="m-0 mt-2 text-[13px] leading-[1.8] text-[#3A3D55]">
        学校や教室でまとめて使いたい、取材したいなどのご相談は
        <Link
          href="/learn/contact?p=school&from=/learn/sensei"
          className="font-bold text-[#1533B8] underline underline-offset-2"
        >
          お問い合わせ
        </Link>
        へ。
      </p>
    </LearnShell>
  );
}
