import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckList } from "@/components/donyu/CheckList";
import { DonyuForm } from "@/components/donyu/DonyuForm";
import { PlusForSeats } from "@/components/donyu/PlusForSeats";
import { QuickEstimate } from "@/components/donyu/QuickEstimate";
import { StickyCta } from "@/components/donyu/StickyCta";
import { TypePicker } from "@/components/donyu/TypePicker";
import { TrackedLink } from "@/components/TrackedLink";
import { CHECKS, COMPARE, DOCS, donyuFaq, FLOW, GUIDES, PARTS, SAFETY, TRIAL, TRIAL_LINE, type GuideKey } from "@/lib/donyu/content";
import { donyuNumbers } from "@/lib/donyu/numbers";
import { AIS, COURSE_NAME, COURSE_TOTAL, SOGO_TOTAL } from "@/lib/juku/course";
import { SEKI_HREF, SHIRYO_HREF } from "@/lib/juku/hrefs";
import { KOKO_NAME, KOKO_TOTAL } from "@/lib/juku/koko-course";
import { KYOTSU_NAME, KYOTSU_TOTAL } from "@/lib/juku/kyotsu-course";
import { KOU_ON } from "@/lib/juku/kou";
import { BOTH_SAVING, monthlyPrice, PLAN_NAME, SEAT_KEYS, SEATS, seatsLabel, yen, type SeatCount } from "@/lib/team-pass/pricing";

// /donyu：塾・教室・学校など、教育機関の方が導入を検討するためのページ（2026-12-27）。
// /juku（塾・教室向けの、画面と授業の見本を中心にしたご案内）とのちがい：ここは「決めるための材料」を1ページに集める。
//   種類ごとの使い方 → できること → 無料とのちがい → 料金の試算 → 導入の流れ → 確かめること → 安全 → 資料 → 質問 → 申し込み・相談
// 文は lib/donyu/content.ts、数は lib/donyu/numbers.ts（教材のデータから数える）、料金は lib/team-pass/pricing.ts。ここに数字を書かない。
// 画面の見本（public/donyu/*.webp）は、作りものの名前と記録で撮ったもの。作り方は docs/juku-dashboard.md。

const N = donyuNumbers();
const PAGE_URL = "https://app.bluespring.co.jp/donyu";
// 題には「無料」を教材について書かない（「一部の機能は有料」を添えられないため）。「無料お試し」は、お試しのこと。
const TITLE = `塾・教室・学校への導入のご案内｜できること・料金・${TRIAL.days}日間の無料お試し｜アオハルOS`;
const DESC = `塾・教室・学校でアオハルOSを使うときのご案内。小学校から高校までの教科${N.lecture}単元の教材は無料（一部の機能は有料）。先生用のページ（生徒の一覧・課題・保護者への報告文の下書き）は「${PLAN_NAME}」として、生徒1人 月${SEATS.kyoka.price}円から（税込・先生は無料）。無料とのちがい、料金の試算、導入の流れ、確かめておくこと、${TRIAL.days}日間の無料お試しの申し込みまで、このページで。`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: PAGE_URL },
  openGraph: { title: TITLE, description: DESC, url: PAGE_URL },
};

const PRICE_LINE = SEAT_KEYS.map((k) => `${SEATS[k].name} 月${yen(SEATS[k].price)}`).join("・");
/** 料金の試算に入れる、はじめの数（種類ごと） */
const PRESETS = Object.fromEntries(GUIDES.map((g) => [g.key, g.preset])) as Record<GuideKey, SeatCount>;

/** 料金の例（金額は pricing.ts から計算する） */
const EXAMPLES: { who: string; seats: SeatCount }[] = [
  { who: "教科に使う生徒が5人の教室", seats: { kyoka: 5, sogo: 0, both: 0, course: 0 } },
  { who: "総合型選抜を受ける生徒が10人の学校", seats: { kyoka: 0, sogo: 10, both: 0, course: 0 } },
  { who: "教科8人と、推薦対策もする高校生2人の教室", seats: { kyoka: 8, sogo: 0, both: 2, course: 0 } },
  { who: "教科30人と、両方10人の教室", seats: { kyoka: 30, sogo: 0, both: 10, course: 0 } },
];

const STEPS: { href: string; text: string }[] = [
  { href: "#tsukaikata", text: "合う使い方を見る" },
  { href: "#dekiru", text: "できることを見る" },
  { href: "#kuraberu", text: "無料とくらべる" },
  { href: "#ryokin", text: "料金を試算する" },
  { href: "#nagare", text: "流れと、確かめることを見る" },
  { href: "#moushikomi", text: "申し込む・相談する" },
];

// 登録なしで最後まで開ける、授業の見本
const SAMPLES: { tag: string; name: string; href: string }[] = [
  { tag: "止まる授業", name: "中2 数学「一次関数」", href: "/learn/jugyo/j-math-2-ichiji-kansu" },
  { tag: "図解の授業", name: "中2 数学「一次関数」", href: "/learn/lecture/j-math-2-ichiji-kansu" },
  { tag: "単元模試", name: "中2 数学「一次関数」", href: "/learn/moshi/j-math-2-ichiji-kansu" },
];

const eyebrow = "m-0 text-xs font-black tracking-wider text-[#1533B8]";
const card = "rounded-[18px] border-[1.5px] border-[#15172B] bg-white p-4 shadow-[4px_4px_0_#15172B] sm:p-5 print:shadow-none";
const chip = "inline-block rounded-full border-[1.5px] border-[#15172B] px-2.5 py-0.5 text-[12px] font-black";
const textLink = "inline-flex min-h-[44px] items-center text-[14px] font-black text-[#1533B8] underline underline-offset-2";
const btnMain =
  "inline-flex min-h-[52px] items-center justify-center rounded-[14px] border-[1.5px] border-[#15172B] bg-[#1533B8] px-6 text-[15px] font-black text-white no-underline shadow-[3px_3px_0_#15172B]";
const btnSub =
  "inline-flex min-h-[52px] items-center justify-center rounded-[14px] border-[1.5px] border-[#15172B] bg-[#FFE45C] px-6 text-[15px] font-black text-[#15172B] no-underline";

function Sec({ id, tag, title, lead, children }: { id: string; tag: string; title: string; lead?: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="mx-auto max-w-4xl scroll-mt-4 px-4 pb-14 print:pb-6">
      <p className={`${eyebrow} break-after-avoid`}>{tag}</p>
      <h2 id={`${id}-h`} className="m-0 mt-1 break-after-avoid text-[23px] font-black leading-snug sm:text-[27px]">
        {title}
      </h2>
      {lead && <p className="m-0 mt-2 max-w-3xl break-inside-avoid break-after-avoid text-[14.5px] leading-relaxed text-[#3A3D55]">{lead}</p>}
      <div className="mt-5">{children}</div>
    </section>
  );
}

function PhoneShot({ src, alt, title, text, className = "" }: { src: string; alt: string; title: string; text: string; className?: string }) {
  return (
    <figure className={`m-0 w-[84%] flex-none snap-center break-inside-avoid sm:w-auto ${className}`}>
      <div className="overflow-hidden rounded-[22px] border-[1.5px] border-[#15172B] bg-white shadow-[4px_4px_0_#15172B] print:shadow-none">
        <Image src={src} alt={alt} width={780} height={1360} sizes="(max-width: 640px) 84vw, 300px" className="block h-auto w-full" />
      </div>
      <figcaption className="mt-2 text-[13px] leading-relaxed text-[#3A3D55]">
        <b className="block text-[14px] font-black text-[#15172B]">{title}</b>
        {text}
      </figcaption>
    </figure>
  );
}

export default function DonyuPage() {
  const faq = donyuFaq({ priceLine: PRICE_LINE, trial: TRIAL_LINE });
  const main3 = (["tensakun", "mensatsu", "shiboriyu"] as const).map((k) => AIS[k]);
  return (
    <main className="flex-1 bg-[#FBF8EE] pb-24 text-[#15172B] print:bg-white print:pb-0">
      {/* 表紙 */}
      <section id="top" className="mx-auto max-w-4xl px-4 pb-12 pt-14 sm:pt-16 print:pb-6 print:pt-0">
        <p className={eyebrow}>アオハルOS ／ 塾・教室・学校の方へ　導入のご案内</p>
        <h1 className="m-0 mt-2 text-[28px] font-black leading-[1.3] sm:text-[40px] print:text-[30px]">
          教材は、だれでも無料。
          <br />
          導入するのは、
          <br className="sm:hidden" />
          <span className="bg-[linear-gradient(transparent_62%,#FFE45C_62%)]">先生のためのしくみ</span>です。
        </h1>
        <p className="m-0 mt-4 max-w-3xl text-[15px] leading-[1.85] text-[#3A3D55]">
          アオハルOSは、小学校から高校までの教科の教材（無料。一部の機能は有料）と、総合型選抜・学校推薦型選抜の対策を、1つにまとめた学習サービスです。塾・教室・学校には、先生が生徒を
          <b className="font-black text-[#15172B]">まとめて見る・課題を出す・保護者に伝える</b>
          ためのしくみを「{PLAN_NAME}」としてご用意しています。できること、無料とのちがい、料金、導入の流れを、このページで順にご確認いただけます。
        </p>

        <ul className="m-0 mt-6 grid list-none grid-cols-2 gap-2 p-0 sm:grid-cols-4">
          {[
            { n: `${N.lecture}`, u: "単元", d: "小・中・高の図解の授業（無料）" },
            { n: `${TRIAL.days}`, u: "日間", d: `無料お試し（生徒${TRIAL.students}人＋先生${TRIAL.teachers}人）` },
            { n: `月${SEATS.kyoka.price}`, u: "円から", d: "生徒1人あたり・税込（先生は無料）" },
            { n: "1", u: "人から", d: "月払い・いつでも解約できます" },
          ].map((x) => (
            <li key={x.u} className="rounded-[14px] border-[1.5px] border-[#15172B] bg-white p-3 text-center shadow-[3px_3px_0_#15172B] print:shadow-none">
              <p className="m-0 text-[25px] font-black leading-none tabular-nums sm:text-[30px]">
                {x.n}
                <span className="text-[13px]">{x.u}</span>
              </p>
              <p className="m-0 mt-1.5 text-[11.5px] font-bold leading-snug text-[#3A3D55]">{x.d}</p>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap gap-2.5 print:hidden">
          <TrackedLink href="#moushikomi" event="donyu_cta_click" params={{ location: "hero", to: "form" }} className={btnMain}>
            無料お試しを申し込む
          </TrackedLink>
          <TrackedLink href="#ryokin" event="donyu_cta_click" params={{ location: "hero", to: "ryokin" }} className={btnSub}>
            料金を試算する
          </TrackedLink>
          <TrackedLink href="#shiryo" event="donyu_cta_click" params={{ location: "hero", to: "shiryo" }} className={`${textLink} px-2`}>
            資料（PDF）を見る
          </TrackedLink>
        </div>

        <nav aria-label="このページの道すじ" className="mt-8 rounded-[18px] border-[1.5px] border-[#15172B] bg-[#EEF1FD] p-4 sm:p-5 print:hidden">
          <p className="m-0 text-[15px] font-black">このページで、導入を検討できます</p>
          <ol className="m-0 mt-3 grid list-none grid-cols-2 gap-2 p-0 sm:grid-cols-3">
            {STEPS.map((s, i) => (
              <li key={s.href}>
                <a
                  href={s.href}
                  className="flex h-full min-h-[52px] items-center gap-2 rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-2.5 py-1.5 text-[13.5px] font-black leading-snug text-[#15172B] no-underline sm:gap-2.5 sm:px-3 sm:text-[14px]"
                >
                  <span aria-hidden="true" className="grid h-7 w-7 flex-none place-items-center rounded-full bg-[#15172B] text-[13px] font-black text-white">
                    {i + 1}
                  </span>
                  {s.text}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </section>

      {/* 1. 種類ごとの使い方 */}
      <Sec
        id="tsukaikata"
        tag="1 ／ 合う使い方"
        title="まず、どんな教室・学校ですか"
        lead="えらぶと、合う使い方と、席の目安が出ます。下の料金の試算にも、同じ形が入ります。"
      >
        <TypePicker guides={GUIDES} />
      </Sec>

      {/* 2. できること */}
      <Sec
        id="dekiru"
        tag="2 ／ できること"
        title="教材・先生のしくみ・推薦対策の、3つがそろっています"
        lead="教材は、教室・学校の生徒さんも、ご家庭で使う人も、同じものです。そのまわりに、先生のためのしくみを足しています。"
      >
        <div className="grid grid-cols-[minmax(0,1fr)] gap-5">
          <div className={card}>
            <p className="m-0 flex flex-wrap items-center gap-2">
              <span className={`${chip} bg-[#E7F6EC]`}>無料（一部の機能は有料）</span>
            </p>
            <h3 className="m-0 mt-2 text-[19px] font-black leading-snug">教科の教材：小学校から高校まで、{N.lecture}単元</h3>
            <p className="m-0 mt-1 text-[14px] leading-relaxed text-[#3A3D55]">
              学校の教科書の章立てに沿って、単元ごとに「授業 → 単元模試」がそろっています。登録なしで開けます。
            </p>
            <div className="mt-3 overflow-hidden rounded-2xl border-[1.5px] border-[#15172B]">
              <table className="w-full border-collapse bg-white text-left text-[13.5px]">
                <thead>
                  <tr className="border-b-[1.5px] border-[#15172B] text-[12px]">
                    <th className="px-3 py-2">学校と教科</th>
                    <th className="whitespace-nowrap px-2 py-2 text-right sm:px-3">図解の授業</th>
                    <th className="whitespace-nowrap px-2 py-2 text-right sm:px-3">単元模試</th>
                  </tr>
                </thead>
                <tbody>
                  {N.stages.map((s) => (
                    <tr key={s.name} className="border-b border-[#E4E2D8] last:border-0">
                      <td className="px-3 py-2">
                        <b className="block font-black">{s.name}</b>
                        <span className="text-[12.5px] leading-snug text-[#5A5D75]">{s.subjects}</span>
                      </td>
                      <td className="whitespace-nowrap px-2 py-2 text-right align-top font-bold tabular-nums sm:px-3">{s.lecture}単元</td>
                      <td className="whitespace-nowrap px-2 py-2 text-right align-top font-bold tabular-nums sm:px-3">{s.moshi}単元</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ul className="m-0 mt-3 grid list-none gap-2 p-0 sm:grid-cols-2">
              {[
                ["図解の授業", "「なぜそうなるか」を、図と短い文で読む授業です。"],
                ["止まる授業", `2人のキャラが図を見ながら話す、音声の授業。とちゅうで止まり、問いに答えてから先へ進みます（${N.jugyo}単元・1本10分以内）。`],
                ["単元模試", "単元ごとの小さなテスト。最後まで解くと採点され、まちがえた問題の解き方が出ます。"],
                ["さかのぼり", "まちがえた問題から、前の学年のどの単元にもどればよいかを探します。"],
                ["確認テストづくり", "テスト範囲の単元をえらぶと、確認テストと答えを印刷できます。"],
                ["模試と過去問", `公立高校入試の模試、共通テストの模試と過去問、${N.univ}大学の出題形式に寄せた大学別模試。`],
              ].map(([t, d]) => (
                <li key={t} className="break-inside-avoid rounded-xl border border-[#C9C7BC] bg-[#FBFAF6] px-3 py-2.5">
                  <b className="block text-[14px] font-black">{t}</b>
                  <span className="mt-0.5 block text-[13px] leading-relaxed text-[#3A3D55]">{d}</span>
                </li>
              ))}
            </ul>
            <p className="m-0 mt-3 text-[13px] font-black">生徒さんが見るのと同じ画面を、登録なしで開けます</p>
            <ul className="m-0 mt-1 flex list-none flex-wrap gap-x-5 p-0 print:hidden">
              {SAMPLES.map((x) => (
                <li key={x.href}>
                  <TrackedLink href={x.href} event="donyu_sample_click" params={{ sample: x.tag }} className={textLink}>
                    {x.tag}：{x.name} →
                  </TrackedLink>
                </li>
              ))}
              <li>
                <Link href="/learn/school" className={textLink}>
                  全単元の一覧 →
                </Link>
              </li>
            </ul>
          </div>

          <div className={card}>
            <p className="m-0 flex flex-wrap items-center gap-2">
              <span className={`${chip} bg-[#FFE45C]`}>{PLAN_NAME}</span>
            </p>
            <h3 className="m-0 mt-2 text-[19px] font-black leading-snug">先生のしくみ：毎週することを、1つの画面に</h3>
            <p className="m-0 mt-1 text-[14px] leading-relaxed text-[#3A3D55]">
              配るのは、招待コード1つです。生徒さんは自分の端末で学び、先生は、先生用のページを開くだけです。
            </p>
            <ol className="m-0 mt-3 grid list-none gap-2 p-0 sm:grid-cols-2 lg:grid-cols-3">
              {PARTS.map((x, i) => (
                <li key={x.name} className="break-inside-avoid rounded-xl border-[1.5px] border-[#15172B] bg-white p-3">
                  <p className="m-0 flex items-center gap-2 text-[15px] font-black">
                    <span aria-hidden="true" className="grid h-6 w-6 flex-none place-items-center rounded-full bg-[#FFE45C] text-[12.5px] font-black">
                      {i + 1}
                    </span>
                    {x.name}
                  </p>
                  <p className="m-0 mt-1 text-[13px] leading-relaxed text-[#3A3D55]">{x.text}</p>
                </li>
              ))}
            </ol>

            <figure className="m-0 mt-5 hidden break-inside-avoid sm:block">
              <div className="overflow-hidden rounded-[16px] border-[1.5px] border-[#15172B] bg-white shadow-[4px_4px_0_#1533B8] print:shadow-none">
                <p className="m-0 bg-[#15172B] px-3 py-2 text-[12px] font-black text-white">先生用のページ（見本）</p>
                <Image
                  src="/donyu/dashboard.webp"
                  alt="先生用のページの見本。上に、コードを入れた人・使った人・解いた問題の数。まんなかに、課題ごとの「まだ・とちゅう・できた」の人数。下に、生徒ごとの席・最後に使った日・解いた問題・正解の割合の表。"
                  width={1200}
                  height={1293}
                  sizes="(max-width: 896px) 100vw, 820px"
                  className="block h-auto w-full"
                />
              </div>
              <figcaption className="mt-2 text-[13px] leading-relaxed text-[#3A3D55]">
                <b className="font-black text-[#15172B]">先生用のページ：</b>
                課題の進み具合と、生徒ごとの記録が、1つの画面に出ます。7日以上使っていない生徒さんは、声をかける相手として上に出ます。
              </figcaption>
            </figure>

            <div className="-mx-4 mt-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:justify-center sm:gap-6 sm:overflow-visible sm:px-0 md:grid-cols-[repeat(2,300px)]">
              <PhoneShot
                className="sm:hidden"
                src="/donyu/dashboard-phone.webp"
                alt="先生用のページの見本（スマホ）。コードを入れた人、使った人、解いた問題の数と、課題ごとの「まだ・とちゅう・できた」の人数。"
                title="先生用のページ"
                text="課題の進み具合と、生徒ごとの記録が出ます。スマホでも開けます。"
              />
              <PhoneShot
                src="/donyu/kadai.webp"
                alt="課題の画面の見本。課題「連立方程式、式の計算」について、生徒ごとに「まだ・とちゅう・できた」と、単元模試の最高点が出ている。"
                title="課題：できた・とちゅう・まだ"
                text="単元模試などの記録から、自動で分かれます。紙でやった分は、先生が手で「できた」にできます。"
              />
              <PhoneShot
                src="/donyu/home.webp"
                alt="生徒のページの見本。いちばん上に「先生からの課題」があり、単元ごとに「図解で学ぶ」「単元模試を解く」のボタンがある。"
                title="生徒のページ"
                text="先生からの課題が、いちばん上に出ます。料金の案内は出ません。"
              />
            </div>
            <p className="m-0 mt-2 text-[12px] leading-relaxed text-[#5A5D75]">
              画面は見本です。名前と記録は、説明のための作りものです。実際のページに、書いた文章の中身やメールアドレスは出ません{KOU_ON ? "（生徒さんが自分で「先生に見せる」を押した下書きは、コースの名簿で読めます。教室での設定と、保護者の方の同意が要ります）" : ""}。
            </p>
          </div>

          <div className={card}>
            <p className="m-0 flex flex-wrap items-center gap-2">
              <span className={`${chip} bg-[#EEF1FD]`}>
                {SEATS.sogo.name}・{SEATS.both.name}で、回数の制限なく
              </span>
            </p>
            <h3 className="m-0 mt-2 text-[19px] font-black leading-snug">総合型選抜・学校推薦型選抜の対策</h3>
            <p className="m-0 mt-1 text-[14px] leading-relaxed text-[#3A3D55]">
              生徒さんが、自分で何度も直してから先生に持ってくるための道具です。無料でも、回数の上限まで使えます。
            </p>
            <ul className="m-0 mt-3 grid list-none gap-2 p-0 sm:grid-cols-3">
              {main3.map((a) => (
                <li key={a.name} className="rounded-xl border-[1.5px] border-[#15172B] bg-white p-3">
                  <b className="block text-[15px] font-black">{a.name}</b>
                  <span className="mt-1 block text-[13px] leading-relaxed text-[#3A3D55]">{a.does}</span>
                </li>
              ))}
            </ul>
            <p className="m-0 mt-3 text-[13.5px] leading-relaxed">
              このほかに、自己分析や進路さがしのAIが{Object.keys(AIS).length - main3.length}つあります。{Object.keys(AIS).length}のAIを回ごとにならべた「{COURSE_NAME}（幹{SOGO_TOTAL}回＋枝{COURSE_TOTAL - SOGO_TOTAL}
              回）」のしおりを、教室のコースや、進路の時間の進め方としてお使いいただけます。
            </p>
            <p className="m-0 mt-1 flex flex-wrap gap-x-5 print:hidden">
              <Link href="/juku/course/sogo" className={textLink}>
                {COURSE_NAME}のしおり →
              </Link>
              <Link href="/juku/shindan" className={textLink}>
                無料：志望理由書を10人分まとめて診断する →
              </Link>
            </p>
          </div>
        </div>
      </Sec>

      {/* 3. くらべる */}
      <Sec
        id="kuraberu"
        tag="3 ／ 無料とくらべる"
        title={`無料でできること、${PLAN_NAME}でできること`}
        lead={`授業で配る・映すだけなら、申し込みなしで、無料でお使いいただけます。生徒さんの進み具合を先生が見たいとき・課題を出したいときに、${PLAN_NAME}を使います。`}
      >
        <div className="overflow-hidden rounded-2xl border-[1.5px] border-[#15172B] bg-white">
          <table className="w-full border-collapse text-left text-[13.5px] leading-relaxed">
            <thead>
              <tr className="bg-[#15172B] text-[12.5px] text-white">
                <th className="px-3 py-2.5 font-black">すること</th>
                <th className="w-[76px] px-2 py-2.5 text-center font-black sm:w-[110px]">無料</th>
                <th className="w-[98px] px-2 py-2.5 text-center font-black sm:w-[170px]">{PLAN_NAME}</th>
              </tr>
            </thead>
            <tbody>
              {COMPARE.map((r, i) => (
                <tr key={r.what} className={i === 2 ? "border-t-[1.5px] border-[#15172B]" : "border-t border-[#E4E2D8]"}>
                  <td className="px-3 py-2.5">{r.what}</td>
                  <td className="px-2 py-2.5 text-center font-black">{r.free}</td>
                  <td className="bg-[#EEF1FD] px-2 py-2.5 text-center font-black text-[#1533B8]">{r.paid}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="m-0 mt-2 text-[12.5px] leading-relaxed text-[#5A5D75]">
          無料で配る・映すときの決まり（出典の書き方など）は、
          <Link href="/learn/sensei#riyo" className="font-bold text-[#1533B8] underline underline-offset-2">
            先生向けのページ
          </Link>
          にあります。
        </p>
      </Sec>

      {/* 4. 料金 */}
      <Sec
        id="ryokin"
        tag="4 ／ 料金"
        title={`料金（${PLAN_NAME}）：席は${SEAT_KEYS.length}種類。1人から、月払いです`}
        lead="席は、先生の名簿に載る生徒さん1人のことです。生徒さんごとに、席の種類を選べます。先生は無料です。"
      >
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 print:grid-cols-2">
          {SEAT_KEYS.map((k) => (
            <div key={k} className={`break-inside-avoid rounded-[18px] border-[1.5px] border-[#15172B] p-4 shadow-[4px_4px_0_#15172B] print:shadow-none ${k === "both" ? "bg-[#FFE45C]" : "bg-white"}`}>
              <p className="m-0 text-[16px] font-black">{SEATS[k].name}</p>
              <p className="m-0 mt-1 text-[12.5px] font-bold">生徒1人あたり</p>
              <p className="m-0 text-[28px] font-black leading-tight tabular-nums">月{yen(SEATS[k].price)}</p>
              {k === "both" && <p className="m-0 text-[12.5px] font-black text-[#1533B8]">別々に入れるより、月{BOTH_SAVING}円おトク</p>}
              {k === "course" && <p className="m-0 text-[12.5px] font-black text-[#1533B8]">両方の席に、コースのしくみを足した席</p>}
              <p className="m-0 mt-2 text-[12.5px] leading-relaxed text-[#3A3D55]">{SEATS[k].who}</p>
              <p className="m-0 mt-2 text-[12.5px] leading-relaxed">
                <b>先生のページに出るもの：</b>
                {SEATS[k].sees}
              </p>
              <p className="m-0 mt-1 text-[12.5px] leading-relaxed">
                <b>生徒さん：</b>
                {SEATS[k].uses}
              </p>
              {k === "course" && (
                <Link href={SEKI_HREF} className={`${textLink} print:hidden`}>
                  できることを、画面の見本つきで見る →
                </Link>
              )}
            </div>
          ))}
        </div>
        <p className="m-0 mt-2 text-xs leading-relaxed text-[#5A5D73]">税込・先生1人は無料（{SEATS.both.name}と同じ中身）・合わせて1人から・いつでも解約できます。</p>

        {/* どの席にも、アオハル プラスルーム（2027-01-01） */}
        <PlusForSeats className="mt-5" />

        <div className="mt-5">
          <QuickEstimate presets={PRESETS} />
        </div>

        <div className="mt-5 break-inside-avoid overflow-hidden rounded-2xl border-[1.5px] border-[#15172B] bg-white">
          <table className="w-full border-collapse text-left text-[13.5px] tabular-nums">
            <thead>
              <tr className="border-b-[1.5px] border-[#15172B] text-[12px]">
                <th className="px-3 py-2">席の数の例（先生は無料）</th>
                <th className="whitespace-nowrap px-3 py-2">月額（税込）</th>
              </tr>
            </thead>
            <tbody>
              {EXAMPLES.map((x) => (
                <tr key={x.who} className="border-b border-[#E4E2D8] last:border-0">
                  <td className="px-3 py-2">
                    <b className="block font-black">{seatsLabel(x.seats)}</b>
                    <span className="text-[12.5px] text-[#5A5D75]">{x.who}</span>
                  </td>
                  <td className="whitespace-nowrap px-3 py-2 text-[15px] font-black">{yen(monthlyPrice(x.seats))}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <div className="break-inside-avoid rounded-[18px] border-[1.5px] border-[#15172B] bg-white p-4 sm:p-5">
            <h3 className="m-0 text-[16px] font-black">教材は無料。料金は、先生のしくみの分です</h3>
            <ul className="m-0 mt-2 list-disc space-y-1 pl-5 text-[13.5px] leading-relaxed">
              <li>
                <b>先生のしくみ</b>：生徒の一覧（クラス分け）、課題と確認テスト、月ごとの学習レポート、保護者への報告文の下書き、表の保存、生徒のページ。
              </li>
              <li>
                <b>コースとして使えること</b>：{COURSE_NAME}（幹{SOGO_TOTAL}回＋枝{COURSE_TOTAL - SOGO_TOTAL}回）・{KOKO_NAME}（全{KOKO_TOTAL}回）・{KYOTSU_NAME}（全{KYOTSU_TOTAL}回）と、教科の個別指導コースのしおり。{SEATS.course.name}
                では、回ごとの先生カード・コースの名簿・出願日や入試の日からの逆算・先生のチェックまで使えます。
              </li>
              <li>
                <b>導入のご相談</b>：はじめ方の打ち合わせ（オンライン）と、コースの組み立てのご相談。
              </li>
            </ul>
            <p className="m-0 mt-2 text-[12.5px] leading-relaxed text-[#5A5D75]">
              教材の代金ではないので、{PLAN_NAME}をやめたあとも、生徒さんは教科の教材を無料で使い続けられます（一部の機能は有料）。
            </p>
          </div>
          <div className="break-inside-avoid rounded-[18px] border-[1.5px] border-[#15172B] bg-white p-4 sm:p-5">
            <h3 className="m-0 text-[16px] font-black">お支払いと契約</h3>
            <ul className="m-0 mt-2 list-disc space-y-1 pl-5 text-[13.5px] leading-relaxed">
              <li>開始日は、自由に選べます。お支払いは、開始日と、その後の毎月同じ日です。</li>
              <li>席は、いつでも増やせます・減らせます。料金は、次のお支払い日から変わります。</li>
              <li>やめるときは、次のお支払い日の前日までに手続きをします。その後の請求はありません。</li>
              <li>お支払いは、教室・学校からです。生徒さん・保護者の方への請求はありません。</li>
              <li>
                お支払いは、クレジットカードです。請求書でのお支払いなど、ほかの方法が必要なときは、
                <a href="#moushikomi" className="font-bold text-[#1533B8] underline underline-offset-2">
                  お申し込みの前にご相談ください
                </a>
                。
              </li>
            </ul>
          </div>
        </div>
        <p className="m-0 mt-2 flex flex-wrap gap-x-5 print:hidden">
          <Link href="/juku/mitsumori" className={textLink}>
            お見積もりを出す（開始日・お支払いの予定まで）→
          </Link>
          <Link href="/juku/moushikomi" className={textLink}>
            お試しをせずに、本契約を申し込む →
          </Link>
        </p>
      </Sec>

      {/* 5. 導入の流れ */}
      <Sec
        id="nagare"
        tag="5 ／ 導入の流れ"
        title={`${TRIAL.days}日間の無料お試しから、始められます`}
        lead={`お試しは、${TRIAL_LINE}が基本です。すべての機能（${SEATS.course.name}と同じ中身）が使えます。お支払いの登録は要りません。`}
      >
        <ol className="m-0 grid list-none gap-2.5 p-0">
          {FLOW.map((x, i) => (
            <li key={x.title} className="grid break-inside-avoid grid-cols-[auto_1fr] gap-3 rounded-[16px] border-[1.5px] border-[#15172B] bg-white p-4">
              <span aria-hidden="true" className="grid h-9 w-9 place-items-center rounded-full bg-[#1533B8] text-[15px] font-black text-white">
                {i + 1}
              </span>
              <div>
                <p className="m-0 flex flex-wrap items-center gap-x-2 gap-y-1 text-[16px] font-black leading-snug">
                  {x.title}
                  <span className="rounded-full bg-[#FFF8E1] px-2 py-0.5 text-[11.5px] font-black text-[#5A5D75]">{x.who}</span>
                </p>
                <p className="m-0 mt-1 text-[13.5px] leading-relaxed text-[#3A3D55]">{x.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="m-0 mt-3 text-[13px] leading-relaxed text-[#3A3D55]">
          1クラス分で試したいなど、人数のご希望があるときは、お申し込みのときにお書きください。
        </p>
        <div className="mt-3 print:hidden">
          <TrackedLink href="#moushikomi" event="donyu_cta_click" params={{ location: "flow", to: "form" }} className={btnMain}>
            無料お試しを申し込む ↓
          </TrackedLink>
        </div>
      </Sec>

      {/* 6. 確かめること */}
      <Sec
        id="kakunin"
        tag="6 ／ 確かめること"
        title="導入の前に、確かめておくこと"
        lead="教室・学校の中で話し合うときに、そのまま使える一覧です。チェックをつけながら読めます。"
      >
        <CheckList groups={CHECKS} />
      </Sec>

      {/* 7. 安全と個人情報 */}
      <Sec id="anzen" tag="7 ／ 安全と個人情報" title="生徒さんの情報の、あつかい" lead="くわしくは、プライバシーポリシーと利用規約に書いています。">
        <ul className="m-0 grid list-none gap-3 p-0 sm:grid-cols-2">
          {SAFETY.map((x) => (
            <li key={x.title} className="break-inside-avoid rounded-[16px] border-[1.5px] border-[#15172B] bg-white p-4">
              <b className="block text-[15px] font-black">{x.title}</b>
              <span className="mt-1 block text-[13.5px] leading-relaxed text-[#3A3D55]">{x.text}</span>
            </li>
          ))}
        </ul>
        <p className="m-0 mt-2 flex flex-wrap gap-x-5">
          <Link href="/legal/privacy" className={textLink}>
            プライバシーポリシー
          </Link>
          <Link href="/legal/terms" className={textLink}>
            利用規約
          </Link>
          <Link href="/legal/tokushoho" className={textLink}>
            特定商取引法に基づく表記
          </Link>
        </p>
      </Sec>

      {/* 8. 資料 */}
      <Sec id="shiryo" tag="8 ／ 資料" title="検討に使える資料" lead="どれも、登録なしで開けます。印刷して、会議の資料にお使いください。">
        <div className="grid gap-4 sm:grid-cols-2 print:hidden">
          {DOCS.map((g) => (
            <div key={g.group}>
              <h3 className="m-0 text-[15px] font-black">{g.group}</h3>
              <ul className="m-0 mt-2 grid list-none gap-2 p-0">
                {g.items.map((x) => (
                  <li key={x.key}>
                    <TrackedLink
                      href={x.href}
                      event="donyu_doc_click"
                      params={{ doc: x.key }}
                      external={x.pdf}
                      className="block rounded-[14px] border-[1.5px] border-[#15172B] bg-white p-3 text-[#15172B] no-underline"
                    >
                      <span className="flex items-start justify-between gap-2 text-[14.5px] font-black leading-snug">
                        {x.name}
                        <span className={`flex-none rounded px-1.5 py-0.5 text-[11px] font-black ${x.pdf ? "bg-[#B42318] text-white" : "bg-[#EEF1FD] text-[#1533B8]"}`}>
                          {x.pdf ? "PDF" : "ページ"}
                        </span>
                      </span>
                      <span className="mt-0.5 block text-[12.5px] leading-relaxed text-[#5A5D75]">{x.note}</span>
                    </TrackedLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="m-0 hidden text-[13px] leading-relaxed print:block">
          資料（{PLAN_NAME}のご案内・先生向けチュートリアル・コースのしおり など）は、{PAGE_URL}#shiryo から開けます。
        </p>
        <p className="m-0 mt-3 text-[13px] leading-relaxed text-[#3A3D55] print:hidden">
          ほかの資料（ご案内のチラシ・コースごとのしおり・生徒さんや保護者の方にわたすもの）は、
          <Link href={SHIRYO_HREF} className="font-bold text-[#1533B8] underline underline-offset-2">
            資料・しおりの一覧
          </Link>
          に、使う人ごとにまとめています。
        </p>
        <p className="m-0 mt-1 text-[13px] leading-relaxed text-[#3A3D55] print:hidden">
          塾・教室の方へ：授業の見本や、先生用のページの見本の表は、
          <Link href="/juku" className="font-bold text-[#1533B8] underline underline-offset-2">
            塾・教室向けのご案内
          </Link>
          にもまとめています。
        </p>
      </Sec>

      {/* 9. よくある質問 */}
      <Sec id="shitsumon" tag="9 ／ よくある質問" title="よくある質問">
        <div className="grid gap-2.5">
          {faq.map((f) => (
            <details key={f.q} className="group break-inside-avoid rounded-2xl border-[1.5px] border-[#15172B] bg-white px-4 py-1">
              <summary className="flex min-h-[48px] cursor-pointer list-none items-center justify-between gap-3 text-[14.5px] font-black leading-snug [&::-webkit-details-marker]:hidden">
                <span>Q. {f.q}</span>
                <span aria-hidden="true" className="flex-none text-[18px] text-[#1533B8] transition-transform group-open:rotate-45">
                  ＋
                </span>
              </summary>
              <p className="m-0 pb-3 text-[14px] leading-relaxed text-[#3A3D55]">{f.a}</p>
            </details>
          ))}
        </div>
      </Sec>

      {/* 10. 申し込み・相談 */}
      <section id="moushikomi" aria-labelledby="moushikomi-h" className="mx-auto max-w-4xl scroll-mt-4 px-4 pb-10">
        <div className="break-inside-avoid rounded-[22px] border-[1.5px] border-[#15172B] bg-[#FFE45C] p-4 sm:p-7 print:bg-white">
          <p className={eyebrow}>10 ／ 申し込む・相談する</p>
          <h2 id="moushikomi-h" className="m-0 mt-1 text-[23px] font-black leading-snug sm:text-[27px]">
            無料お試しの申し込み・導入のご相談
          </h2>
          <p className="m-0 mt-2 max-w-3xl text-[14.5px] leading-relaxed">
            {TRIAL_LINE}、すべての機能を無料でお試しいただけます。お支払いの登録は要らず、期限のあとに自動で請求することもありません。資料がほしい、説明を聞きたい、お支払いの方法を相談したい、というご連絡も、こちらからどうぞ。
          </p>
          <div className="mt-4 print:hidden">
            <DonyuForm />
          </div>
          <p className="m-0 mt-4 text-[13.5px] leading-relaxed">
            メールでも受けつけています：
            <a href="mailto:pr@bluespring.co.jp?subject=%E3%82%A2%E3%82%AA%E3%83%8F%E3%83%ABOS%20%E5%B0%8E%E5%85%A5%E3%81%AE%E7%9B%B8%E8%AB%87" className="font-black text-[#15172B] underline underline-offset-2">
              pr@bluespring.co.jp
            </a>
            （株式会社ブルースプリング アオハルOS担当）
          </p>
        </div>
      </section>

      <footer className="mx-auto max-w-4xl px-4 pb-6 text-center text-xs leading-relaxed text-[#5A5D73]">
        <p className="m-0">
          株式会社ブルースプリング ／ pr@bluespring.co.jp ／{" "}
          <Link href="/legal/tokushoho" className="underline">
            特定商取引法に基づく表記
          </Link>{" "}
          ／{" "}
          <Link href="/juku" className="underline">
            塾・教室向けのご案内
          </Link>{" "}
          ／{" "}
          <Link href="/donyu/gakko" className="underline">
            学校・自治体の方へ
          </Link>{" "}
          ／{" "}
          <Link href="/" className="underline">
            アオハルOS トップ
          </Link>
        </p>
        <p className="m-0 mt-1 hidden print:block">{PAGE_URL}</p>
      </footer>

      <StickyCta heroId="top" formId="moushikomi" />
    </main>
  );
}
