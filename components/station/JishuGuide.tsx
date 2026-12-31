import Link from "next/link";
import { StationShell } from "@/components/station/StationShell";
import { TrackedLink } from "@/components/TrackedLink";
import { JISHU, jishuHomeHref } from "@/lib/station/brand";
import { FLYER_PDF, LENGTHS, MIMAMORI } from "@/lib/station/mimamori";
import { paidWatch } from "@/lib/station/paid";
import { PLUS } from "@/lib/plus/config";
import { stHref } from "@/lib/station/preview";
import { ROOM_MODES, ROOM_NIGHT_FROM, ROOM_NIGHT_TO, ROOM_POINT_RULE, ROOM_REFLECT } from "@/lib/station/room-rules";

// 使い方（/station/guide）の、新しい名前（アオハル自習室）のときの中身（2026-12-28）。
// いままでの使い方のページは「駅をひとまわりする10ステップ」（サークル・教壇など、準備中の試作のツアー）だった。
// 新しい入口（components/station/JishuLanding.tsx）と合うように、「自由席の使い方（生徒）」「見守りコースのはじめ方（保護者）」に書き直した。
// もとの10ステップのツアーは、試作をまとめた実験室（/station/lab）の下に移した（components/station/TourSteps.tsx）。
//
// 書き方の決まり（lib/station/brand.ts・JishuLanding.tsx と同じ）：
//   ・「駅・列車・のりば・便・乗車」という言葉を使わない。「個別指導」「塾」と名乗らない。
//   ・生徒も読むページなので、値段は書かない（値段・お申し込み・解約は、保護者の方のページ＝見守りコースのご案内に書く）。
//   ・「無料」には「一部の機能は有料」を添える。成績・合格について約束する言葉は書かない。
//   ・数字（タイマーの長さ・ポイント・お知らせまでの分）は、決まりのファイル（lib/station/room-rules.ts・mimamori.ts）から読む。

const card = "rounded-[16px] border-[1.5px] border-[#15172B] bg-white p-4 sm:p-5";
const primary = "inline-flex min-h-[52px] items-center justify-center rounded-[14px] bg-[#1533B8] px-6 text-center text-[16px] font-black text-white no-underline shadow-[0_4px_0_#0B1F7A]";
const secondary = "inline-flex min-h-[52px] items-center justify-center rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-6 text-center text-[16px] font-black text-[#15172B] no-underline";
const h2 = "m-0 text-[22px] font-black leading-snug sm:text-[26px]";
const eyebrow = "m-0 text-[13px] font-black text-[#1533B8]";
const lead = "m-0 mt-1.5 max-w-[46em] text-[14.5px] leading-relaxed text-[#3A3D55]";

const MODE_LABELS = ROOM_MODES.map((m) => `「${m.label}」`).join("か");
/** 週の報告が届く時刻（時）。lib/station/mimamori.ts の weeklyHm（"07:00"）から */
const WEEKLY_HOUR = Number(MIMAMORI.weeklyHm.slice(0, 2));

/** 生徒の方：自由席の使い方（4つ） */
const SEITO: [string, string][] = [
  ["登録して、ニックネームを決める", "無料登録をして、ニックネームと学年を決めます。本名・学校名・連絡先は書きません。登録しなくても、タイマーと自分の記録は、その端末だけで使えます。"],
  ["やることを決めて、時間をえらぶ", `「この時間でやること」を書きます（2字以上。「宿題」でも始められます）。時間は、${MODE_LABELS}です。`],
  ["集中をはじめて、別のタブで学ぶ", `${JISHU.free}は開いたままにして、同じ端末の別のタブで「アオハルラーン」の問題や単元模試を解きます。解いた・正解した・単元模試を終えた、が学びポイントになります。座っているだけでは増えません。`],
  ["ふり返って、休憩する", `時間になったら、${ROOM_REFLECT.map((r) => `「${r}」`).join("")}からえらびます。休憩のあと、もう1回。集中した時間と解いた数は、登録していれば、アオハルパスポートに日ごとに残ります。`],
];

/** 学びポイントの決まり（部屋の中の「学びポイントの決まり」と同じ数字） */
const POINTS: [string, string][] = [
  ["集中しているあいだに解いた問題", `1問 ${ROOM_POINT_RULE.solved}・正解すると +${ROOM_POINT_RULE.correct}`],
  ["単元模試を1回終える", `+${ROOM_POINT_RULE.unit}`],
  ["最後まで集中して、1問でも解く", `+${ROOM_POINT_RULE.cycle}`],
];

/** 有料の見守り（公開の前＝見守りコース／公開のあと＝アオハル プラスルームの「見守りの設定」。lib/station/paid.ts） */
const PAID = paidWatch();
const MOVED = PAID.moved;

/** 保護者の方：見守りコース（公開のあとは、見守りの設定）のはじめ方（3つ）。値段は書かない */
const HOGOSHA: [string, string][] = [
  MOVED
    ? ["お子さんが、無料登録する", `${JISHU.free}に入れるように、お子さんが使うアカウントで無料登録をします。ニックネームは、決めなくても入室は記録されます（決めるときは、本名・学校名を書きません）。`]
    : ["お子さんが、無料登録する", `${JISHU.free}に入れるように、お子さんが使うアカウントで無料登録をして、ニックネームと学年を決めます（本名・学校名は書きません）。`],
  MOVED
    ? [
        "保護者の方が、送り先を登録して、曜日と時刻を決める",
        `お子さんが使うアカウントでログインして、「${PLUS.full}」の保護者の方のページで、保護者の方のメールアドレスを登録します（お申し込みのときのアドレスは、そのまま送り先になります）。届いたメールの「設定ページ」で、自習の曜日と時刻・1回の長さ（${LENGTHS.map((l) => l.label).join("・")}）を決めます。あとから、同じ設定ページで変えられます。`,
      ]
    : ["保護者の方が、曜日と時刻を決める", `お子さんが使うアカウントでログインして、ご案内のページから保護者の方が申し込みます。自習の曜日と時刻・1回の長さ（${LENGTHS.map((l) => l.label).join("・")}）・報告を受け取るメールアドレスを決めます。あとから、メールで届く設定ページで変えられます。`],
  [
    "その時刻に、お子さんが集中をはじめる",
    MOVED
      ? `お子さんは、${PLUS.name}の部屋のいちばん上の「自習室に入る」から入り、やることを書いて「集中をはじめる」を押します。予定の${MIMAMORI.earlyMin}分前から、予定の終わりまでに始めると「入室」と記録します。入室がないときは、予定の${MIMAMORI.lateMin}分後に「未着のお知らせ」。終わりの${MIMAMORI.reportAfterMin}分後に「当日の報告」が、メールで届きます。月曜の朝の「週のまとめ」には、予定のうち何回に入室したかが入ります。`
      : `予定の${MIMAMORI.earlyMin}分前から、${JISHU.free}で集中をはじめると「入室」と記録します。入室がないときは、予定の${MIMAMORI.lateMin}分後に「未着のお知らせ」。終わりの${MIMAMORI.reportAfterMin}分後に「当日の報告」、月曜の朝${WEEKLY_HOUR}時に「週の報告」が、メールで届きます。`,
  ],
];

/** そのほかのページ（名前・ひとこと・行き先） */
const OTHERS: [string, string, string][] = [
  ["アオハルパスポート", "学んだ単元と、集中した時間が、日ごとに残る記録のページです（本人のページ・無料）。", "/station/passport"],
  ["職員室", "保護者の方・先生の窓口です。数字だけを見られる共有リンクと、学校に出せる学習の記録の作り方をまとめています。", "/station/staff"],
  ["直前コース", "共通テスト・大学入試・高校入試の前に。模試で診断して、試験日までの計画を作ります（診断・作戦表・最初の1週間の計画は無料。2週目からの伴走は有料です）。", "/station/course"],
];

/** ステップのカード。3つのときは3列、4つのときは2列（クラス名は、1つの文字のまま書く。組み立てると CSS が作られない） */
function Steps({ items }: { items: [string, string][] }) {
  const cols = items.length === 3 ? "m-0 mt-4 grid list-none gap-3 p-0 md:grid-cols-3" : "m-0 mt-4 grid list-none gap-3 p-0 sm:grid-cols-2";
  return (
    <ol className={cols}>
      {items.map(([title, body], i) => (
        <li key={title} className={`${card} flex gap-3`}>
          <span aria-hidden="true" className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-[#15172B] text-[15px] font-black text-white">
            {i + 1}
          </span>
          <span className="min-w-0">
            <span className="block text-[16.5px] font-black leading-snug">{title}</span>
            <span className="mt-1 block text-[14px] leading-[1.75] text-[#3A3D55]">{body}</span>
          </span>
        </li>
      ))}
    </ol>
  );
}

export function JishuGuide() {
  const closed = PAID.closed;
  return (
    <StationShell here="使い方" notice={<></>} preview>
      {/* 最初の画面：何のページか・だれが、どこを読むか */}
      <section>
        <p className={eyebrow}>はじめての方へ</p>
        <h1 className="m-0 mt-1 text-[28px] font-black leading-snug sm:text-[34px]">{JISHU.name}の使い方</h1>
        <p className={lead}>
          家の机から入る、オンラインの自習室です。通いません。声・映像・チャットはありません。人は同席せず、教科は教えません。学ぶ教材は、「アオハルラーン」の授業・単元模試・プリントです（無料。一部の機能は有料）。
        </p>
        <ul className="m-0 mt-4 grid list-none gap-3 p-0 sm:grid-cols-2">
          <li>
            <a href="#seito" className={`${card} block h-full text-[#15172B] no-underline hover:bg-[#E6EAFB]`}>
              <span className="inline-block rounded-full bg-[#E7F6EC] px-2.5 py-0.5 text-[12px] font-black text-[#11643A]">生徒の方</span>
              <span className="mt-1.5 block text-[18px] font-black">{JISHU.free}の使い方 ↓</span>
              <span className="block text-[13.5px] leading-relaxed text-[#3A3D55]">いつでも入れる、無料の自習室です。4つのステップで使えます。</span>
            </a>
          </li>
          <li>
            <a href="#hogosha" className={`${card} block h-full !bg-[#FFF6C4] text-[#15172B] no-underline hover:!bg-[#FFEE99]`}>
              <span className="inline-block rounded-full bg-[#FFE45C] px-2.5 py-0.5 text-[12px] font-black">保護者の方</span>
              <span className="mt-1.5 block text-[18px] font-black">{PAID.name}のはじめ方 ↓</span>
              <span className="block text-[13.5px] leading-relaxed text-[#3A3D55]">決めた時刻の入室と、学習の記録が、メールで届きます。</span>
            </a>
          </li>
        </ul>
      </section>

      {/* 生徒の方：自由席 */}
      <section id="seito" className="mt-12 scroll-mt-4">
        <p className={eyebrow}>生徒の方へ・無料</p>
        <h2 className={`${h2} mt-1`}>{JISHU.free}の使い方</h2>
        <p className={lead}>みんなが、だまって学んでいる部屋です。やることを決めて集中し、終わったらふり返ります。ほかの人に見えるのは、ニックネームと「集中中」の表示、ポイントなどの数字だけです。</p>
        <Steps items={SEITO} />
        <div className="mt-4 flex flex-wrap gap-3">
          <TrackedLink href={stHref(JISHU.room)} event="jishu_cta_click" params={{ to: "room", place: "guide" }} className={`${primary} w-full sm:w-auto`}>
            {JISHU.free}に入る
          </TrackedLink>
          <Link href="/learn" className={`${secondary} w-full sm:w-auto`}>
            アオハルラーンで学ぶ
          </Link>
        </div>
        <div className={`${card} mt-5`}>
          <h3 className="m-0 text-[16px] font-black">学びポイントの決まり</h3>
          <p className="m-0 mt-1 text-[13.5px] leading-relaxed text-[#3A3D55]">競うのは、座っていた時間ではなく、学んだ量です。</p>
          <dl className="m-0 mt-2 grid gap-1.5 text-[14px] sm:grid-cols-3">
            {POINTS.map(([k, v]) => (
              <div key={k} className="rounded-[12px] bg-[#F3F0E6] px-3 py-2">
                <dt className="text-[12.5px] font-bold text-[#4A4D63]">{k}</dt>
                <dd className="m-0 text-[16px] font-black">{v}</dd>
              </div>
            ))}
          </dl>
          <p className="m-0 mt-2 text-[12.5px] leading-relaxed text-[#4A4D63]">
            {ROOM_NIGHT_FROM}時〜朝{ROOM_NIGHT_TO}時に始めた分は、ランキングと称号に数えません。くわしい決まりは、{JISHU.free}のページの下にあります。
          </p>
        </div>
      </section>

      {/* 保護者の方：見守りコース（値段は、保護者の方のページに） */}
      <section id="hogosha" className="mt-12 scroll-mt-4">
        <p className={eyebrow}>保護者の方へ</p>
        <h2 className={`${h2} mt-1`}>
          {PAID.name}のはじめ方
          {MOVED && <span className="ml-1.5 text-[14px] font-black text-[#3A3D55]">（{PLUS.full}）</span>}
        </h2>
        <p className={lead}>
          部屋は、{JISHU.free}と同じです。ちがいは、ご家庭で決めた時刻の「約束」と、保護者の方への「お知らせ」です。人は同席しません。入室と学習を、システムが記録します。
        </p>
        <Steps items={HOGOSHA} />
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <TrackedLink href={PAID.href} event="jishu_cta_click" params={{ to: PAID.to, place: "guide" }} className={`${primary} w-full sm:w-auto`}>
            {PAID.guide}（保護者の方のページ）
          </TrackedLink>
          {/* はじめ方の1枚（PDF）は、お申し込みの受付を始めてから出す（紙に「申し込む」と書いてあるため。見守りコースのご案内のページと同じ決まり） */}
          {/* プラスルームにまとめたあとは、出さない（紙は、見守りコースのもの） */}
          {!closed && !MOVED && (
            <a href={FLYER_PDF} target="_blank" rel="noopener" className={`${secondary} w-full sm:w-auto`}>
              はじめ方の1枚（PDF）
            </a>
          )}
        </div>
        <p className="m-0 mt-2 text-[13px] leading-relaxed text-[#4A4D63]">
          値段・お申し込み・解約のしかたは、保護者の方のページにまとめています。{closed ? "お申し込みの受付は、準備中です。" : ""}
        </p>
      </section>

      {/* そのほかのページ */}
      <section className="mt-12">
        <h2 className={h2}>記録を見る・入試にそなえる</h2>
        <ul className="m-0 mt-4 grid list-none gap-3 p-0 sm:grid-cols-3">
          {OTHERS.map(([name, text, href]) => (
            <li key={href}>
              <Link href={stHref(href)} className={`${card} block h-full text-[#15172B] no-underline hover:bg-[#E6EAFB]`}>
                <span className="block text-[16.5px] font-black">{name} →</span>
                <span className="mt-1 block text-[13.5px] leading-relaxed text-[#3A3D55]">{text}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* 安心して使うための決まり */}
      <section className={`${card} mt-12 border-dashed`}>
        <h2 className="m-0 text-[17px] font-black">安心して使うための決まり</h2>
        <ul className="m-0 mt-2 grid list-disc gap-1 pl-5 text-[14px] leading-relaxed text-[#3A3D55]">
          <li>名前はニックネームだけです。本名・学校名・連絡先は書きません</li>
          <li>声・映像・チャットはありません。個人どうしのメッセージもありません</li>
          <li>有料のサービスのお申し込みとお支払いは、保護者の方が行います</li>
          <li>人は同席しません。教科は教えません。成績の向上は、お約束しません</li>
        </ul>
      </section>

      {/* よくある質問・準備中の試作 */}
      <section className="mt-8">
        <p className="m-0 text-[14px] leading-relaxed text-[#3A3D55]">
          よくあるご質問（分からない問題はどうするか・スマートフォンで使えるか・解約のしかた など）は、
          <Link href={`${jishuHomeHref()}#faq`} className="mx-1 font-black text-[#1533B8]">
            入口のページ
          </Link>
          にまとめています。
        </p>
        <p className="m-0 mt-3 text-[13px] leading-relaxed text-[#4A4D63]">
          ラーニングサークル・教壇・掲示板・格付け・ブルーコインは準備中です。試作と、その10ステップのツアーは
          <Link href={stHref("/station/lab")} className="mx-1 font-black text-[#1533B8]">
            実験室
          </Link>
          にまとめました。
        </p>
      </section>
    </StationShell>
  );
}
