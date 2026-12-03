import type { Metadata } from "next";
import Link from "next/link";
import { LearnShell } from "@/components/learn/LearnShell";
import { ART_HOME } from "@/lib/art";
import { KENTEI_HOME, kenteiHref } from "@/lib/art/kentei";

// /learn/art/kentei/basics/color: 美術検定3級の範囲「色彩の基本」。アオハルの言葉で書いたまとめ（教科書・公式テキストは写さない）。
// 試作のあいだは検索にのせない。

export const metadata: Metadata = {
  title: "色彩の基本｜美術検定をめざす人の学習コース（非公式）｜アオハルラーン",
  description:
    "色の3つの性質（色相・明度・彩度）、色相環と補色、光と絵の具の三原色、色の感じ方と配色を、作品を見るときに使える形でまとめました。",
  robots: { index: false, follow: false },
};

const H2 =
  "m-0 mb-2 mt-8 border-b border-[#E4E2D8] pb-1.5 text-[17px] font-black";

/** 12色の色相環（見本の色。正確な色の数値ではない） */
const WHEEL = [
  ["赤", "#E0322E"],
  ["赤みのだいだい", "#EC6A2A"],
  ["黄みのだいだい", "#F4A12B"],
  ["黄", "#F2D22E"],
  ["黄緑", "#9CC83A"],
  ["緑", "#3BA651"],
  ["青緑", "#1E9C8E"],
  ["緑みの青", "#1F86B5"],
  ["青", "#2D5DB5"],
  ["青紫", "#4C3FA3"],
  ["紫", "#7E3C9C"],
  ["赤紫", "#B8357A"],
] as const;

function Swatch({ c, label }: { c: string; label: string }) {
  return (
    <span className="inline-flex flex-col items-center gap-1 text-[11.5px]">
      <span
        className="block h-10 w-10 rounded-[8px] border border-[#15172B]/20"
        style={{ background: c }}
      />
      {label}
    </span>
  );
}

const QUIZ = [
  {
    q: "同じ赤の絵の具に、白を少しずつ混ぜていきます。3つの性質のうち、大きく変わるのはどれですか。",
    a: "明度が上がり、彩度は下がる（色相は赤のまま）。",
  },
  {
    q: "色相環で、黄のちょうど反対側にある色は何ですか。また、その2色の関係を何といいますか。",
    a: "青紫。向かい合う色どうしを補色という。",
  },
  {
    q: "テレビやスマートフォンの画面は、光の三原色を重ねて色を作ります。赤・緑・青の光を全部重ねると、何色に近づきますか。",
    a: "白（明るくなる）。絵の具の三原色を全部混ぜると、黒に近づく（暗くなる）のと逆。",
  },
  {
    q: "印象派の画家は、絵の具をパレットで混ぜずに、小さな色の点を並べて描くことがありました。この描き方で色がにごりにくいのはなぜですか。",
    a: "絵の具を混ぜると暗くにごる（減法混色）が、色を並べて遠くから見ると、目の中で混ざって見えるので明るさが保たれるから。",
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
        { label: "色彩の基本" },
      ]}
    >
      <article className="text-[15px] leading-[1.85] text-[#15172B]">
        <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">
          3級相当 ／ 基礎知識
        </p>
        <h1 className="m-0 mt-1 text-[26px] font-black leading-snug sm:text-[30px]">
          色彩の基本
        </h1>
        <p className="m-0 mt-4 max-w-[36em] border-l-4 border-[#1533B8] py-0.5 pl-3.5 text-[16px] font-bold leading-relaxed">
          作品の色を言葉にするための道具をそろえます。色を「3つの性質」に分けて見ると、「この赤は明るい」「この青はあざやか」と、ちがいを説明できるようになります。
        </p>

        <h2 className={H2}>1　色の3つの性質（三属性）</h2>
        <ul className="m-0 grid gap-2 pl-5">
          <li>
            <b>色相</b>
            ：赤・黄・緑・青といった「色み」のちがい。
          </li>
          <li>
            <b>明度</b>
            ：明るさ。白にいちばん近いものが高く、黒にいちばん近いものが低い。
          </li>
          <li>
            <b>彩度</b>
            ：あざやかさ。色みがはっきりしているほど高く、灰色に近づくほど低い。
          </li>
        </ul>
        <p className="m-0 mt-3">
          白・灰・黒のように色みのない色を<b>無彩色</b>
          、色みのある色を<b>有彩色</b>
          といいます。無彩色には明度だけがあり、色相と彩度はありません。有彩色のなかで、いちばんあざやかな色を
          <b>純色</b>といいます。
        </p>
        <div className="mt-3 flex flex-wrap gap-3">
          <Swatch c="#E0322E" label="純色の赤" />
          <Swatch c="#F29A97" label="白を混ぜる" />
          <Swatch c="#7A1C1A" label="黒を混ぜる" />
          <Swatch c="#A86563" label="灰を混ぜる" />
          <Swatch c="#8A8A8A" label="無彩色" />
        </div>
        <p className="m-0 mt-2 text-[13px] text-[#5A5D73]">
          白を混ぜると明度が上がり、黒を混ぜると下がります。どちらを混ぜても、もとの純色より彩度は下がります。
        </p>
        <p className="m-0 mt-3 text-[13.5px]">
          工業の世界では、色を3つの性質の数で書き表すきまりがあります（JIS Z
          8721。マンセルの表し方がもと）。たとえば色相は
          R・YR・Y・GY・G・BG・B・PB・P・RP
          の10の記号で、明度は理想の黒を0、理想の白を10とする目盛りで表します。
        </p>

        <h2 className={H2}>2　色相環と補色</h2>
        <p className="m-0">
          色相の近いものどうしを順に並べて輪にしたものを<b>色相環</b>
          といいます。となりあう色は<b>類似色</b>、輪の反対側にある色は
          <b>補色</b>
          です。補色どうしをとなりに置くと、おたがいを引き立てあって、色がいっそうあざやかに見えます。
        </p>
        <div className="mt-3 grid grid-cols-6 gap-2 sm:grid-cols-12">
          {WHEEL.map(([label, c]) => (
            <Swatch key={label} c={c} label={label} />
          ))}
        </div>
        <p className="m-0 mt-2 text-[13px] text-[#5A5D73]">
          12色の見本（6つずらすと反対側＝補色）。赤と青緑、黄と青紫が補色の組み合わせです。見本の色は目安です。
        </p>

        <h2 className={H2}>3　光の三原色と、絵の具の三原色</h2>
        <ul className="m-0 grid gap-2 pl-5">
          <li>
            <b>光の三原色</b>
            ：赤（R）・緑（G）・青（B）。光は重ねるほど明るくなり、3つ全部で白に近づきます（加法混色）。画面やライトの色。
          </li>
          <li>
            <b>絵の具・インクの三原色</b>
            ：シアン（C）・マゼンタ（M）・イエロー（Y）。混ぜるほど暗くなり、3つ全部で黒に近づきます（減法混色）。印刷や絵の具の色。
          </li>
        </ul>
        <div className="mt-3 flex flex-wrap gap-3">
          <Swatch c="#FF0000" label="R" />
          <Swatch c="#00C000" label="G" />
          <Swatch c="#0040FF" label="B" />
          <span className="w-3" />
          <Swatch c="#00A0E9" label="C" />
          <Swatch c="#E4007F" label="M" />
          <Swatch c="#FFF100" label="Y" />
        </div>
        <p className="m-0 mt-3">
          色を混ぜずに小さな点や線で並べると、離れて見たときに目の中で混ざって見えます（並置混色）。スーラの点描は、この見え方を使っています。
        </p>
        <p className="m-0 mt-1 text-[13.5px]">
          →{" "}
          <Link
            href="/learn/art/history/impression"
            className="text-[#1533B8] underline"
          >
            通史「印象派とその後」
          </Link>
          （点で描く）
        </p>

        <h2 className={H2}>4　色の感じ方</h2>
        <ul className="m-0 grid gap-2 pl-5">
          <li>
            <b>暖色と寒色</b>
            ：赤・だいだい・黄のあたりは暖かく、青緑・青のあたりは冷たく感じられやすい。緑や紫はどちらでもない中性色。
          </li>
          <li>
            <b>進出色と後退色</b>
            ：暖色や明るい色は前に出て見え、寒色や暗い色は奥に下がって見えやすい。風景画で遠くの山が青っぽく描かれるのは、この感じ方とも合っています。
          </li>
          <li>
            <b>膨張色と収縮色</b>
            ：明るい色は大きく、暗い色は小さく見えやすい。
          </li>
        </ul>
        <p className="m-0 mt-2 text-[13px] text-[#5A5D73]">
          感じ方には個人差があり、まわりの色によっても変わります（「必ずそう見える」というきまりではありません）。
        </p>

        <h2 className={H2}>5　配色を言葉にする</h2>
        <ul className="m-0 grid gap-2 pl-5">
          <li>
            <b>同じ色相・類似色相の配色</b>
            ：まとまりがあり、落ち着いた感じになりやすい。
          </li>
          <li>
            <b>補色・反対色の配色</b>：強い対比で、目を引く感じになりやすい。
          </li>
          <li>
            <b>明度の差</b>
            ：明度の差が大きいほど、形がはっきり見える。文字やポスターでは、色相より明度の差が読みやすさを左右します。
          </li>
        </ul>
        <p className="m-0 mt-3">
          作品を見るときは、「どの色が多いか（主役の色）」「明るい・暗いの差は大きいか」「補色が使われているか」の3つから始めると、色の話がしやすくなります。
        </p>
        <p className="m-0 mt-1 text-[13.5px]">
          →{" "}
          <Link
            href="/learn/art/kata/kousei"
            className="text-[#1533B8] underline"
          >
            見方の型「構図」
          </Link>
          もあわせて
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

        <h2 className={H2}>参考</h2>
        <ul className="m-0 grid gap-1 pl-5 text-[13px]">
          <li>
            <a
              href="https://color-science.jp/sig/kyozai/No.451.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#1533B8] underline"
            >
              色彩教材研究会通信 No.451「JIS Z8721 三属性による色の表示方法」
            </a>
            （色相の10の記号と明度の目盛り）
          </li>
        </ul>
        <p className="m-0 mt-2 text-[12.5px] text-[#5A5D73]">
          このページは、アオハルラーンが独自にまとめたもので、美術検定協会の公式の教材ではありません。色の見本は画面での目安です。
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
