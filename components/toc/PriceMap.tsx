import Link from "next/link";
import { StepIcon, type IconName } from "@/components/plus/figures";
import type { PriceMapData } from "@/lib/toc/price-map";

// 「料金のしくみ」の図（2026-12-31 じゅんさんの依頼：料金体系を新しくして、図でわかるように）。
//   0円の土台（教科の勉強と模試）＋ 必要な人だけの2つ（アオハル プラスルーム／受験の書類と面接）＋ お金がかかるまでの流れ。
// /start（どの案にも同じもの）と /parents（学年をえらぶと、その学年に関係するものだけ）で使う。値は lib/toc/price-map.ts。
// アオハル プラスルームの公開のあと（TOC_LIVE.plusRoom）にだけ、呼ぶ側が出す。
// 書くのは、事実と値段だけ（順位・合格・成績の向上を約束する言葉は書かない。ほかの会社の名前は出さない）。
// プラスルームのお申し込みは、保護者の方のページ（/plus/hogosha）だけ。ここには、申し込みのボタンを置かない（案内のリンクだけ）。

const tag = "rounded-full border-[1.5px] border-[#15172B] bg-white px-2 py-0.5 text-[11px] font-black leading-snug text-[#15172B]";
const opt = "rounded-[10px] border border-[#15172B]/25 bg-white px-2.5 py-1.5 text-[12.5px] leading-snug";
const link = "inline-flex min-h-[44px] items-center text-[13.5px] font-black text-[#1533B8] underline underline-offset-2";

/** 大きな値段（数字を大きく、単位を小さく） */
function Price({ pre, n, post, sub }: { pre?: string; n: string; post: string; sub?: string }) {
  return (
    <p className="m-0 flex-none whitespace-nowrap text-right font-black leading-none text-[#15172B]">
      {pre && <span className="mr-0.5 text-[13px]">{pre}</span>}
      <span className="text-[38px] tracking-tight">{n}</span>
      <span className="ml-0.5 text-[15px]">{post}</span>
      {sub && <span className="mt-1 block text-[10.5px] font-bold text-[#3A3D55]">{sub}</span>}
    </p>
  );
}

function Feature({ icon, title, text }: { icon: IconName; title: string; text: string }) {
  return (
    <li className="flex min-w-0 items-start gap-2">
      <StepIcon name={icon} className="h-8 w-8 flex-none" />
      <span className="min-w-0 text-[12.5px] leading-snug">
        <b className="block text-[13.5px] font-black">{title}</b>
        <span className="text-[#3A3D55]">{text}</span>
      </span>
    </li>
  );
}

export function PriceMap({
  d,
  face,
  grade,
  wide = false,
  bare = false,
  kidLinks,
  className = "",
}: {
  d: PriceMapData;
  /** start＝はじめての方へ（生徒も見る）／parent＝保護者の方へ */
  face: "start" | "parent";
  /** 保護者の方のページで、えらんでいる学年（小・中は、受験の書類と面接を出さない） */
  grade?: "sho" | "chu" | "ko";
  /** 広いページ（/parents）：2つの箱を横にならべる */
  wide?: boolean;
  /** 題（図でみる・料金のしくみ）を出さない（呼ぶ側の箱に、もう題があるとき） */
  bare?: boolean;
  /** プラスルームの箱の下に出す「お子さんの画面を見る」のリンク（保護者の方のページ） */
  kidLinks?: { label: string; href: string }[];
  className?: string;
}) {
  const docs = grade === undefined || grade === "ko";
  const course = d.plus.course && grade !== "sho";
  const n = docs ? 2 : 1;
  const flow: { title: string; text: string; price: string; paid?: boolean }[] = [
    { title: "無料登録する", text: "メールアドレスだけ。お試しが始まります。", price: "0円" },
    { title: `${d.plus.trialDays}日、使ってみる`, text: "カードの登録は要りません。", price: "0円" },
    { title: "続けるときだけ、申し込む", text: "保護者の方のページから。自動では、始まりません。", price: `月${d.plus.monthly}円から`, paid: true },
    { title: "やめたいときは", text: "メールで届く「設定ページ」から、解約できます。", price: "いつでも" },
  ];
  return (
    <div className={`text-[#15172B] ${className}`}>
      {!bare && (
        <>
          <p className="m-0 w-fit rounded-full bg-[#15172B] px-2.5 py-0.5 text-[11.5px] font-black text-[#FFE45C]">図でみる</p>
          <h2 className="m-0 mt-1.5 text-[21px] font-black leading-snug">料金のしくみ</h2>
        </>
      )}
      <p className={`m-0 text-[13.5px] leading-relaxed text-[#3A3D55] ${bare ? "" : "mt-1"}`}>
        教科の勉強と模試は、0円です。お金がかかるのは、下の{n === 2 ? "2つ" : "1つ"}だけ。えらばなければ、0円のままです。
      </p>

      {/* ---- 0円の土台 ---- */}
      <div className="mt-3 rounded-[18px] border-2 border-[#15172B] bg-[#E7F6EC] p-3.5 shadow-[4px_4px_0_#15172B] sm:p-4 print:shadow-none">
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <StepIcon name="book" className="h-11 w-11 flex-none" />
            <div className="min-w-0">
              <p className="m-0 text-[11.5px] font-black text-[#11643A]">だれでも・ずっと</p>
              <p className="m-0 text-[18px] font-black leading-snug">教科の勉強と模試</p>
            </div>
          </div>
          <Price n="0" post="円" />
        </div>
        <ul className="m-0 mt-2.5 flex list-none flex-wrap gap-1.5 p-0">
          {[`図解の授業 ${d.units}単元`, "ドリル・単元模試", "入試の形の模試", "さかのぼり（前の学年へ戻る）", "自習室の「自由席」", "プリントの印刷"].map((x) => (
            <li key={x} className={tag}>
              {x}
            </li>
          ))}
        </ul>
        <p className="m-0 mt-2 text-[12.5px] leading-relaxed text-[#2A2D45]">
          小学校から高校まで。登録なしで始められます。入試の形の模試の2回目からと、自習室は、無料登録（メールアドレスだけ・カードの登録なし）で使えます。
        </p>
      </div>

      {/* ---- つなぎ ---- */}
      <div aria-hidden="true" className="flex items-center justify-center gap-2 py-1.5">
        <span className="h-5 w-[2px] bg-[#15172B]" />
      </div>
      <p className="m-0 mx-auto flex w-fit items-center gap-1.5 rounded-full border-2 border-[#15172B] bg-white px-3 py-1 text-[12.5px] font-black">
        <span aria-hidden="true" className="flex h-5 w-5 items-center justify-center rounded-full bg-[#15172B] text-[14px] leading-none text-white">
          ＋
        </span>
        必要な人だけ、足せます
      </p>
      <div aria-hidden="true" className="flex items-center justify-center py-1.5">
        <span className="h-5 w-[2px] bg-[#15172B]" />
      </div>

      <div className={`grid gap-3 ${wide && docs ? "md:grid-cols-2" : ""}`}>
        {/* ---- アオハル プラスルーム ---- */}
        <div className="min-w-0 overflow-hidden rounded-[18px] border-2 border-[#15172B] bg-white shadow-[4px_4px_0_#15172B] print:shadow-none">
          <div className="bg-[#FFE45C] p-3.5 sm:p-4">
            <p className="m-0 flex flex-wrap gap-1">
              <span className={tag}>小学生〜高校生</span>
              <span className={tag}>お申し込みは、保護者の方</span>
            </p>
            <div className="mt-2 flex items-end justify-between gap-3">
              <div className="min-w-0">
                <p className="m-0 text-[18px] font-black leading-snug">{d.plus.name}</p>
                <p className="m-0 text-[12.5px] font-bold leading-snug text-[#2A2D45]">学習の記録を残して、続ける</p>
              </div>
              <Price pre="月" n={d.plus.monthly} post="円" sub="税込・いつでも解約" />
            </div>
          </div>
          <div className="p-3.5 sm:p-4">
            <ul className="m-0 grid list-none gap-2 p-0">
              <Feature icon="chart" title="記録が残る" text="読んだ授業・模試の点・まちがいノート。どの端末でも、続きから。" />
              <Feature icon="flag" title="目標から、きょうやること" text="次のテストの日を決めると、きょうのクエストが毎日出ます。" />
              <Feature icon="mail" title="保護者の方にメール" text="週のまとめ（月曜の朝）と、決めた時刻に自習室へ入ったかのお知らせ。" />
              {face === "parent" && course && <Feature icon="clock" title="入試直前の伴走" text="模試で診断して、入試の日までの計画を毎週作り直します（2週目から）。" />}
              {face === "parent" && <Feature icon="star" title="教科のAIの回数がふえる" text={`なぜなぜ先生などが、1日${d.plus.ai.plus}回ずつ（申し込みなしは1日${d.plus.ai.guest}回ずつ。合わせて月${d.plus.ai.cap}回まで）。`} />}
            </ul>
            <p className="m-0 mt-2.5 rounded-[10px] bg-[#E7F6EC] px-2.5 py-2 text-[12.5px] font-bold leading-relaxed text-[#0B4A2A]">
              はじめの{d.plus.trialDays}日は0円（カードの登録なし）。終わっても、自動でお支払いは始まりません。
            </p>
            <ul className="m-0 mt-2 grid list-none gap-1.5 p-0">
              <li className={opt}>
                <b>家族プラン</b>
                <span className="ml-1.5 font-black text-[#1533B8]">月{d.plus.family}円</span>
                <span className="ml-1 text-[#3A3D55]">お子さん{d.plus.kids}人まで</span>
              </li>
              <li className={opt}>
                <b>1年パス</b>
                <span className="ml-1.5 font-black text-[#1533B8]">{d.plus.year}円</span>
                <span className="ml-1 text-[#3A3D55]">1回払い・自動更新なし</span>
              </li>
            </ul>
            <p className="m-0 mt-2 text-[12px] leading-relaxed text-[#5A5D73]">
              申し込みなしの人の学習の記録は、{d.plus.wiped ? "" : `${d.plus.wipeDay}から、`}その日かぎりです（朝{d.plus.wipeHour}時に消えます）。授業・ドリル・模試は、そのまま使えます。
            </p>
            <Link href={d.plus.href} className={link}>
              {face === "parent" ? "届くメールと、お申し込みを見る →" : "保護者の方のページを見る →"}
            </Link>
            {kidLinks && kidLinks.length > 0 && (
              <p className="m-0 text-[12.5px] leading-relaxed text-[#3A3D55] print:hidden">
                お子さんの画面を見る：
                {kidLinks.map((k, i) => (
                  <span key={k.href}>
                    {i > 0 && " ／ "}
                    <Link href={k.href} className="font-bold text-[#1533B8] underline underline-offset-2">
                      {k.label}
                    </Link>
                  </span>
                ))}
              </p>
            )}
          </div>
        </div>

        {/* ---- 受験の書類と面接 ---- */}
        {docs && (
          <div className="min-w-0 overflow-hidden rounded-[18px] border-2 border-[#15172B] bg-white shadow-[4px_4px_0_#15172B] print:shadow-none">
            <div className="bg-[#DCE4FF] p-3.5 sm:p-4">
              <p className="m-0 flex flex-wrap gap-1">
                <span className={tag}>主に高校生</span>
                <span className={tag}>総合型選抜・学校推薦型選抜</span>
              </p>
              <div className="mt-2 flex items-end justify-between gap-3">
                <div className="min-w-0">
                  <p className="m-0 text-[18px] font-black leading-snug">受験の書類と面接</p>
                  <p className="m-0 text-[12.5px] font-bold leading-snug text-[#2A2D45]">志望理由書・小論文の添削、面接練習（AI）</p>
                </div>
                <Price pre="1通" n={d.docs.ticket} post="円から" sub="税込" />
              </div>
            </div>
            <div className="p-3.5 sm:p-4">
              <p className="m-0 rounded-[10px] bg-[#E7F6EC] px-2.5 py-2 text-[12.5px] font-bold leading-relaxed text-[#0B4A2A]">無料登録で、添削 月2本・面接練習 月1回までは0円です。</p>
              <ul className="m-0 mt-2 grid list-none gap-1.5 p-0">
                <li className={opt}>
                  <b>この1通だけ</b>
                  <span className="ml-1.5 font-black text-[#1533B8]">{d.docs.ticket}円</span>
                  <span className="ml-1 text-[#3A3D55]">書き直したあとの見直し1回つき</span>
                </li>
                <li className={opt}>
                  <b>Pro</b>
                  <span className="ml-1.5 font-black text-[#1533B8]">月{d.docs.pro}円</span>
                  <span className="ml-1 text-[#3A3D55]">添削と面接練習が何度でも・いつでも解約</span>
                </li>
                {d.docs.season && (
                  <li className={opt}>
                    <b>受験シーズンパス</b>
                    <span className="ml-1.5 font-black text-[#1533B8]">{d.docs.season.price}円</span>
                    <span className="ml-1 text-[#3A3D55]">{d.docs.season.until}まで・1回払い・自動更新なし</span>
                  </li>
                )}
              </ul>
              <p className="m-0 mt-2 text-[12px] leading-relaxed text-[#5A5D73]">
                払う人：本人、または保護者の方。Pro{d.docs.season ? "・受験シーズンパス" : ""}には、{d.plus.name}もふくまれます。教科の勉強のために、これを買う必要はありません。
              </p>
              {face === "parent" ? (
                <a href="#season" className={link}>
                  受験シーズンパスについて ↓
                </a>
              ) : (
                <Link href="/tensaku" className={link}>
                  書いた文章を、貼ってみる（登録なしで3つ指摘）→
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
      {!docs && <p className="m-0 mt-2 text-[12px] leading-relaxed text-[#5A5D73]">「受験の書類と面接」（志望理由書・小論文の添削、面接練習。1通{d.docs.ticket}円から）は、高校生向けです。</p>}

      {/* ---- お金がかかるまでの流れ（プラスルーム） ---- */}
      <div className="mt-4 rounded-[16px] border-[1.5px] border-[#15172B] bg-[#FBF8EE] p-3.5 sm:p-4 print:bg-white">
        <p className="m-0 text-[14.5px] font-black">{d.plus.name}：お金がかかるまでの流れ</p>
        <ol className={`m-0 mt-2 grid list-none grid-cols-2 gap-2 p-0 ${wide ? "md:grid-cols-4" : ""}`}>
          {flow.map((f, i) => (
            <li key={f.title} className={`min-w-0 rounded-[12px] border-[1.5px] p-2.5 ${f.paid ? "border-[#15172B] bg-[#FFE45C]" : "border-[#15172B]/25 bg-white"}`}>
              <p className="m-0 flex items-center justify-between gap-2">
                <span aria-hidden="true" className="flex h-6 w-6 flex-none items-center justify-center rounded-full bg-[#15172B] text-[12px] font-black text-white">
                  {i + 1}
                </span>
                <span className={`rounded-full px-2 py-0.5 text-[11.5px] font-black ${f.paid ? "bg-[#15172B] text-white" : "bg-[#E7F6EC] text-[#11643A]"}`}>{f.price}</span>
              </p>
              <p className="m-0 mt-1.5 text-[13.5px] font-black leading-snug">{f.title}</p>
              <p className="m-0 mt-0.5 text-[12px] leading-relaxed text-[#3A3D55]">{f.text}</p>
            </li>
          ))}
        </ol>
        <p className="m-0 mt-2 text-[12.5px] font-bold leading-relaxed">申し込まないときは、0円のままです。勝手に有料になることは、ありません。</p>
      </div>
    </div>
  );
}
