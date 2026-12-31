import Link from "next/link";
import { ParentsTop, type GradeView, type ParentsTopData } from "@/components/parents/ParentsTop";
import { ParentsLower } from "@/components/parents/Sections";
import { SeasonLand } from "@/components/season/SeasonLand";
import { reportHref } from "@/lib/report/card";
import { siteNumbers } from "@/lib/toc/numbers";
import { priceMap } from "@/lib/toc/price-map";
import { sampleOf } from "@/lib/toc/samples";
import { scenesFor, type Grade } from "@/lib/toc/scenes";
import { TrackedLink } from "@/components/TrackedLink";
import { JISHU, jishuLive } from "@/lib/station/brand";
import { MIMAMORI } from "@/lib/station/mimamori";
import { paidWatch, plusPriceLine } from "@/lib/station/paid";
import { PLUS } from "@/lib/plus/config";
import { TOC_LIVE } from "@/lib/toc/flags";

// 保護者の方へ（新しい形。2026-12-28 じゅんさん OK）。
//   最初の画面（ParentsTop）：1つの文 → 学年 → ①すること ②届くもの ③お金がかかる場面 → はじめ方
//   その下：見守り方 → くわしい説明（いままでの /parents の中身。文は変えていない。もとの最初の画面の文は「費用の比較」に入れる）
// /parents（lib/toc/flags.ts の TOC_LIVE.parents が true のとき）と、確認用の /parents/v2 の両方から使う。
// 値段・期限は lib/toc/scenes.ts（もとの定義を読む）。画面の見本の問いは、本物の単元の確認の問いの1問め。

const SITE = "https://app.bluespring.co.jp";

// 見本のカード（実在のお子さんの記録ではない。/learn/hogosha と同じもの。日付は固定）
const SAMPLE_REPORT = reportHref({
  date: "2026-12-16",
  items: [
    { unit: "j-math-1-seifu", pre: 1, post: 3, total: 3, teach: { pick: true, judge: true } },
    { unit: "j-sci-1-kazan", pre: 2, post: 3, total: 3, teach: null },
  ],
});

/** お子さんに送る文。学年は聞かずに /start（学年をえらぶ入口）へ */
const CHILD_MESSAGE = `小学校から高校までの授業とテストが、無料で、登録なしで使えるサイトがあるよ。1つやってみて、きょうの記録を見せてね → ${SITE}/start`;

const DOES_COMMON = ["読む前に、確認の問いを3問ためす", "図と授業で、わからなかった所を読む", "まちがえているキャラクター「ハル」に、正しく教える"];
const GETS_COMMON = [
  "お子さんが送る「きょうの記録」のカード（学んだ単元、読む前とあとの正解の数、ハルに教えたかどうか）",
  "名前・学校・メールアドレスは入りません。記録はサーバーに保存せず、リンクの中にだけ入っています",
];
const NO_AD = "授業・テスト・プリントのページには、有料の案内を出していません。";
// アオハル プラスルームの公開のあとは、直前コースだけのお申し込みは無い（プラスルームにふくめた。lib/station/course-pass.ts の courseMoved と同じスイッチ）。文も、そちらに合わせる
const MOVED = TOC_LIVE.plusRoom;
const GETS_PAID = MOVED
  ? `${PLUS.full}を使っているときは、週のまとめのメール（学習した日・読んだ授業・受けた模試の数。点数は入りません）`
  : "直前コースを申し込んだときは、保護者の方に見せる週の報告";

// 出す場面は、売っている期間で変わる（lib/toc/scenes.ts が、いまの日時で決める）。このページは1時間ごとに作り直す
// jishu：見守りつきの自習を、新しい名前（アオハル自習室）で出すか（確認用のページでは、スイッチの前でも出す）
function buildData(jishu: boolean): ParentsTopData {
  const view = (grade: Grade, v: Omit<GradeView, "sample" | "scenes">): GradeView => {
    const scenes = scenesFor(grade, undefined, { jishu });
    // 料金の図（アオハル プラスルームの公開のあと）の、プラスルームの箱の下に出す「お子さんの画面を見る」。入試直前の伴走は、コースを出している学年だけ
    const course = scenes.find((s) => s.key === "nyushi-chu" || s.key === "nyushi-ko");
    const kidLinks = [
      { label: "あなたの部屋", href: PLUS.path },
      { label: `自習室の「${JISHU.free}」`, href: JISHU.room },
      ...(course ? [{ label: course.step.label, href: course.step.href }] : []),
    ];
    // 場面が1つでもあれば、「有料のコースは、ありません」とは書かない
    return { sample: sampleOf(grade), scenes, ...v, none: scenes.length ? null : v.none, kidLinks };
  };
  return {
    reportHref: SAMPLE_REPORT,
    message: CHILD_MESSAGE,
    // 新しい料金の図と「1枚でわかる」（アオハル プラスルームの公開のあとだけ。それまでは、前の形のまま）
    map: MOVED ? priceMap(siteNumbers().lecture) : null,
    grades: {
      sho: view("sho", {
        does: [...DOES_COMMON, "単元模試と、印刷できるプリントで、もう一度たしかめる"],
        // プラスルームは、小学生も使える（公開のあと）
        gets: MOVED ? [...GETS_COMMON, GETS_PAID] : GETS_COMMON,
        none: "小学生のお子さん向けの有料のコースは、ありません。授業・単元模試・プリントを、無料で使えます。",
        note: NO_AD,
      }),
      chu: view("chu", {
        does: [...DOES_COMMON, "定期テストの前は、範囲の単元を、まとめ・一問一答・プリントで復習する", "中学3年生は、5教科の公立高校入試模試で、いまの力を確かめる"],
        gets: [...GETS_COMMON, GETS_PAID],
        none: null,
        note: MOVED
          ? `${NO_AD}${PLUS.full}のお申し込みは、保護者の方のページからだけできます（お子さんの画面に、支払いのボタンはありません）。`
          : `${NO_AD}高校入試の直前コースは、お子さんの画面に支払いのボタンはなく、保護者の方あてのリンクからだけ申し込めます。`,
      }),
      ko: view("ko", {
        does: [...DOES_COMMON, "共通テスト模試・大学別の模試で、いまの力を確かめる", "志望理由書・小論文を書いて、AIの添削で直す（総合型選抜・学校推薦型選抜）"],
        gets: [...GETS_COMMON, GETS_PAID],
        none: null,
        note: MOVED
          ? `${NO_AD}書類・面接（Pro・受験シーズンパス）は、お子さん本人も申し込めます。${PLUS.full}のお申し込みは、保護者の方のページからです。`
          : `${NO_AD}書類・面接と直前コースは、お子さん本人も申し込めます。保護者の方が払うときは、お子さんが作るリンク（24時間有効）を開いてください。保護者の方の登録は要りません。`,
      }),
    },
  };
}

const TIPS: [string, string][] = [
  ["はじめの日だけ、いっしょに", "最初の1単元を始めるところまで、横にいる。あとは本人が、1日1単元ずつ進めます。"],
  ["時間より「いつやるか」を決める", "「朝ごはんのあと」「おふろの前」のように、毎日することの前後に置くと、始める時刻を思い出しやすくなります。1単元（読む → 3問）は、10〜15分くらいが目安です。"],
  ["休んだ日を責めない", "続きから、いつでも始められます。帰省や行事の日は休みでかまいません。"],
];
const WORDS: [string, string][] = [
  ["何点だった？", "きょうは、どの単元？"],
  ["早くやりなさい", "何時からにする？"],
  ["わかった？", "1つ、教えてくれる？"],
];

function Mimamori({ offer }: { /** 見守りコースのご案内を出すか */ offer: boolean }) {
  const PAID = paidWatch();
  return (
    <section id="mimamori" className="scroll-mt-16 border-t border-[#15172B]/15 bg-[#FFFBE6] py-10 text-[#15172B] print:bg-white">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <h2 className="m-0 text-[19px] font-black">おうちでの見守り方</h2>
        <ol className="m-0 mt-3 grid list-none gap-2.5 p-0 md:grid-cols-3">
          {TIPS.map(([t, d], i) => (
            <li key={t} className="rounded-[14px] border-[1.5px] border-[#15172B] bg-white p-3.5">
              <p className="m-0 flex items-start gap-2 text-[14.5px] font-black leading-snug">
                <span aria-hidden="true" className="flex h-6 w-6 flex-none items-center justify-center rounded-full bg-[#1533B8] text-[12px] text-white">
                  {i + 1}
                </span>
                {t}
              </p>
              <p className="m-0 mt-1.5 text-[13px] leading-relaxed text-[#3A3D55]">{d}</p>
            </li>
          ))}
        </ol>
        <p className="m-0 mt-4 text-[14px] font-black text-[#1533B8]">声のかけ方の例</p>
        <ul className="m-0 mt-1 grid list-disc gap-1 pl-5 text-[13.5px] leading-relaxed md:grid-cols-3 md:gap-x-6">
          {WORDS.map(([a, b]) => (
            <li key={a}>
              「{a}」のかわりに「{b}」
            </li>
          ))}
        </ul>
        {/* 見守りコース（2026-12-30 受付を始めた）。「見守り方」を読んだ保護者の方に、記録で見守る方法として出す。受付の前・前の名前のときは出さない */}
        {/* アオハル プラスルームの公開のあと：見守りコースのかわりに、プラスルームの「見守りの設定」を出す（lib/station/paid.ts。中身は lib/plus/watch.ts） */}
        {offer && PAID.moved && (
          <div className="mt-5 rounded-[18px] border-[1.5px] border-[#15172B] bg-white p-4 shadow-[4px_4px_0_#15172B] sm:flex sm:items-center sm:gap-5 sm:p-5 print:hidden">
            <div className="min-w-0 flex-1">
              <p className="m-0 text-[12px] font-black text-[#1533B8]">{PLUS.full}｜小学生〜高校生</p>
              <h3 className="m-0 mt-0.5 text-[18px] font-black leading-snug">声をかけるかわりに、記録で見守る「{PAID.name}」</h3>
              <p className="m-0 mt-1.5 text-[13.5px] leading-relaxed text-[#3A3D55]">
                学習の記録を残して続ける「{PLUS.full}」では、ご家庭で決めた時刻に、お子さんが自習室に入ったかを記録して、未着のお知らせ・当日の報告を、保護者の方にメールでお届けします。月曜の朝には、週のまとめも届きます。書くのは、入室の時刻と数だけです。人は同席せず、教科は教えません。
              </p>
              <p className="m-0 mt-1.5 text-[13px] font-black">
                {plusPriceLine()}・入会金なし
                <span className="ml-1 font-bold text-[#5A5D73]">（自習室の「{JISHU.free}」は無料。はじめの{PLUS.trialDays}日は、お試しです）</span>
              </p>
            </div>
            <TrackedLink href={PAID.href} event="jishu_cta_click" params={{ to: PAID.to, place: "parents_mimamori" }} className="mt-3 inline-flex min-h-[52px] w-full flex-none items-center justify-center rounded-[14px] bg-[#1533B8] px-5 text-[15.5px] font-black text-white no-underline shadow-[0_4px_0_#0B1F7A] sm:mt-0 sm:w-auto">
              届くメールと料金を見る →
            </TrackedLink>
          </div>
        )}
        {offer && !PAID.moved && (
          <div className="mt-5 rounded-[18px] border-[1.5px] border-[#15172B] bg-white p-4 shadow-[4px_4px_0_#15172B] sm:flex sm:items-center sm:gap-5 sm:p-5 print:hidden">
            <div className="min-w-0 flex-1">
              <p className="m-0 text-[12px] font-black text-[#1533B8]">{JISHU.name}｜小学生〜高校生</p>
              <h3 className="m-0 mt-0.5 text-[18px] font-black leading-snug">声をかけるかわりに、記録で見守る「{JISHU.paid}」</h3>
              <p className="m-0 mt-1.5 text-[13.5px] leading-relaxed text-[#3A3D55]">
                ご家庭で決めた時刻に、お子さんが自習室に入ったかを記録して、未着のお知らせ・当日の報告・週の報告を、保護者の方にメールでお届けします。毎週、図でみる1枚レポートも。人は同席せず、教科は教えません。
              </p>
              <p className="m-0 mt-1.5 text-[13px] font-black">
                月額{MIMAMORI.priceJpy.toLocaleString("ja-JP")}円（税込）・いつでも解約・入会金なし
                <span className="ml-1 font-bold text-[#5A5D73]">（自習室の「{JISHU.free}」は無料）</span>
              </p>
            </div>
            <TrackedLink href={JISHU.mimamori} event="jishu_cta_click" params={{ to: "mimamori", place: "parents_mimamori" }} className="mt-3 inline-flex min-h-[52px] w-full flex-none items-center justify-center rounded-[14px] bg-[#1533B8] px-5 text-[15.5px] font-black text-white no-underline shadow-[0_4px_0_#0B1F7A] sm:mt-0 sm:w-auto">
              届くメールと料金を見る →
            </TrackedLink>
          </div>
        )}
        <p className="m-0 mt-2 text-[12.5px] leading-relaxed text-[#3A3D55]">
          合う言い方は、ご家庭でちがいます。学校の宿題があるときは、そちらを先にしてください。
          <Link href="/learn/hogosha" className="ml-1 font-bold text-[#1533B8] underline underline-offset-2">
            学び方と届く記録を、くわしく見る
          </Link>
        </p>
      </div>
    </section>
  );
}

const INDEX: [string, string][] = [
  ["#season", "受験シーズンパス"],
  ["#course", "直前コース"],
  ["#gakushubin", "ラーニングトレイン"],
  ["#hiyo", "費用の比較"],
  ["#shitsumon", "よくある質問"],
];

export function ParentsV2({ preview = false }: { /** 確認用のURL（/parents/v2）で開いたとき。数を分けておく */ preview?: boolean }) {
  return (
    <main className="flex-1">
      <SeasonLand event="parents_view" id={preview ? "v2_preview" : "v2"} />
      <ParentsTop data={buildData(jishuLive(preview))} />
      <Mimamori offer={jishuLive(preview) && MIMAMORI.open} />
      <nav aria-label="くわしい説明" className="border-t border-slate-200 bg-white py-6 print:hidden">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="text-base font-bold text-slate-900">くわしい説明</h2>
          <p className="mt-1 text-xs leading-relaxed text-slate-500">
            お子さんから「保護者にお願いする」のリンクが届いた方は、ここから。{MOVED ? "「受験シーズンパス」と「費用の比較」は、高校生の「受験の書類と面接」のくわしい説明です。" : ""}
          </p>
          <ul className="m-0 mt-3 flex list-none flex-wrap gap-2 p-0">
            {INDEX.map(([href, label]) => (
              <li key={href}>
                <a href={href} className="inline-flex min-h-[44px] items-center rounded-full border border-slate-300 bg-white px-4 text-sm font-bold text-slate-700">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
      <ParentsLower lead />
    </main>
  );
}
