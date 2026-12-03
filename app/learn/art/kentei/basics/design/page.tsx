import type { Metadata } from "next";
import Link from "next/link";
import { LearnShell } from "@/components/learn/LearnShell";
import { ART_HOME } from "@/lib/art";
import { KENTEI_HOME, kenteiHref } from "@/lib/art/kentei";

// /learn/art/kentei/basics/design: 美術検定3級の範囲「デザインの歴史」（19世紀後半〜1930年代）。
// 事実は V&A・テート・バウハウス協同体・バウハウス資料館の公式ページで確かめた（2026-12-03）。作品画像は使わない。
// 試作のあいだは検索にのせない。

export const metadata: Metadata = {
  title:
    "デザインの歴史｜美術検定をめざす人の学習コース（非公式）｜アオハルラーン",
  description:
    "アーツ・アンド・クラフツ、アール・ヌーヴォー、バウハウス、アール・デコ。機械の時代に「美しい暮らしの道具」をどう作るかを考えた流れを、年号つきでまとめました。",
  robots: { index: false, follow: false },
};

const H2 =
  "m-0 mb-2 mt-8 border-b border-[#E4E2D8] pb-1.5 text-[17px] font-black";

const ERAS = [
  {
    name: "アーツ・アンド・クラフツ運動",
    span: "1860年代〜20世紀はじめ（イギリス）",
    body: [
      "工場の機械で大量に作られる品物が広まるなかで、職人の手仕事と、作る人の暮らしのよさを取りもどそうとした運動です。思想家ジョン・ラスキンは、デザインする人と作る人を切りはなすことが害になると考えました。",
      "中心となったのはウィリアム・モリス（1834〜96）。建物・家具・壁紙・布を1つのまとまりとして考える室内づくりを進めました。1887年にロンドンでアーツ・アンド・クラフツ展覧会協会ができ、翌年に最初の展覧会が開かれます。運動はヨーロッパでモダニズム（近代のデザイン）が生まれるきっかけにもなりました。",
    ],
  },
  {
    name: "アール・ヌーヴォー",
    span: "1890年代〜第一次世界大戦（ヨーロッパ各地）",
    body: [
      "植物の形をもとにした、しなやかな曲線と流れるような形が特徴の様式です。1900年のパリ万国博覧会で、多くの人に知られるようになりました。",
      "パリの地下鉄の入り口（ギマール）、ティファニーのガラス、マッキントッシュの建築や家具などが例です。第一次世界大戦とともに終わりました。",
    ],
  },
  {
    name: "バウハウス",
    span: "1919〜1933年（ドイツ）",
    body: [
      "建築家ヴァルター・グロピウスが1919年にワイマールで始めた学校です。美術・建築・手仕事をひとつにまとめ、建物を「すべての芸術が合わさるもの」と考えました。学生は基礎の授業のあと、陶芸・織物・木工・金属・印刷などの工房で学びます。",
      "1925年にデッサウへ移ると「芸術と技術、新しい統一」をかかげ、工業で作るためのよいデザインに力を入れました。マルセル・ブロイヤーの鋼管の椅子などが生まれます。教えた人には、クレー、カンディンスキー、モホイ＝ナジらがいます。",
      "1932年にデッサウで閉校に追いこまれてベルリンへ移り、1933年にナチスの圧力で閉じました。校長はグロピウス、ハンネス・マイヤー、ミース・ファン・デル・ローエの3人。その後、多くの人が国外へ移り、シカゴのニュー・バウハウスなどで考え方が受けつがれました。",
    ],
  },
  {
    name: "アール・デコ",
    span: "1920〜30年代",
    body: [
      "直線や円を組み合わせた幾何学的な形が特徴の、家具・工芸・建築の様式です。1925年にパリで開かれた現代装飾美術・産業美術国際博覧会が、大きな転機になりました。「アール・デコ」という呼び名が広まったのは1960年代です。",
      "キュビスム、古代エジプト（1922年のツタンカーメンの墓の発掘）、船や列車や自動車などからも形を取り入れました。映画館やホテルの建築によく見られます。",
    ],
  },
] as const;

const QUIZ = [
  {
    q: "機械で大量に作られる品物に対して、職人の手仕事を見直そうとした、イギリスの運動は何ですか。中心人物の名前も答えてください。",
    a: "アーツ・アンド・クラフツ運動。中心人物はウィリアム・モリス。",
  },
  {
    q: "植物のような曲線が特徴で、1900年のパリ万博で広く知られた様式は何ですか。",
    a: "アール・ヌーヴォー。",
  },
  {
    q: "1919年にワイマールで生まれ、のちにデッサウへ移った学校の名前と、つくった人を答えてください。",
    a: "バウハウス。つくったのはヴァルター・グロピウス。",
  },
  {
    q: "アール・ヌーヴォーとアール・デコを、形のちがいで言い分けてください。",
    a: "アール・ヌーヴォーは植物のような曲線、アール・デコは直線や円を組み合わせた幾何学的な形。",
  },
] as const;

const SOURCES = [
  {
    label: "V&A「Arts and Crafts: an introduction」",
    url: "https://www.vam.ac.uk/articles/arts-and-crafts-an-introduction",
  },
  {
    label: "Tate「Art nouveau」（Art term）",
    url: "https://www.tate.org.uk/art/art-terms/a/art-nouveau",
  },
  {
    label: "Bauhaus Kooperation「Bauhaus at a glance」",
    url: "https://bauhauskooperation.com/knowledge/the-bauhaus/bauhaus-at-a-glance",
  },
  {
    label: "Bauhaus-Archiv「Bauhaus Knowledge in a Nutshell」",
    url: "https://www.bauhaus.de/en/discover/article/bauhaus-knowledge-in-a-nutshell/",
  },
  {
    label: "Tate「Art deco」（Art term）",
    url: "https://www.tate.org.uk/art/art-terms/a/art-deco",
  },
  {
    label: "V&A「An introduction to Art Deco」",
    url: "https://www.vam.ac.uk/articles/an-introduction-to-art-deco",
  },
] as const;

export default function Page() {
  return (
    <LearnShell
      narrow
      crumbs={[
        { href: "/learn", label: "まなぶ" },
        { href: ART_HOME, label: "アート鑑賞の技法" },
        { href: KENTEI_HOME, label: "美術検定をめざす人へ" },
        { label: "デザインの歴史" },
      ]}
    >
      <article className="text-[15px] leading-[1.85] text-[#15172B]">
        <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">
          3級相当 ／ 基礎知識
        </p>
        <h1 className="m-0 mt-1 text-[26px] font-black leading-snug sm:text-[30px]">
          デザインの歴史
        </h1>
        <p className="m-0 mt-4 max-w-[36em] border-l-4 border-[#1533B8] py-0.5 pl-3.5 text-[16px] font-bold leading-relaxed">
          機械で何でも作れるようになった時代に、「美しくて使いやすい暮らしの道具」をどう作るか。その答えを探した4つの流れを、順番に見ます。
        </p>
        <ol className="m-0 mt-6 grid list-none gap-4 p-0">
          {ERAS.map((e, i) => (
            <li
              key={e.name}
              className="rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-4 py-3 shadow-[3px_3px_0_#15172B]"
            >
              <p className="m-0 text-[12px] font-bold text-[#5A5D73]">
                {i + 1}．{e.span}
              </p>
              <h2 className="m-0 mt-0.5 text-[18px] font-black">{e.name}</h2>
              {e.body.map((t) => (
                <p key={t.slice(0, 12)} className="m-0 mt-2">
                  {t}
                </p>
              ))}
            </li>
          ))}
        </ol>
        <p className="m-0 mt-4 text-[13.5px]">
          つながりで覚えると忘れにくくなります：手仕事を見直す（アーツ・アンド・クラフツ）→
          自然の曲線（アール・ヌーヴォー）→
          芸術と工業をつなぐ学校（バウハウス）→
          幾何学の形と新しい素材（アール・デコ）。同じころの絵画の流れは{" "}
          <Link
            href="/learn/art/history/c20"
            className="text-[#1533B8] underline"
          >
            通史「20世紀（〜1970年代）」
          </Link>
          。
        </p>

        <h2 className={H2}>確かめの4問</h2>
        <ol className="m-0 grid gap-3 pl-5">
          {QUIZ.map((x) => (
            <li key={x.q}>
              <p className="m-0">{x.q}</p>
              <details className="mt-1 rounded-[10px] border border-[#E4E2D8] bg-white px-3 py-1.5">
                <summary className="cursor-pointer text-[13.5px] font-bold text-[#1533B8]">
                  答えを見る
                </summary>
                <p className="m-0 mt-1 text-[14px]">{x.a}</p>
              </details>
            </li>
          ))}
        </ol>

        <h2 className={H2}>出典</h2>
        <ul className="m-0 grid gap-1 pl-5 text-[13px]">
          {SOURCES.map((s) => (
            <li key={s.url}>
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
        </ul>
        <p className="m-0 mt-2 text-[12.5px] text-[#5A5D73]">
          このページは、アオハルラーンが独自にまとめたもので、美術検定協会の公式の教材ではありません。戦後のデザインは、出典を確かめてから足す予定です。
        </p>
        <p className="m-0 mt-4">
          <Link href={kenteiHref("3kyu")} className="text-[#1533B8] underline">
            ← 3級相当のページへ
          </Link>
        </p>
      </article>
    </LearnShell>
  );
}
