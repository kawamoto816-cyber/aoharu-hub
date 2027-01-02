import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JukuNav } from "@/components/juku/JukuNav";
import { TRIAL } from "@/lib/donyu/content";
import { SHIRYO_HREF } from "@/lib/juku/hrefs";
import { KOU_ON } from "@/lib/juku/kou";
import { SEKI_COURSES, SEKI_DOES, SEKI_FAQ, SEKI_MATRIX, SEKI_NO, SEKI_STEPS } from "@/lib/juku/seki";
import { PLAN_NAME, SEAT_KEYS, SEATS, yen } from "@/lib/team-pass/pricing";

// /juku/course/seki：「コースの席」で、できること（先生へ。2027-01-02 じゅんさんの指示：
//   「コースの席は、どこから入れて、何ができるかが分かりにくい。/start にも出ていない」）。
// コースの席の中身・使えるコース・ほかの席とのちがい・はじめ方を、1ページにまとめる。画面の見本つき。
// 入口：/start の「塾・教室・学校の先生へ」・表紙の「塾・学校の先生へ」・/juku・/donyu・/learn/sensei・/juku/course・3つのしおり・
//   お見積もり・ダッシュボード・コースの名簿・資料の一覧（/juku/shiryo）。
// 値段は、先生へあてたこのページに書く（生徒のページには出さない）。合格・成績は約束しない。対面での指導は行っていない。
// 中身は lib/juku/seki.ts（席ごとのちがいの表は、席の決まり lib/team-pass/seats.ts から作る）。点検は scripts/check-juku-shiryo.ts。
// 画面の見本（public/juku/seki-*.webp）は、作りものの教室・名前・記録で撮ったもの。撮り方は docs/juku-dashboard.md。

export const metadata: Metadata = {
  title: `${SEATS.course.name}で、できること｜塾・教室・学校の先生へ｜アオハルOS`,
  description: `アオハルOS「${PLAN_NAME}」の${SEATS.course.name}は、総合型選抜・推薦対策／公立高校対策／共通テスト対策の3つのコースを、コースの名簿・回ごとの先生カード・入試の日からの逆算・先生のチェックつきで使える席です。できることと、ほかの席とのちがい、はじめ方をまとめています。`,
  alternates: { canonical: "/juku/course/seki" },
};

const h2 = "m-0 text-[21px] font-black leading-snug";
const sec = "mx-auto max-w-3xl px-4 pb-11";
const card = "rounded-2xl border-[1.5px] border-[#15172B] bg-white p-4";
const btn = "inline-flex min-h-[48px] items-center rounded-[12px] bg-[#15172B] px-4 text-[14px] font-black text-white no-underline";
const btn2 = "inline-flex min-h-[48px] items-center rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-4 text-[14px] font-black text-[#15172B] no-underline";
const link = "font-black text-[#1533B8] underline underline-offset-2";

/** ちがいの表の、席の順。このページの主役（コースの席）を、いちばん左に（スマホで、横に動かす前から見えるように） */
const COLS = [...SEAT_KEYS].reverse();

function Shot({ src, w, h, alt, title, text }: { src: string; w: number; h: number; alt: string; title: string; text: string }) {
  return (
    <figure className="m-0 w-[78%] flex-none snap-center sm:w-auto">
      <div className="overflow-hidden rounded-[18px] border-[1.5px] border-[#15172B] bg-white shadow-[4px_4px_0_#15172B]">
        <Image src={src} alt={alt} width={w} height={h} sizes="(max-width: 640px) 78vw, 340px" className="block h-auto w-full" />
      </div>
      <figcaption className="mt-2 text-[12.5px] leading-relaxed text-[#3A3D55]">
        <b className="block text-[14px] font-black text-[#15172B]">{title}</b>
        {text}
      </figcaption>
    </figure>
  );
}

export default function JukuCourseSekiPage() {
  const s = SEATS.course;
  return (
    <main className="flex-1 bg-[#FBF8EE] text-[#15172B]">
      <section className="mx-auto max-w-3xl px-4 pb-9 pt-8">
        <JukuNav here="course" />
        <p className="m-0 mt-5 text-xs font-black tracking-wider text-[#1533B8]">
          <Link href="/juku" className="inline-flex min-h-[44px] items-center text-[#1533B8]">
            アオハルOS ／ 塾・教室・学校の先生へ
          </Link>
        </p>
        <h1 className="mt-1 text-[28px] font-black leading-tight sm:text-[36px]">
          {s.name}で、できること
          <span className="mt-1 block text-[16px] font-bold leading-snug text-[#3A3D55]">受験の指導を、名簿と先生カードのとおりに進めるための席です</span>
        </h1>
        <p className="mt-3 text-[15px] leading-relaxed text-[#3A3D55]">
          {PLAN_NAME}の席は{SEAT_KEYS.length}種類あります。{s.name}は、そのうち、3つの対策コースを「先生のしくみ」ごと使える席です。コースの名簿で進み具合を見て、回ごとの先生カードのとおりに確かめます。
        </p>
        <div className="mt-4 rounded-2xl border-[1.5px] border-[#15172B] bg-white p-4 shadow-[3px_3px_0_#1533B8]">
          <p className="m-0 text-[13px] font-black text-[#1533B8]">先生へ：料金</p>
          <p className="m-0 mt-0.5 text-[22px] font-black leading-snug">
            生徒1人　月{yen(s.price)}
            <span className="ml-1 text-[13px] font-bold">（税込）</span>
          </p>
          <p className="m-0 mt-1 text-[13px] leading-relaxed text-[#3A3D55]">
            先生1人は無料・生徒1人から・いつでも解約できます。{SEATS.both.name}（月{yen(SEATS.both.price)}）の中身に、コースの先生のしくみを足した席です。お支払いは教室・学校からで、生徒さん・保護者の方への請求はありません。
          </p>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <Link href="/donyu#moushikomi" className={btn}>
            {TRIAL.days}日間の無料お試し・ご相談 →
          </Link>
          <Link href="/juku/mitsumori" className={btn2}>
            お見積もりを出す
          </Link>
        </div>
      </section>

      <section className={sec} aria-labelledby="dekiru-h">
        <h2 id="dekiru-h" className={h2}>
          先生ができること（{SEKI_DOES.length}つ）
        </h2>
        <ol className="m-0 mt-3 grid list-none gap-2 p-0 sm:grid-cols-2">
          {SEKI_DOES.map((x, i) => (
            <li key={x.t} className={card}>
              <p className="m-0 text-[11.5px] font-black text-[#1533B8]">{i + 1}</p>
              <p className="m-0 text-[15px] font-black leading-snug">{x.t}</p>
              <p className="m-0 mt-1 text-[13px] leading-relaxed text-[#3A3D55]">{x.d}</p>
            </li>
          ))}
        </ol>

        <h3 className="m-0 mt-6 text-[16px] font-black leading-snug">画面の見本</h3>
        <div className="-mx-4 mt-2 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0">
          <Shot
            src="/juku/seki-meibo.webp"
            w={780}
            h={1360}
            alt="コースの名簿の見本。チェックまち・目安よりおくれ・7日以上止まっている人の数と、生徒ごとの入試の日、つぎの回、模試のいちばん新しい点が出ている。"
            title="コースの名簿"
            text="きょう見る生徒と、生徒ごとの「つぎの回」が、ひと目で分かります。"
          />
          <Shot
            src="/juku/seki-card.webp"
            w={716}
            h={1248}
            alt="先生カードの見本。第5回「英語① 語いと文法」の、この回で残るもの、届いている単元模試の記録、チェック表の3つ（できた・もう少し・まだ）が出ている。"
            title="回ごとの先生カード"
            text="チェック表の3つに印をつけ、問いをそのまま読み、次に直す1点をえらびます。"
          />
          <Shot
            src="/juku/seki-record.webp"
            w={716}
            h={1248}
            alt="生徒ごとのページの見本。5教科の模試の合計、単元模試で6割にとどかない単元の一覧、その3つを課題に出すボタンが出ている。"
            title="模試の点と、単元模試の記録"
            text="6割にとどかない単元を、ボタン1つで、その生徒さんの課題に出せます。"
          />
          <Shot
            src="/juku/seki-sheet.webp"
            w={716}
            h={1248}
            alt="コースの進み表の見本。公立高校対策コースの、17回のうち終わった回の数と、回の並び、回ごとのできあがるもの、先生と確かめた日が出ている。"
            title="保護者の方にわたす1枚（進み表）"
            text="名前と「先生から」を紙の上で直して、A4 1枚で印刷できます。"
          />
        </div>
        <p className="m-0 mt-2 text-[12px] leading-relaxed text-[#5A5D75]">
          画面は見本です（公立高校対策コース）。教室の名前・生徒さんの名前・記録は、説明のための作りものです。名簿に出るのは、生徒さんか先生が決めた名前、回の番号と日付、先生の印、届いた模試の点と単元模試の得点率です。書いた文章の中身やメールアドレスは出ません
          {KOU_ON ? "（生徒さんが自分で「先生に見せる」を押した下書きは、コースの名簿で読めます）" : ""}。
        </p>
      </section>

      <section className={sec} aria-labelledby="course-h">
        <h2 id="course-h" className={h2}>
          使えるコース（{SEKI_COURSES.length}つ）
        </h2>
        <ul className="m-0 mt-3 grid list-none gap-2 p-0">
          {SEKI_COURSES.map((c) => (
            <li key={c.key} className={card}>
              <p className="m-0 text-[12px] font-black text-[#1533B8]">{c.who}</p>
              <p className="m-0 text-[16.5px] font-black leading-snug">{c.name}</p>
              <p className="m-0 mt-1 text-[13px] leading-relaxed text-[#3A3D55]">{c.text}</p>
              <p className="m-0 mt-1 flex flex-wrap gap-x-5">
                <Link href={c.href} className={`inline-flex min-h-[44px] items-center text-[13.5px] ${link}`}>
                  しおり（回ごとの進め方・先生カードの見本）
                </Link>
                <Link href={c.home} className={`inline-flex min-h-[44px] items-center text-[13.5px] ${link}`}>
                  生徒のページを見る
                </Link>
              </p>
            </li>
          ))}
        </ul>
        <p className="m-0 mt-2 text-[12.5px] leading-relaxed text-[#5A5D75]">
          どのコースも、いまある教材（授業・模試・過去問・AI）を、回ごとにならべたものです。回数と順番は目安で、生徒さんに合わせて変えられます。しおりと生徒のページは、どなたでも開けます。
        </p>
      </section>

      <section className={sec} aria-labelledby="chigai-h">
        <h2 id="chigai-h" className={h2}>
          ほかの席とのちがい
        </h2>
        <p className="m-0 mt-1 text-[13px] leading-relaxed text-[#3A3D55]">先生へ：金額は、生徒1人あたりの月額（税込）です。先生1人は無料で、先生用のページは、どの席の教室でも使えます。</p>
        <p className="m-0 mt-2 text-[12px] font-bold text-[#1533B8] sm:hidden">表は、横に動かせます（ほかの席は、右にあります）。</p>
        <div className="mt-1 overflow-x-auto rounded-2xl border-[1.5px] border-[#15172B] bg-white sm:mt-3">
          <table className="w-full min-w-[600px] border-separate border-spacing-0 text-[12.5px] leading-snug">
            <thead>
              <tr className="bg-[#15172B] text-white">
                <th scope="col" className="sticky left-0 z-[1] w-[168px] bg-[#15172B] px-3 py-2 text-left font-black sm:w-auto">
                  できること
                </th>
                {COLS.map((k) => (
                  <th key={k} scope="col" className={`w-[104px] px-2 py-2 text-center font-black ${k === "course" ? "bg-[#1533B8]" : ""}`}>
                    {SEATS[k].name}
                    <span className="block text-[11.5px] font-bold">月{yen(SEATS[k].price)}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {SEKI_MATRIX.map((r) => (
                <tr key={r.key}>
                  <th scope="row" className="sticky left-0 z-[1] border-t border-[#E4E2D8] bg-white px-3 py-2 text-left font-bold shadow-[1px_0_0_#E4E2D8]">
                    {r.what}
                  </th>
                  {COLS.map((k) => (
                    <td key={k} className={`border-t border-[#E4E2D8] px-2 py-2 text-center font-black ${k === "course" ? "bg-[#EEF1FD] text-[#1533B8]" : r.cells[k] === SEKI_NO ? "text-[#8A8DA3]" : ""}`}>
                      {r.cells[k] === SEKI_NO ? <span aria-label="この席では、できません">{SEKI_NO}</span> : r.cells[k]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="m-0 mt-2 text-[12.5px] leading-relaxed text-[#5A5D75]">
          教科の教材（授業・練習・単元模試・模試・過去問）と、コースの回ごとの生徒のページは、どの席でも、席がなくても、同じものを無料で使えます（一部の機能は有料）。無料お試しのあいだは、コードを入れた全員が、{s.name}と同じ中身を使えます。
        </p>
      </section>

      <section className={sec} aria-labelledby="hajime-h">
        <h2 id="hajime-h" className={h2}>
          はじめ方
        </h2>
        <ol className="m-0 mt-3 grid list-none gap-2 p-0">
          {SEKI_STEPS.map((x, i) => (
            <li key={x.t} className={`${card} flex gap-3`}>
              <span className="grid h-8 w-8 flex-none place-items-center rounded-full bg-[#1533B8] text-[15px] font-black text-white">{i + 1}</span>
              <span className="min-w-0">
                <b className="block text-[15px] font-black leading-snug">{x.t}</b>
                <span className="block text-[13px] leading-relaxed text-[#3A3D55]">{x.d}</span>
              </span>
            </li>
          ))}
        </ol>
        <div className="mt-4 flex flex-wrap gap-2">
          <Link href="/donyu#moushikomi" className={btn}>
            お試し・ご相談のフォームへ →
          </Link>
          <Link href="/juku#ryokin" className={btn2}>
            料金と、{SEAT_KEYS.length}つの席
          </Link>
          <Link href={SHIRYO_HREF} className={btn2}>
            資料・しおりの一覧
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-14" aria-labelledby="faq-h">
        <h2 id="faq-h" className={h2}>
          よくある質問
        </h2>
        <dl className="m-0 mt-3 grid gap-2">
          {SEKI_FAQ.map((x) => (
            <div key={x.q} className={card}>
              <dt className="text-[14.5px] font-black leading-snug">{x.q}</dt>
              <dd className="m-0 mt-1 text-[13px] leading-relaxed text-[#3A3D55]">{x.a}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-[12.5px] leading-relaxed text-[#5A5D73]">
          合格や、点が上がることを約束するものではありません。アプリの模試の点は、本番の点や、合格の目安と同じではありません。アオハルOSは、教材と記録のしくみです。対面での指導は行っていません（指導は、教室の先生が行います）。
        </p>
        <Link href="/juku/course" className="mt-2 inline-flex min-h-[44px] items-center text-[14px] font-black text-[#1533B8]">
          ← コースのしおりの一覧へ
        </Link>
      </section>
    </main>
  );
}
