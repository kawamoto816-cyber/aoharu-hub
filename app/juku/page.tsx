import type { Metadata } from "next";
import Link from "next/link";
import { PlusForSeats } from "@/components/donyu/PlusForSeats";
import { COURSE_NAME, COURSE_TOTAL, SOGO_TOTAL } from "@/lib/juku/course";
import { SEKI_HREF, SHIRYO_HREF } from "@/lib/juku/hrefs";
import { KOKO_NAME, KOKO_TOTAL } from "@/lib/juku/koko-course";
import { KYOTSU_NAME, KYOTSU_TOTAL } from "@/lib/juku/kyotsu-course";
import { KOU_ON } from "@/lib/juku/kou";
import {
  BOTH_SAVING,
  monthlyPrice,
  PLAN_NAME,
  SEAT_KEYS,
  SEATS,
  seatsLabel,
  yen,
  type SeatCount,
} from "@/lib/team-pass/pricing";

// /juku：塾・教室向けのご案内（2026-11-24 代表の方針で作り直し）。
// いちばんの売りは ①小1〜高3・5教科の全単元（図解の授業・単元模試・さかのぼり）と ②先生用ダッシュボード。推薦対策（添削・面接練習）も残す。
// 料金は月払いの「教室版」。席は4種類（教科 480円・総合型選抜 880円・両方 980円・コース 1,980円。lib/team-pass/pricing.ts。
//   はじめの3つは 2026-12-27 の判断。コースの席は 2027-01-02 の判断（案B。総合型選抜・推薦対策コースを、先生のしくみごと使う席）。
// 言い方の決まり：教科の教材は、だれでも無料。料金は、先生のしくみ・コースとして使えること・導入の相談の分（教材の代金と書かない）。
// 申し込みは /juku/moushikomi（開くまではメールで受ける。lib/team-pass/monthly.ts の isMonthlyOpen）。
// 単元の数は lib/school の地図の数（小272・中185・高391＝848。2026-11-24 に数えた）。地図を増やしたら、ここの数字も直す。

export const metadata: Metadata = {
  title:
    "塾・教室向け｜5教科の全単元と、生徒の学習が一覧で見える先生用ダッシュボード｜アオハルOS",
  description:
    "小学校から高校まで5教科・848単元の図解の授業と単元模試、公立高校入試・共通テストの模試と過去問、志望理由書・小論文の添削と面接練習。招待コードを配るだけで、生徒ごとの利用状況が先生用のページで見られます。生徒1人 月480円から（税込・1人から・先生は無料）。30日間の無料お試しができます。",
  alternates: { canonical: "https://app.bluespring.co.jp/juku" },
};

/** 「下書きを先生に見せる」（lib/juku/kou.ts）を公開したあとだけ足す、ただし書き（公開の前は、空） */
const KOU_NOTE = KOU_ON ? "（生徒さんが自分で「先生に見せる」を押した下書きは、コースの名簿で読めます。教室での設定と、保護者の方の同意が要ります）" : "";

const STAGES: { name: string; units: number; subjects: string }[] = [
  { name: "小学校", units: 272, subjects: "国語・算数・理科・社会・英語" },
  { name: "中学校", units: 185, subjects: "国語・数学・英語・理科・社会" },
  {
    name: "高校",
    units: 391,
    subjects: "国語・数学・英語・理科・地理歴史・公民・情報",
  },
];

const UNIT_PARTS: { t: string; d: string }[] = [
  {
    t: "止まる授業（ちょっと待った授業）",
    d: "先生役と生徒役のかけ合いを、音声と図で聞く授業。大事なところで止まって、問いに答えてから先へ進みます。1本10分以内です。",
  },
  {
    t: "図解の授業",
    d: "「なぜそうなるか」を、図と短い文で。848単元すべてにあります。",
  },
  {
    t: "覚える・鍛える",
    d: "カードやドリルで、その単元の用語と解き方を身につけます。",
  },
  {
    t: "単元模試",
    d: "単元ごとの小さなテスト。どこまで分かったかが点で出ます。",
  },
  {
    t: "さかのぼり",
    d: "つまずいたら、前の学年のどの単元にもどればよいかを探します。",
  },
];

// 登録なしで最後まで開ける、授業の見本
const SAMPLES: { tag: string; t: string; d: string; href: string }[] = [
  {
    tag: "止まる授業",
    t: "中2 数学「一次関数」",
    d: "音声と図で進み、とちゅうで止まって問いが出ます。",
    href: "/learn/jugyo/j-math-2-ichiji-kansu",
  },
  {
    tag: "止まる授業",
    t: "中3 英語「現在完了」",
    d: "「ずっと〜している」を、過去形とくらべて。",
    href: "/learn/jugyo/j-en-3-kanryo",
  },
  {
    tag: "止まる授業",
    t: "中2 理科「電流と電圧」",
    d: "回路の図を見ながら、電流と電圧のちがいを。",
    href: "/learn/jugyo/j-sci-2-denryu",
  },
  {
    tag: "図解の授業",
    t: "中2 数学「一次関数」",
    d: "同じ単元を、図と短い文で読む授業。",
    href: "/learn/lecture/j-math-2-ichiji-kansu",
  },
  {
    tag: "単元模試",
    t: "中2 数学「一次関数」",
    d: "単元ごとの小さなテスト。その場で点が出ます。",
    href: "/learn/moshi/j-math-2-ichiji-kansu",
  },
];

const DEMO: {
  name: string;
  last: string;
  quiet?: boolean;
  tensaku: string;
  mensetsu: string;
  solved: string;
  rate: string;
  moshi: string;
}[] = [
  {
    name: "たなか",
    last: "11/24（今日）",
    tensaku: "6回",
    mensetsu: "2回",
    solved: "180問・9単元",
    rate: "78%",
    moshi: "3回",
  },
  {
    name: "ゆうき",
    last: "11/23（1日前）",
    tensaku: "3回",
    mensetsu: "1回",
    solved: "96問・5単元",
    rate: "64%",
    moshi: "1回",
  },
  {
    name: "さとう",
    last: "11/12（12日前）",
    quiet: true,
    tensaku: "1回",
    mensetsu: "0回",
    solved: "20問・2単元",
    rate: "55%",
    moshi: "0回",
  },
];

const DEMO_UNITS: string[][] = [
  ["一次関数（中2 数学）", "11/24", "36問", "81%", "2回", "85%"],
  ["連立方程式（中2 数学）", "11/22", "25問", "52%", "1回", "60%"],
  ["現在完了（中3 英語）", "11/20", "40問", "78%", "—", "—"],
];

const PRICE_LINE = SEAT_KEYS.map((k) => `${SEATS[k].name} 月${yen(SEATS[k].price)}`).join("・");

/** 料金の例（金額は pricing.ts から計算する） */
const EXAMPLES: SeatCount[] = [
  { kyoka: 5, sogo: 0, both: 0, course: 0 },
  { kyoka: 0, sogo: 3, both: 0, course: 0 },
  { kyoka: 6, sogo: 0, both: 2, course: 0 },
  { kyoka: 6, sogo: 0, both: 0, course: 2 },
  { kyoka: 20, sogo: 0, both: 5, course: 0 },
];

const FAQ: { q: string; a: string }[] = [
  {
    q: "まず試してから決めたい",
    a: `生徒10人＋先生1人で、30日間、すべての機能（${SEATS.course.name}と同じ中身）を無料でお試しいただけます。pr@bluespring.co.jp に「試す」とメールをお送りいただくか、「導入のご案内」のページのフォームからお申し込みください。招待コードと先生用のページをお送りします。お支払いの登録は要らず、期限後の請求もありません。`,
  },
  {
    q: "生徒の名簿を出す必要はありますか？",
    a: "ありません。生徒さんは自分のメールアドレスで無料登録し、招待コードを入れるだけです。先生用のページに出るのは、生徒さんが自分で決めた名前と、回数・正解の割合・模試の得点・日付だけです。",
  },
  {
    q: "先生用のページには、何が出ますか？",
    a: `コードを入れた生徒さんごとに、最後に使った日、添削・面接練習の回数、解いた問題の数と正解の割合、単元模試の回数が出ます。回数は、7日間・30日間・90日間・全期間から選べます。名前を押すと、単元ごとの内訳（解いた数・正解の割合・単元模試と模試の得点）も見られます。課題を出すと、課題ごとに「できた・とちゅう・まだ」の生徒さんも出ます。本契約では、席の種類によって出る記録が決まります（教科の席は教科の記録、総合型選抜の席は添削・面接練習の記録、両方の席はどちらも）。書いた文章の中身やメールアドレスは出ません${KOU_NOTE}。`,
  },
  {
    q: "学年のちがう生徒が、同じ教室にいます",
    a: "生徒さんは、それぞれ自分の学年・単元をえらんで進めます。小学生から高校生まで、同じ招待コードで使えます。",
  },
  {
    q: "生徒が1〜2人でも、申し込めますか？",
    a: `はい。席の数は、合わせて1人からお申し込みいただけます。料金は生徒1人あたり、${PRICE_LINE}（税込）で、人数が少なくても同じです。あとから席を増やすことも、減らすことも、種類を変えることもできます（料金は次のお支払い日から変わります）。`,
  },
  {
    q: "席の種類は、どう選べばよいですか？",
    a: "教科の学習に使う生徒さんは「教科の席」、総合型選抜・学校推薦型選抜の準備をする生徒さんは「総合型選抜の席」、両方をする生徒さんは「両方の席」です。だれがどの席かは、先生用のページで、いつでも変えられます。席の数を変えるときは、契約のページから手続きします。",
  },
  {
    q: "教科は無料なのに、なぜ料金がかかるのですか？",
    a: "教材は、塾の生徒さんも、ほかの人と同じものを無料で使います（一部の機能は有料）。料金は、先生が生徒をまとめて見る・課題を出す・保護者に伝えるためのしくみと、コースのしおり、導入のご相談の分です。",
  },
  {
    q: "無料のまま、塾で使ってもよいですか？",
    a: "はい。授業でプリントを配る、教室の画面に映す、リンクを配ることは、無料でできます（出典を書いてください）。生徒さんの進み具合を先生のページで見たいとき、課題を出したいとき、教室のコースとして組みたいときに、教室版をお使いください。",
  },
  {
    q: "保護者の方から「家でも無料で使えるのでは」と聞かれたら？",
    a: "教材は、ご家庭でも同じものを使えます。教室では、先生が学習の計画を立て、進み具合を確かめ、声をかけます。その説明に使える「保護者へのご案内のひな形」を、コースのしおりに入れています。",
  },
  {
    q: "お試しのあと、自動で本契約になりますか？",
    a: "なりません。お試しは30日で終わり、請求もありません。続けて使いたいときに、あらためて本契約をお申し込みください。",
  },
  {
    q: "お支払いはいつですか？",
    a: "本契約の開始日と、その後の毎月同じ日です。本契約は1か月ごとに自動で続き、次のお支払い日の前日までにご連絡いただければ、いつでもやめられます。",
  },
  {
    q: "2027年3月末までの1回払いのプランを申し込んでいます",
    a: "招待コードは、そのまま2027年3月31日までお使いいただけます。1回払いのプランの新しいお申し込みは、受け付けを終わりました。",
  },
];

const sec = "mx-auto max-w-3xl px-4 pb-12";
const h2 = "text-[22px] font-black leading-snug";
const lead = "mt-2 text-[14px] leading-relaxed text-[#3A3D55]";
const cardCls = "rounded-2xl border border-[#15172B]/20 bg-white p-4";

export default function JukuPage() {
  const total = STAGES.reduce((a, s) => a + s.units, 0);
  return (
    <main className="flex-1 bg-[#FBF8EE] text-[#15172B]">
      <section className="mx-auto max-w-3xl px-4 pb-10 pt-12 sm:pt-16">
        <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">
          アオハルOS ／ 塾・教室の先生へ
        </p>
        <h1 className="mt-2 text-[27px] font-black leading-tight sm:text-[34px]">
          5教科の全単元と、
          <br />
          生徒ひとりひとりの進み具合を、
          <br className="sm:hidden" />
          1つのしくみで。
        </h1>
        <p className="mt-4 text-[14.5px] leading-relaxed text-[#3A3D55]">
          アオハルOSは、小学校から高校までの学びなおし、模試と過去問、推薦・総合型の対策を1つにまとめた「学びのOS」です。先生お一人や少ない人数の教室でも、教材づくりと進み具合の確認に追われずに、生徒と向き合う時間をふやせるように作りました。
        </p>
        <ul className="m-0 mt-5 grid list-none grid-cols-3 gap-2 p-0">
          {[
            { n: `${total}`, u: "単元", d: "小1〜高3の図解の授業" },
            { n: "5", u: "教科", d: "国・数・英・理・社（高校は情報も）" },
            { n: "1", u: "画面", d: "生徒の利用状況を一覧で" },
          ].map((x) => (
            <li
              key={x.u}
              className="rounded-[14px] border-[1.5px] border-[#15172B] bg-white p-3 text-center shadow-[3px_3px_0_#15172B]"
            >
              <p className="m-0 text-[26px] font-black leading-none tabular-nums sm:text-[32px]">
                {x.n}
                <span className="text-[13px]">{x.u}</span>
              </p>
              <p className="m-0 mt-1 text-[11.5px] font-bold leading-snug text-[#3A3D55]">
                {x.d}
              </p>
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap gap-2">
          <a
            href="#ryokin"
            className="inline-flex min-h-[48px] items-center rounded-[12px] border-[1.5px] border-[#15172B] bg-[#1533B8] px-5 text-[14px] font-black text-white no-underline"
          >
            料金とお申し込み
          </a>
          <a
            href="#otameshi"
            className="inline-flex min-h-[48px] items-center rounded-[12px] border-[1.5px] border-[#15172B] bg-[#FFE45C] px-5 text-[14px] font-black text-[#15172B] no-underline"
          >
            まず無料でためす（30日）
          </a>
        </div>
        <p className="m-0 mt-3 text-[13px] leading-relaxed text-[#3A3D55]">
          学校・サポート校・学童の方や、無料とのちがい・導入の流れ・確かめることを1ページで見たい方は、
          <Link href="/donyu" className="font-bold text-[#1533B8] underline underline-offset-2">
            導入のご案内
          </Link>
          へ。ご案内（PDF）・コースのしおり・配るものは、
          <Link href={SHIRYO_HREF} className="font-bold text-[#1533B8] underline underline-offset-2">
            資料・しおりの一覧
          </Link>
          にまとめています。
        </p>
      </section>

      <section className={sec}>
        <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">
          1. 5教科・全単元
        </p>
        <h2 className={h2}>教材を作らなくても、全員が自分の単元を進められる</h2>
        <p className={lead}>
          学校の教科書の章立てに沿って、小学校から高校までの{total}
          単元をそろえています。学年のちがう生徒さんが同じ教室にいても、それぞれが自分の単元をえらんで進められます。
        </p>
        <div className="mt-4 overflow-x-auto rounded-2xl border-[1.5px] border-[#15172B] bg-white">
          <table className="w-full min-w-[420px] border-collapse text-left text-[13.5px]">
            <thead>
              <tr className="border-b-[1.5px] border-[#15172B] text-[12px]">
                <th className="px-3 py-2">学校</th>
                <th className="px-3 py-2">単元の数</th>
                <th className="px-3 py-2">教科</th>
              </tr>
            </thead>
            <tbody>
              {STAGES.map((s) => (
                <tr
                  key={s.name}
                  className="border-b border-[#E4E2D8] last:border-0"
                >
                  <td className="whitespace-nowrap px-3 py-2 font-black">
                    {s.name}
                  </td>
                  <td className="whitespace-nowrap px-3 py-2 tabular-nums">
                    {s.units}単元
                  </td>
                  <td className="px-3 py-2">{s.subjects}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {UNIT_PARTS.map((p) => (
            <div key={p.t} className={cardCls}>
              <p className="m-0 text-[14px] font-black">{p.t}</p>
              <p className="mb-0 mt-1 text-[13px] leading-relaxed text-[#3A3D55]">
                {p.d}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-5 rounded-2xl border-[1.5px] border-[#15172B] bg-[#FFF8E1] p-4">
          <p className="m-0 text-[16px] font-black">
            授業の見本を見る（登録なしで開けます）
          </p>
          <p className="mb-0 mt-1 text-[13px] leading-relaxed text-[#3A3D55]">
            生徒さんが見るのと同じ画面です。止まる授業（サイトでの名前は「ちょっと待った授業」）は音声が出ますので、音の出せる場所でお開きください。
          </p>
          <ul className="m-0 mt-3 grid list-none gap-2 p-0 sm:grid-cols-2">
            {SAMPLES.map((x) => (
              <li key={x.href}>
                <Link
                  href={x.href}
                  className="block h-full rounded-xl border border-[#15172B]/25 bg-white p-3 text-[#15172B] no-underline"
                >
                  <span className="text-[11.5px] font-black text-[#1533B8]">
                    {x.tag}
                  </span>
                  <span className="block text-[14.5px] font-black">
                    {x.t} →
                  </span>
                  <span className="mt-0.5 block text-[12.5px] leading-relaxed text-[#3A3D55]">
                    {x.d}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="m-0 mt-2 flex flex-wrap gap-x-5">
            <Link
              href="/learn/jugyo"
              className="inline-flex min-h-[44px] items-center text-[13.5px] font-black text-[#1533B8]"
            >
              止まる授業の一覧 →
            </Link>
            <Link
              href="/learn/school"
              className="inline-flex min-h-[44px] items-center text-[13.5px] font-black text-[#1533B8]"
            >
              全単元の一覧（教科の地図） →
            </Link>
            <a
              href="/docs/aoharu-os-juku-slides.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center text-[13.5px] font-black text-[#1533B8]"
            >
              画面つきのご案内スライド（PDF・8ページ） →
            </a>
          </p>
        </div>
      </section>

      <section className={sec}>
        <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">
          2. 先生用ダッシュボード
        </p>
        <h2 className={h2}>「あの子、最近やっているかな」が、開けば分かる</h2>
        <p className={lead}>
          招待コードごとに、先生用のページを1つお渡しします。だれが・いつ・どれだけ使ったかが一覧で見られ、7日以上使っていない生徒さんは、声をかける相手として上に出ます。単元と期限を決めて「課題」を出すと、だれができたかも一覧で分かります。名前を押すと、その生徒さんが「どの単元を・何問解いて・どれだけ正解したか」と、単元模試・模試の得点まで見られます。
        </p>
        <div className="mt-4 overflow-hidden rounded-2xl border-[1.5px] border-[#15172B] bg-white shadow-[4px_4px_0_#1533B8]">
          <p className="m-0 flex flex-wrap justify-between gap-x-3 bg-[#15172B] px-3 py-2 text-[12px] font-black text-white">
            <span>○○学習塾　学習ダッシュボード（見本）</span>
            <span>30日間・コードを入れた人 8 / 11人</span>
          </p>
          <p className="m-0 border-b border-[#E4E2D8] bg-[#FFF8E1] px-3 py-2 text-[13px]">
            声をかけたい人（7日以上、使っていない）：
            <b className="text-[#B42318]">さとう</b>
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[620px] border-collapse text-left text-[13px]">
              <thead>
                <tr className="border-b-[1.5px] border-[#15172B] text-[11.5px]">
                  {[
                    "名前",
                    "最後に使った日",
                    "添削",
                    "面接練習",
                    "解いた問題",
                    "正解の割合",
                    "単元模試",
                  ].map((t) => (
                    <th key={t} className="whitespace-nowrap px-2.5 py-2">
                      {t}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {DEMO.map((r) => (
                  <tr
                    key={r.name}
                    className="border-b border-[#E4E2D8] last:border-0"
                  >
                    <td className="whitespace-nowrap px-2.5 py-2 font-black">
                      {r.name}
                    </td>
                    <td
                      className={`whitespace-nowrap px-2.5 py-2 ${r.quiet ? "font-black text-[#B42318]" : ""}`}
                    >
                      {r.last}
                    </td>
                    {[
                      r.tensaku,
                      r.mensetsu,
                      r.solved,
                      r.rate,
                      r.moshi,
                    ].map((v, i) => (
                      <td
                        key={i}
                        className="whitespace-nowrap px-2.5 py-2 tabular-nums"
                      >
                        {v}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="mt-3 overflow-hidden rounded-2xl border-[1.5px] border-[#15172B] bg-white">
          <p className="m-0 bg-[#15172B] px-3 py-2 text-[12px] font-black text-white">
            たなか さんの学習（見本）
          </p>
          <p className="m-0 border-b border-[#E4E2D8] bg-[#FFF8E1] px-3 py-2 text-[13px]">
            いっしょに見直したい単元：
            <b className="text-[#B42318]">連立方程式（52%）</b>
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] border-collapse text-left text-[13px]">
              <thead>
                <tr className="border-b-[1.5px] border-[#15172B] text-[11.5px]">
                  {[
                    "単元",
                    "最後にやった日",
                    "解いた問題",
                    "正解の割合",
                    "単元模試",
                    "最高点",
                  ].map((t) => (
                    <th key={t} className="whitespace-nowrap px-2.5 py-2">
                      {t}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {DEMO_UNITS.map((r) => (
                  <tr
                    key={r[0]}
                    className="border-b border-[#E4E2D8] last:border-0"
                  >
                    {r.map((v, i) => (
                      <td
                        key={i}
                        className={`whitespace-nowrap px-2.5 py-2 tabular-nums ${i === 0 ? "font-black" : ""} ${i === 3 && v === "52%" ? "font-black text-[#B42318]" : ""}`}
                      >
                        {v}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <p className="mt-2 text-[12px] leading-relaxed text-[#5A5D73]">
          上は見本で、名前と数字は説明のためのものです。実際のページに出るのは、生徒さんか先生が決めた名前と、回数・正解の割合・模試の得点・日付だけです。書いた文章の中身やメールアドレスは出ません{KOU_NOTE}。
        </p>
        <ul className="m-0 mt-4 grid list-none gap-2 p-0 sm:grid-cols-2">
          {[
            [
              "課題（今週の単元）",
              "単元と期限を決めて出すと、生徒さんのページのいちばん上に出ます。単元模試などの記録から、「できた・とちゅう・まだ」が自動で分かれます。",
            ],
            [
              "画面で解く確認テスト",
              "単元をえらんで課題として出すと、1つの単元につき4問のテストが生徒さんに届きます。採点は自動で、点が先生用のページに集まります。",
            ],
            [
              "月ごとの学習レポート",
              "学習した日・学んだ単元・理解度の目安・課題と確認テストを、塾名入りの1枚の図にまとめます。1人ずつでも、まとめてでも印刷して、保護者の方にわたせます。",
              "/juku/report?mihon=1",
            ],
            [
              "クラス分けと、先生ごとのURL",
              "クラスごとに、名簿・課題・レポートをしぼれます。先生用のページのURLは、先生ごとに分けて出せて、いつでも止める・作り直すことができます。",
            ],
            [
              "保護者への報告文の下書き",
              "期間を選ぶと、取り組んだ回数や正解の割合から、報告文の下書きができます。先生が直して、コピーして使います。",
            ],
            [
              "表を保存（CSV）",
              "生徒さんの一覧を、Excel で開ける形で保存できます。面談の準備や記録に使えます。",
            ],
            [
              "印刷して配れる1枚",
              "先生向けの「面接練習のはじめ方」と、生徒さん向けの「添削と面接練習の使い方」を用意しています。",
            ],
          ].map(([t, d, href]) => (
            <li
              key={t}
              className="rounded-xl border-[1.5px] border-[#15172B] bg-white p-3.5"
            >
              <b className="block text-[14.5px] font-black">{t}</b>
              <span className="mt-1 block text-[13px] leading-relaxed text-[#3A3D55]">
                {d}
              </span>
              {href && (
                <Link
                  href={href}
                  className="mt-1 inline-flex min-h-[44px] items-center text-[13.5px] font-black text-[#1533B8] underline underline-offset-2"
                >
                  見本を見る →
                </Link>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section className={sec}>
        <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">
          3. 模試と過去問
        </p>
        <h2 className={h2}>先に本番を解いて、足りない単元だけをうめる</h2>
        <p className={lead}>
          模試や過去問の結果から、落とした点を単元に分け、どこまでさかのぼればよいかを出します。生徒さんが「次に何をすればよいか」で迷いません。
        </p>
        <div className="mt-4 grid gap-2 sm:grid-cols-3">
          {[
            {
              t: "公立高校入試",
              d: "5教科の模試（第1回〜第6回）と、本物の過去問チャレンジ（いまは東京都 令和8年度）。",
              href: "/learn/koko-moshi",
            },
            {
              t: "共通テスト",
              d: "科目ごとの模試と、令和6〜8年度の過去問を自動採点。",
              href: "/learn/kyotsu-moshi",
            },
            {
              t: "大学別",
              d: "出題形式に寄せた大学別模試と、2次試験の過去問チャレンジ（いまは京都大学 2026年度）。",
              href: "/learn/daigaku-moshi",
            },
          ].map((x) => (
            <Link
              key={x.t}
              href={x.href}
              className={`${cardCls} text-[#15172B] no-underline`}
            >
              <p className="m-0 text-[14px] font-black">{x.t} →</p>
              <p className="mb-0 mt-1 text-[13px] leading-relaxed text-[#3A3D55]">
                {x.d}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section className={sec}>
        <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">
          4. 推薦・総合型の対策
        </p>
        <h2 className={h2}>添削の「最初の1往復」と、面接の練習相手</h2>
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          <div className={cardCls}>
            <p className="m-0 text-[14px] font-black">
              志望理由書・小論文の添削
            </p>
            <p className="mb-0 mt-1 text-[13px] leading-relaxed text-[#3A3D55]">
              文章を貼ると、100点満点の点数と直す場所が返ってきます。書き直すたびに何度でも。生徒さんが自分で直してから持ってくるので、先生は仕上げの指導に時間を使えます。
            </p>
          </div>
          <div className={cardCls}>
            <p className="m-0 text-[14px] font-black">面接練習</p>
            <p className="mb-0 mt-1 text-[13px] leading-relaxed text-[#3A3D55]">
              志望校の求める人物像を読みこんだAIの面接官と、本番の形式で練習できます。夜でも、何回でも。
            </p>
          </div>
        </div>
        <Link
          href="/juku/shindan"
          className="mt-3 flex min-h-[52px] items-center justify-center rounded-[14px] border-[1.5px] border-[#1533B8] bg-[#E6EAFB] px-4 text-center text-sm font-black text-[#1533B8] no-underline"
        >
          無料：生徒の志望理由書を10人分まとめて診断する →
        </Link>
      </section>

      {/* 2026-12-25：塾がほしいのは「メニューに載せられるコース」。進め方をまとめた /juku/course への入口 */}
      <section className={sec}>
        <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">
          5. コースのしおり
        </p>
        <h2 className={h2}>教室のコースとして、そのまま始められる</h2>
        <p className={lead}>
          回ごとにすること、先生が見ること、保護者へのご案内のひな形をまとめた「コースのしおり」を用意しています。回数や名前は、教室に合わせて変えてお使いください。
        </p>
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          <Link
            href="/juku/course/sogo"
            className={`${cardCls} block text-[#15172B] no-underline`}
          >
            <span className="block text-[14px] font-black">
              {COURSE_NAME}（幹{SOGO_TOTAL}回＋枝{COURSE_TOTAL - SOGO_TOTAL}回） →
            </span>
            <span className="mt-1 block text-[13px] leading-relaxed text-[#3A3D55]">
              自分を知る → 進路を決める → 書く → 話す。11のAIとカードを、回ごとにならべています。推薦・活動・直前の回は、入試方式に合わせて足します。白紙の生徒さんも、第1回から始められます。
            </span>
          </Link>
          <Link
            href="/juku/course/koko"
            className={`${cardCls} block text-[#15172B] no-underline`}
          >
            <span className="block text-[14px] font-black">
              {KOKO_NAME}（全{KOKO_TOTAL}回） →
            </span>
            <span className="mt-1 block text-[13px] leading-relaxed text-[#3A3D55]">
              いまの点を知る → 落とした単元を直す → 本番の形で解く。5教科の模試・県の型の模試・過去問・単元の授業を、入試の日から逆算してならべています。
            </span>
          </Link>
          <Link
            href="/juku/course/kyotsu"
            className={`${cardCls} block text-[#15172B] no-underline`}
          >
            <span className="block text-[14px] font-black">
              {KYOTSU_NAME}（全{KYOTSU_TOTAL}回） →
            </span>
            <span className="mt-1 block text-[13px] leading-relaxed text-[#3A3D55]">
              いまの点を知る → 落とした単元を直す → 本番の形で解く。共通テストの形の模試・過去問・高校の単元の授業を、試験の日から逆算してならべています。理科と地理歴史・公民は、受ける科目だけを進めます。
            </span>
          </Link>
          <Link
            href="/juku/course/kyoka"
            className={`${cardCls} block text-[#15172B] no-underline`}
          >
            <span className="block text-[14px] font-black">
              教科の個別指導コース →
            </span>
            <span className="mt-1 block text-[13px] leading-relaxed text-[#3A3D55]">
              はじめの確認テストから、ひとりずつの学習計画、定期テストの前、保護者への報告まで。一斉の授業をしない教室に合わせた進め方です。
            </span>
          </Link>
        </div>
        {/* 2026-12-26：生徒が開く画面（/juku/home）の見本 */}
        <p className="mb-0 mt-3 text-[13.5px] leading-relaxed text-[#3A3D55]">
          生徒さんには、生徒用のページを配ります。{COURSE_NAME}は1回分が1ページで、前の回・次の回へ進めます。
        </p>
        <p className="m-0 flex flex-wrap gap-x-5">
          <Link
            href="/juku/home/sogo/1"
            className="inline-flex min-h-[44px] items-center text-[13.5px] font-black text-[#1533B8]"
          >
            生徒の画面の見本（{COURSE_NAME} 第1回） →
          </Link>
          <Link
            href="/juku/home"
            className="inline-flex min-h-[44px] items-center text-[13.5px] font-black text-[#1533B8]"
          >
            生徒のページ（入口） →
          </Link>
        </p>
        {/* 2027-01-02：「コースの席」で何ができるかのページ（/juku/course/seki）と、資料の一覧（/juku/shiryo）への入口 */}
        <div className="mt-3 rounded-2xl border-[1.5px] border-[#15172B] bg-[#EEF1FD] p-4">
          <p className="m-0 text-[15px] font-black leading-snug">
            名簿・先生カード・逆算まで使うなら、「{SEATS.course.name}」
          </p>
          <p className="m-0 mt-1 text-[13px] leading-relaxed text-[#3A3D55]">
            コースの名簿で進み具合を見て、回ごとの先生カードのとおりに確かめます。出願の締切・入試の日からの逆算、先生のチェック、保護者の方にわたす1枚まで使えます。
          </p>
          <p className="m-0 flex flex-wrap gap-x-5">
            <Link
              href={SEKI_HREF}
              className="inline-flex min-h-[44px] items-center text-[13.5px] font-black text-[#1533B8] underline underline-offset-2"
            >
              {SEATS.course.name}で、できること（画面の見本つき） →
            </Link>
            <Link
              href={SHIRYO_HREF}
              className="inline-flex min-h-[44px] items-center text-[13.5px] font-black text-[#1533B8] underline underline-offset-2"
            >
              資料・しおりの一覧 →
            </Link>
          </p>
        </div>
      </section>

      <section className={sec}>
        <h2 className={h2}>はじめ方は、招待コードを配るだけ</h2>
        <ol className="m-0 mt-4 grid list-none gap-2 p-0 sm:grid-cols-3">
          {[
            {
              t: "先生が、コードを配る",
              d: "塾ごとに招待コードを1つお出しします。名簿のご提出は要りません。",
            },
            {
              t: "生徒が、自分のスマホで学ぶ",
              d: "無料登録してコードを入れるだけ。授業のない日も、家で進められます。",
            },
            {
              t: "先生は、一覧で見る",
              d: "先生用のページで、課題を出し、生徒さんごとの進み具合を確かめます。",
            },
          ].map((x, i) => (
            <li key={x.t} className={cardCls}>
              <span className="inline-grid h-7 w-7 place-items-center rounded-full bg-[#1533B8] text-[13px] font-black text-white">
                {i + 1}
              </span>
              <p className="m-0 mt-1.5 text-[14px] font-black">{x.t}</p>
              <p className="mb-0 mt-1 text-[13px] leading-relaxed text-[#3A3D55]">
                {x.d}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section id="ryokin" className={`${sec} scroll-mt-4`}>
        <h2 className={h2}>料金（{PLAN_NAME}）</h2>
        <p className={lead}>
          月払いです。席は{SEAT_KEYS.length}種類で、生徒さんごとに選べます。合わせて1人からお申し込みいただけます。先生は無料です。
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {SEAT_KEYS.map((k) => (
            <div
              key={k}
              className={`rounded-[18px] border-[1.5px] border-[#15172B] p-4 shadow-[4px_4px_0_#15172B] ${k === "both" ? "bg-[#FFE45C]" : "bg-white"}`}
            >
              <p className="m-0 text-[16px] font-black">{SEATS[k].name}</p>
              <p className="m-0 mt-1 text-[12.5px] font-bold">生徒1人あたり</p>
              <p className="m-0 text-[28px] font-black leading-tight">
                月{yen(SEATS[k].price)}
              </p>
              {k === "both" && (
                <p className="m-0 text-[12.5px] font-black text-[#1533B8]">
                  別々に入れるより、月{BOTH_SAVING}円おトク
                </p>
              )}
              {k === "course" && (
                <p className="m-0 text-[12.5px] font-black text-[#1533B8]">
                  両方の席に、コースのしくみを足した席
                </p>
              )}
              <p className="m-0 mt-2 text-[12.5px] leading-relaxed text-[#3A3D55]">
                {SEATS[k].who}
              </p>
              <p className="m-0 mt-2 text-[12.5px] leading-relaxed">
                <b>先生のページに出るもの：</b>
                {SEATS[k].sees}
              </p>
              <p className="m-0 mt-1 text-[12.5px] leading-relaxed">
                <b>生徒さん：</b>
                {SEATS[k].uses}
              </p>
              {k === "course" && (
                <Link
                  href={SEKI_HREF}
                  className="mt-1 inline-flex min-h-[44px] items-center text-[13.5px] font-black text-[#1533B8] underline underline-offset-2"
                >
                  できることを、画面の見本つきで見る →
                </Link>
              )}
            </div>
          ))}
        </div>
        <p className="mt-2 text-xs leading-relaxed text-[#5A5D73]">
          税込・先生1人は無料（両方の席と同じ中身）・いつでも解約できます。受験の学年の生徒さんだけを「{SEATS.course.name}」にする使い方もできます（公立高校対策コース・共通テスト対策コースの回の並び・教材・模試は、教科の席でも使えます）。
        </p>

        {/* どの席にも、アオハル プラスルーム（2027-01-01） */}
        <PlusForSeats className="mt-4" />

        <div className="mt-4 rounded-[18px] border-[1.5px] border-[#15172B] bg-white p-5">
          <p className="m-0 text-[16px] font-black">
            教材は無料。料金は、先生のしくみの分です
          </p>
          <p className="m-0 mt-1 text-[13.5px] leading-relaxed text-[#3A3D55]">
            教科の教材（授業・練習・単元模試・模試・過去問）は、塾の生徒さんも、ご家庭で使う人も、同じものを無料で使えます（一部の機能は有料）。{PLAN_NAME}の料金は、次の3つの分です。
          </p>
          <ul className="m-0 mt-2 list-disc space-y-1 pl-5 text-[13.5px] leading-relaxed">
            <li>
              <b>先生のしくみ</b>
              ：生徒の一覧（クラス分け）、課題と確認テスト、月ごとの学習レポート、保護者への報告文の下書き、表の保存、生徒のページ。
            </li>
            <li>
              <b>コースとして使えること</b>
              ：{COURSE_NAME}（幹{SOGO_TOTAL}回＋枝{COURSE_TOTAL - SOGO_TOTAL}回）・{KOKO_NAME}（全{KOKO_TOTAL}回）・{KYOTSU_NAME}（全{KYOTSU_TOTAL}回）と、教科の個別指導コースのしおりを、教室のコースとしてお使いいただけます。
              {SEATS.course.name}では、回ごとの先生カード（チェック表・聞くこと・声かけ）、コースの名簿、出願日・入試の日からの逆算、先生のチェックまで使えます。
            </li>
            <li>
              <b>導入のご相談</b>
              ：はじめ方の打ち合わせ（オンライン）と、コースの組み立てのご相談。
            </li>
          </ul>
          <p className="m-0 mt-2 text-[12.5px] leading-relaxed text-[#5A5D73]">
            教材の代金ではないので、{PLAN_NAME}をやめたあとも、生徒さんは教科の教材をそのまま無料で使い続けられます（一部の機能は有料）。
          </p>
        </div>

        <div className="mt-5 overflow-hidden rounded-2xl border-[1.5px] border-[#15172B] bg-white">
          <table className="w-full border-collapse text-left text-[14px] tabular-nums">
            <thead>
              <tr className="border-b-[1.5px] border-[#15172B] text-[12px]">
                <th className="px-3 py-2">席の数の例（先生は無料）</th>
                <th className="px-3 py-2">月額（税込）</th>
              </tr>
            </thead>
            <tbody>
              {EXAMPLES.map((c) => (
                <tr
                  key={seatsLabel(c)}
                  className="border-b border-[#E4E2D8] last:border-0"
                >
                  <td className="px-3 py-2 font-black">{seatsLabel(c)}</td>
                  <td className="px-3 py-2">{yen(monthlyPrice(c))}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ul className="m-0 mt-3 list-disc space-y-1 pl-5 text-[13px] leading-relaxed text-[#3A3D55]">
          <li>
            開始日は自由に選べます。お支払いは開始日と、その後の毎月同じ日です（例：1月8日に始めると、毎月8日）。その日がない月は、月末日になります。
          </li>
          <li>
            席を増やすときは、すぐに使えて、料金は次のお支払い日から変わります。減らすとき・席の種類を変えるときも、次のお支払い日からです。
          </li>
          <li>
            だれがどの席かは、先生用のページで、いつでも変えられます。
          </li>
          <li>
            やめるときは、次のお支払い日の前日までにご連絡ください。その後の請求はありません。
          </li>
        </ul>
        <Link
          href="/juku/moushikomi"
          className="mt-4 flex min-h-[52px] items-center justify-center rounded-[14px] bg-[#15172B] px-4 text-center text-[15px] font-black text-white no-underline"
        >
          本契約を申し込む
        </Link>
        <Link
          href="/juku/mitsumori"
          className="mt-2 flex min-h-[52px] items-center justify-center rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-4 text-center text-[15px] font-black text-[#15172B] no-underline"
        >
          お見積もりを出す（席の数と開始日から）
        </Link>
        <a
          href="/docs/aoharu-os-kyoshitsu.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 flex min-h-[48px] items-center justify-center rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-4 text-center text-[14px] font-black text-[#1533B8] no-underline"
        >
          教室版のご案内（PDF・2ページ。印刷して検討に使えます）
        </a>
        <Link
          href={SHIRYO_HREF}
          className="mt-2 flex min-h-[48px] items-center justify-center rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-4 text-center text-[14px] font-black text-[#1533B8] no-underline"
        >
          資料・しおりの一覧（スライド・チラシ・コースのしおり・配るもの）
        </Link>
        <p className="mt-2 text-xs leading-relaxed text-[#5A5D73]">
          お試し中の先生は、先生用のページの「本契約に進む」からお申し込みください。いまの招待コードと生徒さんを、そのまま引きつげます。お支払いはクレジットカードです（Stripe）。
        </p>
        <div
          id="otameshi"
          className="mt-5 scroll-mt-4 rounded-[18px] border-[1.5px] border-[#15172B] bg-[#FFE45C] p-5 shadow-[4px_4px_0_#15172B]"
        >
          <p className="m-0 text-[17px] font-black">
            まず無料で、1クラス分をおためしください
          </p>
          <p className="m-0 mt-1 text-[13.5px] leading-relaxed">
            生徒10人＋先生1人で、30日間、すべての機能（{SEATS.course.name}と同じ中身）をお使いいただけます。お支払いの登録は要らず、期限後に請求することもありません。
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <a
              href="mailto:pr@bluespring.co.jp?subject=%E3%82%A2%E3%82%AA%E3%83%8F%E3%83%ABOS%20%E7%84%A1%E6%96%99%E3%81%8A%E8%A9%A6%E3%81%97%E3%81%AE%E7%94%B3%E3%81%97%E8%BE%BC%E3%81%BF&body=%E8%A9%A6%E3%81%99%0A%0A%E5%A1%BE%E3%83%BB%E6%95%99%E5%AE%A4%E3%81%AE%E5%90%8D%E5%89%8D%EF%BC%9A%0A%E3%81%8A%E5%90%8D%E5%89%8D%EF%BC%9A"
              className="inline-flex min-h-[48px] items-center rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-5 text-[14px] font-black text-[#15172B] no-underline"
            >
              「試す」とメールを送る（pr@bluespring.co.jp）
            </a>
            <Link
              href="/donyu#moushikomi"
              className="inline-flex min-h-[48px] items-center rounded-[12px] border-[1.5px] border-[#15172B] bg-[#15172B] px-5 text-[14px] font-black text-white no-underline"
            >
              フォームで申し込む →
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-14">
        <h2 className="text-xl font-black">よくある質問</h2>
        <div className="mt-4 space-y-3">
          {FAQ.map((f) => (
            <details
              key={f.q}
              className="rounded-2xl border border-[#15172B]/20 bg-white p-4"
            >
              <summary className="cursor-pointer list-none text-sm font-bold">
                Q. {f.q}
              </summary>
              <p className="mb-0 mt-2 text-sm leading-relaxed text-[#3A3D55]">
                {f.a}
              </p>
            </details>
          ))}
        </div>
        <p className="mt-8 text-center text-xs text-[#5A5D73]">
          株式会社ブルースプリング ／ pr@bluespring.co.jp ／{" "}
          <Link href="/legal/tokushoho" className="underline">
            特定商取引法に基づく表記
          </Link>{" "}
          ／{" "}
          <Link href="/donyu" className="underline">
            塾・教室・学校向け 導入のご案内
          </Link>
        </p>
      </section>
    </main>
  );
}
