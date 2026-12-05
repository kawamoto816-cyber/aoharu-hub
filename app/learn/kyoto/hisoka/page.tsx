import type { Metadata } from "next";
import Link from "next/link";
import { LearnShell } from "@/components/learn/LearnShell";
import { KYOTO_HOME, kyotoSpotHref } from "@/lib/kyoto";
import {
  HISOKA_LEVEL,
  HISOKA_OFFICIAL,
  HISOKA_PLACES,
  HISOKA_SOURCES,
  type HisokaLevel,
} from "@/lib/kyoto/hisoka";
import { kyotoShiniseHref } from "@/lib/kyoto/shinise";

// /learn/kyoto/hisoka: 番外編「京都人の密かな愉しみ」聖地巡礼版。試作のあいだは検索にのせない（noindex）。

export const metadata: Metadata = {
  title:
    "番外編「京都人の密かな愉しみ」聖地巡礼版｜京都観光の技法｜アオハルラーン",
  description:
    "NHKのドラマ「京都人の密かな愉しみ」のロケ地として、ファンのまとめにあがっている約60か所を、根拠の強さとあわせて一覧にしました。",
  robots: { index: false, follow: false },
};

const ORDER: HisokaLevel[] = ["official", "multi", "single"];
const TONE: Record<HisokaLevel, string> = {
  official: "bg-[#1533B8] text-white",
  multi: "bg-[#FFE45C] text-[#15172B]",
  single: "bg-[#ECEAE2] text-[#3A3D55]",
};

function H2({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="m-0 mb-3 mt-9 border-b border-[#E4E2D8] pb-1.5 text-[19px] font-black">
      {children}
    </h2>
  );
}

export default function Page() {
  return (
    <LearnShell
      narrow
      crumbs={[
        { href: "/learn", label: "まなぶ" },
        { href: KYOTO_HOME, label: "京都観光の技法" },
        { label: "番外編 京都人の密かな愉しみ" },
      ]}
    >
      <article className="text-[15px] leading-[1.85] text-[#15172B]">
        <p className="m-0 text-xs font-black tracking-wider text-[#5A5D73]">
          京都観光の技法 ／ 番外編
        </p>
        <h1 className="m-0 mt-1 text-[28px] font-black leading-snug sm:text-[32px]">
          「京都人の密かな愉しみ」聖地巡礼版
        </h1>
        <p className="m-0 mt-4 max-w-[36em] border-l-4 border-[#B8892E] py-0.5 pl-3.5 text-[17px] font-bold leading-relaxed">
          NHKのドラマ「京都人の密かな愉しみ」に出てくるといわれる場所を、
          {HISOKA_PLACES.length}
          か所あつめました。ドラマを見たあとに歩くと、京都の「ふだん」が見えてきます。
        </p>

        <div className="mt-5 rounded-[12px] border border-[#E4E2D8] bg-white px-4 py-3 text-[14px]">
          <p className="m-0 font-black">この一覧の読み方</p>
          <p className="m-0 mt-1">
            番組や NHK
            は、ロケ地の一覧を出していません。ここにあるのは、おもにファンの方が映像と見くらべたり、現地を歩いたりしてまとめたものです。そこで、場所ごとに根拠の強さを示しました。
          </p>
          <ul className="m-0 mt-2 grid list-none gap-1 p-0">
            {ORDER.map((l) => (
              <li key={l} className="flex items-start gap-2">
                <span
                  className={`shrink-0 rounded px-1.5 text-[11.5px] font-black ${TONE[l]}`}
                >
                  {HISOKA_LEVEL[l].label}
                </span>
                <span>{HISOKA_LEVEL[l].note}</span>
              </li>
            ))}
          </ul>
          <p className="m-0 mt-2 text-[13px] text-[#5A5D73]">
            番組の映像・画像・せりふはのせていません。お店や寺社の値段・時間は変わるので、行く前に各公式サイトで確かめてください。お店や住まいの前では、静かに。
          </p>
        </div>

        {ORDER.map((l) => {
          const ps = HISOKA_PLACES.filter((p) => p.level === l);
          if (ps.length === 0) return null;
          return (
            <section key={l}>
              <H2>
                {HISOKA_LEVEL[l].label}（{ps.length}か所）
              </H2>
              <ul className="m-0 grid list-none gap-2 p-0">
                {ps.map((p) => (
                  <li
                    key={p.name}
                    className="rounded-[12px] border border-[#E4E2D8] bg-white px-4 py-2.5"
                  >
                    <div className="flex flex-wrap items-baseline gap-x-2">
                      <b className="text-[16px]">{p.name}</b>
                      <span className="text-[12px] font-bold text-[#8A6A1E]">
                        {p.works}
                      </span>
                    </div>
                    {p.scene && (
                      <p className="m-0 text-[13.5px] text-[#3A3D55]">
                        {p.scene}
                      </p>
                    )}
                    <p className="m-0 mt-0.5 text-[12px] text-[#5A5D73]">
                      まとめ：
                      {p.sources.map((n) => (
                        <a
                          key={n}
                          href={HISOKA_SOURCES[n].url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mr-1 text-[#1533B8] underline"
                        >
                          [{n}]
                        </a>
                      ))}
                      {p.level === "official" && "＋場所の公式サイト"}
                    </p>
                    {(p.spot || p.shinise) && (
                      <p className="m-0 mt-1 text-[13px] font-black">
                        {p.spot && (
                          <Link
                            href={kyotoSpotHref(p.spot)}
                            className="mr-3 text-[#1533B8] underline"
                          >
                            名所のページ（ここへ行く・スタンプ）→
                          </Link>
                        )}
                        {p.shinise && (
                          <Link
                            href={kyotoShiniseHref(p.shinise)}
                            className="text-[#1533B8] underline"
                          >
                            老舗のページ →
                          </Link>
                        )}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          );
        })}

        <H2>公式・自治体で確かめたこと</H2>
        <ul className="m-0 grid list-none gap-2 p-0 text-[14px]">
          {HISOKA_OFFICIAL.map((o) => (
            <li key={o.url}>
              <a
                href={o.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-[#1533B8] underline"
              >
                {o.label}
              </a>
              <span className="block text-[13.5px]">{o.note}</span>
            </li>
          ))}
        </ul>

        <H2>まとめの出典</H2>
        <ol className="m-0 grid list-none gap-1 p-0 text-[13.5px]">
          {Object.entries(HISOKA_SOURCES).map(([n, s]) => (
            <li key={n}>
              [{n}]{" "}
              <a
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#1533B8] underline"
              >
                {s.label}
              </a>
            </li>
          ))}
        </ol>
        <p className="m-0 mt-4 text-[12.5px] text-[#5A5D73]">
          まとめの内容は、それぞれのサイトの公開時点のものです。2026年12月5日に確認しました。このページは
          NHK やドラマの制作とは関係ありません。
        </p>
      </article>
    </LearnShell>
  );
}
