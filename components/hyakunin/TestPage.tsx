import Link from "next/link";
import { HyakuninTestMaker } from "@/components/hyakunin/TestMaker";
import { SeasonLand } from "@/components/season/SeasonLand";
import { HT_HOME, HT_RANGES, htRangeHref } from "@/lib/hyakunin/test";

// 百人一首の暗記テストのページの中身（2026-12-20 第5便 M1）。入口（/learn/hyakunin-isshu/test）と、範囲ごとのページで同じものを使う。
// 歌・作者・読み方は lib/hyakunin/data.ts のまま。ここで新しい事実は足さない。

export function HyakuninTestPage({ from, to, path, h1, lead, id }: { from: number; to: number; path: string; h1: string; lead: string; id: string }) {
  const tens = HT_RANGES.filter((r) => r.to - r.from === 9);
  const twenties = HT_RANGES.filter((r) => r.to - r.from === 19);
  const pill = "inline-flex min-h-[44px] items-center rounded-full border-[1.5px] border-[#15172B] bg-white px-3.5 text-[13.5px] font-black text-[#15172B] no-underline";
  const row = "flex min-h-[48px] items-center justify-between gap-2 rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-3.5 py-2 text-[14px] font-black leading-snug text-[#15172B] no-underline";
  return (
    <>
      <SeasonLand event="hyakunin_test_view" id={id} />
      <div className="print:hidden">
        <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">国語　小倉百人一首</p>
        <h1 className="m-0 mt-1 text-balance text-[26px] font-black leading-tight">{h1}</h1>
        <p className="m-0 mt-2 text-[15px] leading-relaxed text-[#3A3D55]">{lead}</p>
      </div>

      <div className="mt-5 print:mt-0">
        <HyakuninTestMaker from={from} to={to} path={path} />
      </div>

      <div className="print:hidden">
        <section className="mt-8">
          <h2 className="m-0 text-[17px] font-black">範囲ごとのテスト</h2>
          <p className="m-0 mt-2 text-[13px] font-black text-[#3A3D55]">10首ずつ</p>
          <ul className="m-0 mt-1.5 flex list-none flex-wrap gap-2 p-0">
            {tens.map((r) => (
              <li key={r.key}>
                <Link href={htRangeHref(r.key)} className={pill}>
                  {r.from}〜{r.to}番
                </Link>
              </li>
            ))}
          </ul>
          <p className="m-0 mt-3 text-[13px] font-black text-[#3A3D55]">20首ずつ</p>
          <ul className="m-0 mt-1.5 flex list-none flex-wrap gap-2 p-0">
            {twenties.map((r) => (
              <li key={r.key}>
                <Link href={htRangeHref(r.key)} className={pill}>
                  {r.from}〜{r.to}番
                </Link>
              </li>
            ))}
            <li>
              <Link href={HT_HOME} className={pill}>
                範囲を自分でえらぶ
              </Link>
            </li>
          </ul>
        </section>

        <section className="mt-6">
          <h2 className="m-0 text-[17px] font-black">このテストについて</h2>
          <ul className="m-0 mt-2 grid list-disc gap-1 pl-5 text-[14px] leading-relaxed text-[#3A3D55]">
            <li>番号は、小倉百人一首の歌の番号です（1番 天智天皇 〜 100番 順徳院）。</li>
            <li>歌の本文は、いまのかるたで広く使われている形です（一覧のページと同じ）。学校で配られたプリントと字や形がちがうときは、学校のプリントに合わせてください。</li>
            <li>ひらがなは、むかしのかなづかい（歴史的仮名遣い）です。答えのページには、漢字とかなの形と、ひらがなの両方が出ます。</li>
            <li>えらんだ範囲と形は、ページのリンクの中にだけ入ります。名前や学校名は聞きません。</li>
          </ul>
        </section>

        <nav aria-label="ほかのページ" className="mt-8 grid gap-2">
          {[
            { href: "/learn/hyakunin-isshu", label: "百人一首 一覧（100首の上の句・下の句・作者・読み方）" },
            { href: "/learn/hyakunin-isshu/kimariji", label: "決まり字 一覧（1字決まり〜6字決まり・音別）" },
            { href: "/learn/hyakunin-isshu#quiz", label: "下の句えらび（画面で10問）" },
            { href: "/learn/test-maker", label: "範囲テストメーカー（5教科の単元をえらんで確認テストを印刷）" },
            { href: "/learn/sensei#riyo", label: "授業や学級通信での使い方（無料・出典を書けば自由に使えます）" },
          ].map((x) => (
            <Link key={x.href} href={x.href} className={row}>
              <span>{x.label}</span>
              <span aria-hidden="true">→</span>
            </Link>
          ))}
        </nav>
      </div>
    </>
  );
}
