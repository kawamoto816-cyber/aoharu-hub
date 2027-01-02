import Link from "next/link";
import { TRIAL } from "@/lib/donyu/content";
import { SEKI_HREF, SHIRYO_HREF } from "@/lib/juku/hrefs";
import { PLAN_NAME, SEAT_KEYS, SEATS, yen } from "@/lib/team-pass/pricing";

// /start の「塾・教室・学校の先生へ」（2027-01-02 じゅんさんの指示：「コースの席」が /start に出ていない）。
// /start は、生徒さんと保護者の方のページ。先生が来たときに、教室版の席（4種類）と「コースの席」の説明のページへ進めるように、
// 料金のしくみの下に、先生あての枠を1つ置く（A・B・C・D どの案でも同じ。app/start/page.tsx から StartPage にわたす）。
// 値段は、「先生へ」と書いたこの枠の中だけ（税込）。お支払いは教室・学校からで、生徒さん・保護者の方への請求はない、と書く。
// サーバーで作る部品（コースの中身や導入の文を、/start の端末側の荷物に入れない）。点検は scripts/check-juku-shiryo.ts。

const link = "inline-flex min-h-[44px] items-center text-[13.5px] font-black text-[#1533B8] underline underline-offset-2";

export function StartTeacher() {
  return (
    <section id="sensei" aria-labelledby="sensei-h" className="mt-10 scroll-mt-4 rounded-[20px] border-[1.5px] border-[#15172B] bg-[#F7F6F1] p-4 sm:p-5">
      <p className="m-0 w-fit rounded-full bg-[#15172B] px-2.5 py-0.5 text-[11.5px] font-black text-white">塾・教室・学校の先生へ</p>
      <h2 id="sensei-h" className="m-0 mt-1.5 text-[19px] font-black leading-snug">
        教室で使うときは、「{PLAN_NAME}」
      </h2>
      <p className="m-0 mt-1 text-[13.5px] leading-relaxed text-[#3A3D55]">
        生徒さんの進み具合を、先生用のページで見るためのしくみです。授業・問題・模試は、教室の生徒さんも、ほかの人と同じものを使います。
      </p>
      <p className="m-0 mt-2 text-[12.5px] font-bold leading-relaxed">
        先生へ：料金は、生徒1人あたりの月額（税込）です。先生1人は無料。お支払いは教室・学校からで、生徒さん・保護者の方への請求はありません。
      </p>
      <ul className="m-0 mt-2 grid list-none gap-1.5 p-0">
        {SEAT_KEYS.map((k) => (
          <li key={k} className={`rounded-[12px] border-[1.5px] border-[#15172B] px-3 py-2 ${k === "course" ? "bg-[#EEF1FD]" : "bg-white"}`}>
            <p className="m-0 flex items-baseline justify-between gap-2">
              <b className="text-[14px] font-black">{SEATS[k].name}</b>
              <span className="whitespace-nowrap text-[15px] font-black tabular-nums text-[#1533B8]">月{yen(SEATS[k].price)}</span>
            </p>
            <p className="m-0 mt-0.5 text-[12px] leading-relaxed text-[#3A3D55]">{SEATS[k].who}</p>
            {k === "course" && (
              <>
                <p className="m-0 mt-1 text-[12.5px] leading-relaxed">
                  3つの対策コースを、コースの名簿・回ごとの先生カード・入試の日からの逆算・先生のチェックつきで使える席です。
                </p>
                <Link href={SEKI_HREF} className={link}>
                  {SEATS.course.name}で、できること →
                </Link>
              </>
            )}
          </li>
        ))}
      </ul>
      <p className="m-0 mt-1 flex flex-wrap gap-x-5">
        <Link href="/donyu#moushikomi" className={link}>
          {TRIAL.days}日間の無料お試し・ご相談 →
        </Link>
        <Link href="/juku#ryokin" className={link}>
          料金と、席のちがい →
        </Link>
        <Link href={SHIRYO_HREF} className={link}>
          資料・しおりの一覧 →
        </Link>
      </p>
    </section>
  );
}
