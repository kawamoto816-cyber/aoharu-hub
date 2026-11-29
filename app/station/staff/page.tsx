import type { Metadata } from "next";
import Link from "next/link";
import { StationShell } from "@/components/station/StationShell";
import { TrackedLink } from "@/components/TrackedLink";

// /station/staff：職員室。見守る大人（保護者・塾や学校やフリースクールの先生）の窓口を1つにまとめたページ（2026-11-29 代表の指示・第3段）。
// 大人用のアカウントや名簿はまだ作らない。子ども本人がアオハルパスポートで作る共有リンク（数字だけ）と、学校に出す記録（印刷）を使う。
// 文部科学省の通知は、名前とリンクだけを示す（要件の説明は学校が行うもの。ここでは書かない）。
export const metadata: Metadata = {
  title: "職員室（保護者・先生のかたへ）｜アオハルステーション",
  description:
    "お子さま・生徒の学習の記録を、保護者の方や先生が見るための窓口です。数字だけを見られる共有リンクと、学校に提出できる学習の記録の作り方をまとめています。",
  // 検索にはまだ出さない（代表の公開OKが出たら index にして、サイトマップに足す）
  robots: { index: false, follow: false },
};

const card =
  "rounded-[16px] border-[1.5px] border-[#15172B] bg-white p-4 sm:p-5";
const secondary =
  "inline-flex min-h-[48px] items-center justify-center rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-5 text-[15px] font-black text-[#15172B] no-underline";

const SEE: [string, string][] = [
  [
    "お子さまが、アオハルパスポートを開く",
    "学習に使っているアカウントでログインして、「見守る大人に見せる」の「リンクをつくる」を押します。",
  ],
  [
    "できたリンクを、送ってもらう",
    "LINE やメールで受け取ります。リンクは、お子さま本人がいつでも作り直せます（前のリンクは開けなくなります）。",
  ],
  [
    "リンクを開く",
    "ログインは要りません。学んだ日・解いた問題の数・単元・学習の時間が見られます。お子さまが書いた文は出ません。",
  ],
];

const SCHOOL: [string, string][] = [
  [
    "先に、学校に相談する",
    "どんな記録が必要か、どのくらいの期間ごとに出すかは、学校によってちがいます。担任の先生や、不登校の支援を担当する先生にたずねてください。",
  ],
  [
    "記録をつくる",
    "お子さまのアカウントでアオハルパスポートを開き、「学校に出す記録をつくる」から期間をえらびます。",
  ],
  [
    "印刷して、名前を書いて出す",
    "氏名と学校名はサービスに保存していないので、印刷したあとに書きこみます。PDF で保存して送ることもできます。",
  ],
];

function Steps({ items }: { items: [string, string][] }) {
  return (
    <ol className="m-0 mt-3 grid list-none gap-2.5 p-0 sm:grid-cols-3">
      {items.map(([name, text], i) => (
        <li
          key={name}
          className="rounded-[14px] border-[1.5px] border-[#15172B] bg-white p-3"
        >
          <span className="block text-[12.5px] font-black text-[#1533B8]">
            {i + 1}
          </span>
          <span className="block text-[15px] font-black">{name}</span>
          <span className="block text-[13px] leading-relaxed text-[#3A3D55]">
            {text}
          </span>
        </li>
      ))}
    </ol>
  );
}

export default function Page() {
  return (
    <StationShell here="職員室" notice={<></>}>
      <p className="m-0 text-[13px] font-black text-[#1533B8]">窓口　職員室</p>
      <h1 className="m-0 mt-1 text-[28px] font-black leading-snug">
        見守る大人のかたへ
      </h1>
      <p className="m-0 mt-2 max-w-[42em] text-[15px] leading-relaxed text-[#3A3D55]">
        保護者の方も、塾・学校・フリースクールの先生も、窓口はここ1つです。お子さま・生徒の学習の記録は、本人が見せると決めた相手だけが見られます。
      </p>

      <section className="mt-8">
        <h2 className="m-0 text-[20px] font-black">学習の記録を見る</h2>
        <p className="m-0 mt-1 text-[14px] leading-relaxed text-[#4A4D63]">
          大人用の登録は要りません。お子さま・生徒が作るリンクを使います。
        </p>
        <Steps items={SEE} />
        <p className="m-0 mt-2 text-[13px] leading-relaxed text-[#4A4D63]">
          リンクを知っている人はだれでも開けます。先生に見せるときは、保護者の方から送ってください。
        </p>
      </section>

      <section className="mt-10">
        <h2 className="m-0 text-[20px] font-black">学校に出せる学習の記録</h2>
        <p className="m-0 mt-1 max-w-[46em] text-[14px] leading-relaxed text-[#4A4D63]">
          学校に通いづらい時期や、フリースクールで学んでいるときに、家庭やオンラインで学んだ事実を、1枚の書類にできます。書くのは記録された数字だけです。出席の扱いを決めるものではありません。出席の扱いは、在籍する学校の校長先生が判断します。
        </p>
        <Steps items={SCHOOL} />
        <div className="mt-3 flex flex-wrap gap-3">
          <Link href="/station/passport/record" className={secondary}>
            学校に出す記録をつくる（お子さまのアカウントで）
          </Link>
        </div>
        <p className="m-0 mt-2 text-[13px] leading-relaxed text-[#4A4D63]">
          参考：文部科学省「不登校児童生徒への支援の在り方について（通知）」（令和元年10月25日）。
          <a
            href="https://www.mext.go.jp/a_menu/shotou/seitoshidou/1422155.htm"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-1 font-black text-[#1533B8]"
          >
            文部科学省のページ
          </a>
        </p>
      </section>

      <section className="mt-10 grid gap-3 sm:grid-cols-2">
        <div className={card}>
          <h2 className="m-0 text-[17px] font-black">保護者の方</h2>
          <p className="m-0 mt-1 text-[14px] leading-relaxed text-[#3A3D55]">
            決まった時刻に集まり、見守り役のもとで学ぶ「ラーニングトレイン」では、乗ったかどうかと解いた数を、その日のうちに
            LINE でお届けします。
          </p>
          <TrackedLink
            href="/station/gakushubin"
            event="bin_guide_click"
            params={{ location: "staff" }}
            className={`${secondary} mt-3`}
          >
            ラーニングトレインのご案内
          </TrackedLink>
        </div>
        <div className={card}>
          <h2 className="m-0 text-[17px] font-black">
            塾・学校・フリースクールの先生
          </h2>
          <p className="m-0 mt-1 text-[14px] leading-relaxed text-[#3A3D55]">
            何人もの生徒の学習を一覧で見たいときは、先生用ダッシュボードつきの教室向けプランがあります（有料）。
          </p>
          <Link href="/juku" className={`${secondary} mt-3`}>
            塾・教室向けのご案内
          </Link>
        </div>
      </section>

      <section className={`${card} mt-10`}>
        <h2 className="m-0 text-[17px] font-black">記録の扱い</h2>
        <ul className="m-0 mt-2 list-disc pl-5 text-[14px] leading-relaxed text-[#3A3D55]">
          <li>
            表示するのはニックネーム・学年・数字だけです。本名と学校名は保存していません
          </li>
          <li>
            共有リンクには、本人が書いた文（今日やること・ふり返り）を出しません
          </li>
          <li>
            無料の自習室「アオハルーム」から、保護者の方へ報告を送ることはありません
          </li>
        </ul>
      </section>
    </StationShell>
  );
}
