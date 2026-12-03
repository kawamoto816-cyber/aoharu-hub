import type { Metadata } from "next";
import Link from "next/link";
import { LearnShell } from "@/components/learn/LearnShell";
import { ART_HOME } from "@/lib/art";
import {
  ART_HISTORY,
  ART_HISTORY_HOME,
  HISTORY_AREA_LABEL,
  type HistoryArea,
  artHistoryHref,
} from "@/lib/art/history";

// /learn/art/history: 第3部「流れで見る（通史）」の一覧。

const SITE = "https://app.bluespring.co.jp";
const TITLE = "流れで見る美術の歴史｜アート鑑賞の技法｜アオハルラーン";
const DESC =
  "日本・西洋・アジアと世界の美術を、時代の流れで見ます。各時代の見どころを、このサイトの作品ページを例に解説。登録なし・無料。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: `${SITE}${ART_HISTORY_HOME}` },
};

const AREAS: HistoryArea[] = ["japan", "west", "world"];

export default function Page() {
  return (
    <LearnShell
      narrow
      crumbs={[
        { href: "/learn", label: "まなぶ" },
        { href: ART_HOME, label: "アート鑑賞の技法" },
        { label: "流れで見る" },
      ]}
    >
      <p className="m-0 text-xs font-black tracking-wider text-[#B8892E]">
        アート鑑賞の技法 ／ 第3部
      </p>
      <h1 className="m-0 mt-1 text-[26px] font-black leading-snug">
        流れで見る
      </h1>
      <p className="m-0 mt-2 max-w-[40em] text-[15px] leading-[1.85]">
        1点ずつ見てきた作品を、時代の流れの中に置き直します。各時代の見どころは、このサイトの作品ページを例にしています（全
        {ART_HISTORY.length}の時代）。
      </p>
      {AREAS.map((a) => {
        const eras = ART_HISTORY.filter((e) => e.area === a);
        if (!eras.length) return null;
        return (
          <section key={a} className="mt-8">
            <h2 className="m-0 mb-3 text-[19px] font-black">
              {HISTORY_AREA_LABEL[a]}
            </h2>
            <ol className="m-0 grid list-none gap-2 p-0">
              {eras.map((e) => (
                <li key={e.id}>
                  <Link
                    href={artHistoryHref(e.id)}
                    className="block rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-3.5 py-2.5 shadow-[2px_2px_0_#15172B]"
                  >
                    <span className="text-[11.5px] font-black text-[#B8892E]">
                      {e.span}
                    </span>
                    <b className="block text-[15.5px]">{e.title}</b>
                    <span className="block text-[13px] leading-relaxed text-[#5A5D73]">
                      {e.lead}
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </section>
        );
      })}
    </LearnShell>
  );
}
