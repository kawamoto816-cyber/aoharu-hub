import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckList } from "@/components/donyu/CheckList";
import { DonyuForm } from "@/components/donyu/DonyuForm";
import { StickyCta } from "@/components/donyu/StickyCta";
import { TrackedLink } from "@/components/TrackedLink";
import { CHECKS, donyuFaq, FLOW, GUIDES, TRIAL, TRIAL_LINE } from "@/lib/donyu/content";
import { FAQ_PICK, JICHITAI, MEXT_NOTICE, PLUS_FOR, SCHOOL_NOTES, STEPS3 } from "@/lib/donyu/gakko";
import { donyuNumbers } from "@/lib/donyu/numbers";
import { SEKI_HREF, SHIRYO_HREF } from "@/lib/juku/hrefs";
import { PLUS } from "@/lib/plus/config";
import { monthlyPrice, PLAN_NAME, SEAT_KEYS, SEATS, yen, type SeatCount } from "@/lib/team-pass/pricing";

// /donyu/gakko：学校・自治体の方への入口（2027-01-01）。
// じゅんさん（2027-01-01）：「プラスルームの導入は塾だけではなく学校へも展開できる」「プル営業で問い合わせが舞い込む導線をひきたい」。
//   検索・記事・お知らせから来た学校の先生、教育支援センター、自治体の学習支援の方が、はじめに開くページ。
//   申し込みなしで使える → 教室版（どの席にもアオハル プラスルームつき）→ 30日の無料お試し、の順に短く案内し、
//   くわしい中身（できること・無料とのちがい・料金の試算・資料ぜんぶ）は /donyu に送る。
// 文は lib/donyu/gakko.ts と lib/donyu/content.ts、料金は lib/team-pass/pricing.ts、単元の数は lib/donyu/numbers.ts。ここに数字を書かない。
// 申し込みのフォームは /donyu と同じもの（はじめの種類だけ「中学校・高校」にしてある。届く先も同じ）。
// 点検：npx tsx scripts/check-donyu-gakko.ts

const N = donyuNumbers();
const PAGE_URL = "https://app.bluespring.co.jp/donyu/gakko";
// 題には「無料」を教材について書かない（「一部の機能は有料」を添えられないため）。
const TITLE = `学校・自治体の方へ｜小中高${N.lecture}単元の図解の授業と、家庭学習が続くしくみ｜アオハルOS`;
const DESC = `学校・教育支援センター・自治体の学習支援の方へ。小学校から高校までの教科${N.lecture}単元の図解の授業と模試は、申し込みなしで授業や補習に使えます（無料。一部の機能は有料）。生徒さんの進み具合を見たいクラスには、先生用のページと「${PLUS.full}」がついた${PLAN_NAME}を、生徒1人 月${SEATS.kyoka.price}円（税込）から。${TRIAL.days}日間の無料お試しがあります。`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: PAGE_URL },
  openGraph: { title: TITLE, description: DESC, url: PAGE_URL },
};

/** 料金の例（金額は pricing.ts から計算する） */
const EXAMPLES: { who: string; seats: SeatCount }[] = [
  { who: "希望する生徒10人（教科の席）", seats: { kyoka: 10, sogo: 0, both: 0, course: 0 } },
  { who: "1クラス30人（教科の席）", seats: { kyoka: 30, sogo: 0, both: 0, course: 0 } },
  { who: "総合型選抜を受ける3年生20人（総合型選抜の席）", seats: { kyoka: 0, sogo: 20, both: 0, course: 0 } },
];

const PLACES = (["school", "support", "gakudo"] as const).map((k) => GUIDES.find((g) => g.key === k)!);
const CHECK_GROUPS = CHECKS.filter((g) => ["端末と場所", "登録と同意", "記録の見え方"].includes(g.group));

const eyebrow = "m-0 text-xs font-black tracking-wider text-[#1533B8]";
const card = "rounded-[18px] border-[1.5px] border-[#15172B] bg-white p-4 shadow-[4px_4px_0_#15172B] sm:p-5 print:shadow-none";
const textLink = "inline-flex min-h-[44px] items-center text-[14px] font-black text-[#1533B8] underline underline-offset-2";
const btnMain =
  "inline-flex min-h-[52px] items-center justify-center rounded-[14px] border-[1.5px] border-[#15172B] bg-[#1533B8] px-6 text-[15px] font-black text-white no-underline shadow-[3px_3px_0_#15172B]";
const btnSub =
  "inline-flex min-h-[52px] items-center justify-center rounded-[14px] border-[1.5px] border-[#15172B] bg-[#FFE45C] px-6 text-[15px] font-black text-[#15172B] no-underline";
const PILL: Record<"free" | "trial" | "plus", string> = {
  free: "bg-white text-[#15172B]",
  trial: "bg-[#FFE45C] text-[#15172B]",
  plus: "bg-[#1533B8] text-white",
};

function Sec({ id, tag, title, lead, children }: { id: string; tag: string; title: string; lead?: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="mx-auto max-w-4xl scroll-mt-4 px-4 pb-12 print:pb-6">
      <p className={eyebrow}>{tag}</p>
      <h2 id={`${id}-h`} className="m-0 mt-1 break-after-avoid text-[23px] font-black leading-snug sm:text-[27px]">
        {title}
      </h2>
      {lead && <p className="m-0 mt-2 max-w-3xl text-[14.5px] leading-[1.85] text-[#3A3D55]">{lead}</p>}
      <div className="mt-5">{children}</div>
    </section>
  );
}

export default function DonyuGakkoPage() {
  const priceLine = SEAT_KEYS.map((k) => `${SEATS[k].name} 月${yen(SEATS[k].price)}`).join("・");
  const faq = donyuFaq({ priceLine, trial: TRIAL_LINE }).filter((f) => FAQ_PICK.some((q) => f.q.startsWith(q)));
  return (
    <main className="flex-1 bg-[#FBF8EE] pb-24 text-[#15172B] print:bg-white print:pb-0">
      {/* 表紙 */}
      <section id="top" className="mx-auto max-w-4xl px-4 pb-12 pt-14 sm:pt-16 print:pb-6 print:pt-0">
        <p className={eyebrow}>アオハルOS ／ 学校・自治体の方へ</p>
        <h1 className="m-0 mt-2 text-[28px] font-black leading-[1.3] sm:text-[40px] print:text-[30px]">
          教材は、申し込みなしで。
          <br />
          <span className="bg-[linear-gradient(transparent_62%,#FFE45C_62%)]">家庭学習が続くしくみ</span>は、
          <br className="sm:hidden" />
          クラスの分だけ。
        </h1>
        <p className="m-0 mt-4 max-w-3xl text-[15px] leading-[1.85] text-[#3A3D55]">
          小学校から高校までの教科{N.lecture}単元の「図解の授業」と「単元模試」は、申し込みも登録もなしで、授業・補習・朝の学習に使えます（無料。一部の機能は有料）。家庭学習まで見守りたいクラスや学年には、
          <b className="font-black text-[#15172B]">
            先生用のページと、生徒さんの「{PLUS.full}」がついた「{PLAN_NAME}」
          </b>
          をご用意しています。
        </p>

        <ul className="m-0 mt-6 grid list-none grid-cols-2 gap-2 p-0 sm:grid-cols-4">
          {[
            { n: `${N.lecture}`, u: "単元", d: "小・中・高の図解の授業（無料。一部の機能は有料）" },
            { n: `${TRIAL.days}`, u: "日間", d: `無料お試し（生徒${TRIAL.students}人＋先生${TRIAL.teachers}人）` },
            { n: `月${SEATS.kyoka.price}`, u: "円から", d: "生徒1人あたり・税込（先生は無料）" },
            { n: "1", u: "人から", d: "1クラスや、希望する生徒だけでも" },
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
          <TrackedLink href="#moushikomi" event="donyu_cta_click" params={{ location: "gakko_hero", to: "form" }} className={btnMain}>
            無料お試しを申し込む・相談する
          </TrackedLink>
          <TrackedLink href="#ryokin" event="donyu_cta_click" params={{ location: "gakko_hero", to: "ryokin" }} className={btnSub}>
            料金を見る
          </TrackedLink>
        </div>
        <p className="m-0 mt-3 text-[12.5px] leading-relaxed text-[#5A5D73]">
          このページは、印刷して、会議の資料にお使いいただけます。塾・教室の方は、
          <Link href="/donyu" className="font-bold text-[#1533B8] underline underline-offset-2">
            導入のご案内
          </Link>
          をご覧ください。
        </p>
      </section>

      {/* 1. 使い方の3つの段 */}
      <Sec id="tsukaikata" tag="1 ／ 使い方" title="3つの段から、合うところまで" lead="はじめの段は、いまからでも、申し込みなしで使えます。進み具合を見たくなったクラスだけ、次の段へ進めます。">
        <ol className="m-0 grid list-none gap-3 p-0 sm:grid-cols-3">
          {STEPS3.map((s, i) => (
            <li key={s.title} className={`${card} flex flex-col break-inside-avoid`}>
              <span className={`w-fit rounded-full border-[1.5px] border-[#15172B] px-2.5 py-0.5 text-[12px] font-black ${PILL[s.tone]}`}>{s.pill}</span>
              <h3 className="m-0 mt-2.5 text-[18px] font-black leading-snug">
                <span className="mr-1.5 text-[#1533B8]">{i + 1}</span>
                {s.title}
              </h3>
              <p className="m-0 mt-2 text-[14px] leading-[1.8] text-[#3A3D55]">{s.text}</p>
            </li>
          ))}
        </ol>
        <p className="m-0 mt-3">
          <Link href="/learn/sensei" className={textLink}>
            授業で配る・映すときの使い方（先生のためのページ）→
          </Link>
        </p>
      </Sec>

      {/* 2. どの席にもプラスルーム */}
      <Sec
        id="plus"
        tag={`2 ／ ${PLUS.full}`}
        title={`どの席にも、「${PLUS.full}」がつきます`}
        lead={`${PLUS.full}は、${PLUS.tagline}です。ご家庭で申し込むと月${PLUS.price.monthly}円（税込）ですが、${PLAN_NAME}の席がある生徒さんは、席の料金だけで使えます。`}
      >
        <div className="grid gap-3 sm:grid-cols-3">
          {PLUS_FOR.map((p) => (
            <div key={p.who} className={`${card} break-inside-avoid`}>
              <h3 className="m-0 text-[16px] font-black">{p.who}</h3>
              <ul className="m-0 mt-2 grid list-disc gap-1.5 pl-5 text-[13.5px] leading-[1.8] text-[#3A3D55]">
                {p.items.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <figure className="m-0 mt-4 break-inside-avoid overflow-hidden rounded-[18px] border-[1.5px] border-[#15172B] bg-white shadow-[4px_4px_0_#15172B] print:shadow-none">
          <Image
            src="/donyu/dashboard.webp"
            alt="先生用のページの見本。上に、コードを入れた人・使った人・解いた問題の数。まんなかに、課題ごとの「まだ・とちゅう・できた」の人数。下に、生徒ごとの記録がならんでいる"
            width={1200}
            height={1293}
            sizes="(max-width: 700px) 100vw, 640px"
            className="mx-auto block h-auto w-full max-w-[640px]"
          />
          <figcaption className="border-t-[1.5px] border-[#15172B] px-4 py-2 text-[12.5px] leading-relaxed text-[#3A3D55]">先生用のページの見本（作りものの名前と記録です）</figcaption>
        </figure>
        <p className="m-0 mt-3 text-[13px] leading-[1.8] text-[#3A3D55]">
          教室・学校の名前が入った「生徒のページ」には、料金の案内は出ません。保護者の方へのご案内は、
          <Link href={PLUS.parentPath} className="font-bold text-[#1533B8] underline underline-offset-2">
            保護者の方のページ
          </Link>
          にあります。
        </p>
      </Sec>

      {/* 3. 料金 */}
      <Sec id="ryokin" tag="3 ／ 料金" title={`${PLAN_NAME}の料金（税込・月払い）`} lead="お支払いは、学校・教室からです。生徒さん・保護者の方への請求はありません。先生は無料です。">
        <div className="overflow-hidden rounded-[18px] border-[1.5px] border-[#15172B] bg-white">
          <table className="w-full border-collapse text-left text-[13px] sm:text-[14px]">
            <thead>
              <tr className="bg-[#15172B] text-white">
                <th className="px-3 py-2.5 font-black sm:px-4">席の種類</th>
                <th className="whitespace-nowrap px-3 py-2.5 font-black sm:px-4">1人・1か月</th>
                <th className="px-3 py-2.5 font-black sm:px-4">こんな生徒さんに</th>
              </tr>
            </thead>
            <tbody>
              {SEAT_KEYS.map((k) => (
                <tr key={k} className="border-t border-[#D5D8E6]">
                  <td className="px-3 py-3 font-black sm:px-4">{SEATS[k].name}</td>
                  <td className="whitespace-nowrap px-3 py-3 font-black tabular-nums text-[#1533B8] sm:px-4">{yen(SEATS[k].price)}</td>
                  <td className="px-3 py-3 leading-relaxed text-[#3A3D55] sm:px-4">{SEATS[k].who}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ul className="m-0 mt-4 grid list-none gap-2 p-0 sm:grid-cols-3">
          {EXAMPLES.map((x) => (
            <li key={x.who} className="rounded-[14px] border-[1.5px] border-[#15172B] bg-[#FFF8D6] p-3">
              <p className="m-0 text-[12.5px] font-bold leading-snug text-[#3A3D55]">{x.who}</p>
              <p className="m-0 mt-1 text-[20px] font-black tabular-nums">月 {yen(monthlyPrice(x.seats))}</p>
            </li>
          ))}
        </ul>
        <ul className="m-0 mt-4 grid list-disc gap-1 pl-5 text-[13.5px] leading-[1.8] text-[#3A3D55]">
          <li>どの席にも、生徒さんの「{PLUS.full}」がつきます。</li>
          <li>{TRIAL_LINE}の無料お試しは、お支払いの登録が要りません。期限のあとに、自動で請求することもありません。</li>
          <li>お支払いはクレジットカードです。請求書でのお支払いが必要なときは、お申し込みの前に、下のフォームでご相談ください。</li>
          <li>1か月ごとの月払いで、次のお支払い日の前日までなら、いつでもやめられます（日割りの返金はありません）。</li>
        </ul>
        <p className="m-0 mt-2 flex flex-wrap gap-x-5">
          <Link href="/juku/mitsumori" className={textLink}>
            席の数と開始日で、お見積もりを出す →
          </Link>
          {/* 2027-01-02：受験の学年むけの「コースの席」で、何ができるか */}
          <Link href={SEKI_HREF} className={textLink}>
            {SEATS.course.name}で、できること →
          </Link>
        </p>
      </Sec>

      {/* 4. はじめ方 */}
      <Sec id="nagare" tag="4 ／ はじめ方" title="名簿もインストールも、要りません" lead="招待コードを配るだけで始まります。">
        <ol className="m-0 grid list-none gap-2.5 p-0">
          {FLOW.map((f, i) => (
            <li key={f.title} className="flex gap-3 break-inside-avoid rounded-[14px] border-[1.5px] border-[#15172B] bg-white p-3.5">
              <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-[#1533B8] text-[14px] font-black text-white">{i + 1}</span>
              <div>
                <p className="m-0 text-[15px] font-black">
                  {f.title}
                  <span className="ml-2 rounded-full bg-[#F1F0EA] px-2 py-0.5 text-[11px] font-bold text-[#3A3D55]">{f.who}</span>
                </p>
                <p className="m-0 mt-1 text-[13.5px] leading-[1.8] text-[#3A3D55]">{f.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Sec>

      {/* 5. 先に確かめること */}
      <Sec id="kakunin" tag="5 ／ 先に確かめること" title="端末・登録・記録の見え方" lead="チェックをつけながら読めます（チェックは保存されず、どこにも送られません）。">
        <CheckList groups={CHECK_GROUPS} />
      </Sec>

      {/* 6. 学校で使うとき */}
      <Sec id="gakko" tag="6 ／ 大事なこと" title="学校で使うとき">
        <div className="rounded-[18px] border-[1.5px] border-[#15172B] bg-[#F7F6F1] p-4 sm:p-5">
          <ul className="m-0 grid list-disc gap-1.5 pl-5 text-[14px] leading-[1.85]">
            {SCHOOL_NOTES.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <p className="m-0 mt-3 text-[12.5px] leading-[1.8] text-[#3A3D55]">
            出席の扱いの考え方は、次の通知に書かれています：
            <a href={MEXT_NOTICE.url} target="_blank" rel="noopener noreferrer" className="font-bold text-[#1533B8] underline underline-offset-2">
              {MEXT_NOTICE.label}
            </a>
          </p>
          <p className="m-0 mt-1">
            <Link href="/learn/sensei/oshirase" className={textLink}>
              保護者向けのお知らせのひな形を開く →
            </Link>
          </p>
        </div>
      </Sec>

      {/* 7. 場ごとの使い方 */}
      <Sec id="ba" tag="7 ／ 場ごとの使い方" title="学校・支援の場・放課後の教室で">
        <div className="grid gap-3 sm:grid-cols-3">
          {PLACES.map((g) => (
            <div key={g.key} className={`${card} break-inside-avoid`}>
              <p className="m-0 text-[12px] font-black text-[#1533B8]">{g.tab}</p>
              <h3 className="m-0 mt-1 text-[16px] font-black leading-snug">{g.title}</h3>
              <ul className="m-0 mt-2 grid list-disc gap-1.5 pl-5 text-[13px] leading-[1.8] text-[#3A3D55]">
                {g.can.slice(0, 3).map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-4 rounded-[18px] border-[1.5px] border-[#15172B] bg-white p-4 sm:p-5">
          <h3 className="m-0 text-[16px] font-black">自治体・学習支援の教室の方へ</h3>
          <ul className="m-0 mt-2 grid list-disc gap-1.5 pl-5 text-[13.5px] leading-[1.8] text-[#3A3D55]">
            {JICHITAI.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
        <p className="m-0 mt-3 flex flex-wrap gap-x-5">
          <Link href="/donyu#shiryo" className={textLink}>
            検討に使える資料（PDF・見本）を見る →
          </Link>
          <Link href={SHIRYO_HREF} className={textLink}>
            資料・しおりの一覧 →
          </Link>
        </p>
      </Sec>

      {/* 8. よくある質問 */}
      <Sec id="shitsumon" tag="8 ／ よくある質問" title="よくある質問">
        <div className="rounded-[18px] border-[1.5px] border-[#15172B] bg-white px-4">
          {faq.map((f) => (
            <details key={f.q} className="group border-b border-[#D5D8E6] last:border-b-0">
              <summary className="flex min-h-[52px] cursor-pointer list-none items-center justify-between gap-3 py-2 text-[15px] font-black">
                {f.q}
                <span aria-hidden="true" className="flex-none text-[18px] text-[#1533B8] group-open:rotate-45">
                  ＋
                </span>
              </summary>
              <p className="m-0 pb-3 text-[14px] leading-relaxed text-[#3A3D55]">{f.a}</p>
            </details>
          ))}
        </div>
        <p className="m-0 mt-2">
          <Link href="/donyu#shitsumon" className={textLink}>
            ほかの質問を見る（導入のご案内）→
          </Link>
        </p>
      </Sec>

      {/* 9. 申し込み・相談 */}
      <section id="moushikomi" aria-labelledby="moushikomi-h" className="mx-auto max-w-4xl scroll-mt-4 px-4 pb-10">
        <div className="break-inside-avoid rounded-[22px] border-[1.5px] border-[#15172B] bg-[#FFE45C] p-4 sm:p-7 print:bg-white">
          <p className={eyebrow}>9 ／ 申し込む・相談する</p>
          <h2 id="moushikomi-h" className="m-0 mt-1 text-[23px] font-black leading-snug sm:text-[27px]">
            無料お試しの申し込み・導入のご相談
          </h2>
          <p className="m-0 mt-2 max-w-3xl text-[14.5px] leading-relaxed">
            {TRIAL_LINE}、すべての機能を無料でお試しいただけます。1クラス分で試したい、資料がほしい、請求書でのお支払いについて相談したい、というときも、このフォームからどうぞ。先生・運営の方からのご連絡を受けつけています。
          </p>
          <div className="mt-4 print:hidden">
            <DonyuForm firstKind="school" form="gakko" />
          </div>
          <p className="m-0 mt-4 text-[13.5px] leading-relaxed">
            メールでも受けつけています：
            <a href="mailto:pr@bluespring.co.jp?subject=%E3%82%A2%E3%82%AA%E3%83%8F%E3%83%ABOS%20%E5%AD%A6%E6%A0%A1%E3%81%A7%E3%81%AE%E5%B0%8E%E5%85%A5%E3%81%AE%E7%9B%B8%E8%AB%87" className="font-black text-[#15172B] underline underline-offset-2">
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
          <Link href="/donyu" className="underline">
            導入のご案内
          </Link>{" "}
          ／{" "}
          <Link href="/learn/sensei" className="underline">
            先生のためのページ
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
