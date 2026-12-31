import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { PrintButton } from "@/components/station/PrintButton";
import { LECTURES } from "@/lib/lecture";
import { UNITS as JUGYO_UNITS } from "@/lib/jugyo";
import { TSUKKOMI_UNITS } from "@/lib/tsukkomi";
import { OSHIERU_UNITS } from "@/lib/oshieru";
import { OSHIERU_LIMITS } from "@/lib/oshieru/limits";
import { PLUS } from "@/lib/plus/config";
import { wipeDayLabel } from "@/lib/plus/notice";
import { PLAN_NAME } from "@/lib/team-pass/pricing";
import { TOC_LIVE } from "@/lib/toc/flags";
import { SENSEI_DOCS, SENSEI_HOME, getSenseiDoc } from "@/lib/learn/sensei";

// /learn/sensei/[doc]: 先生向けのひな形を A4 1枚で表示する。印刷・PDF保存して使う。
//   【 】の欄は画面で書きこめる (contentEditable)。印刷すると、上の操作部分と固定ボタンは紙に出ない。
//   数字 (単元数・オシエルの回数) はデータから出す。変わってもひな形が古くならないように。

export function generateStaticParams() {
  return SENSEI_DOCS.map((d) => ({ doc: d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ doc: string }>;
}): Promise<Metadata> {
  const d = getSenseiDoc((await params).doc);
  if (!d) return {};
  const url = `https://app.bluespring.co.jp${SENSEI_HOME}/${d.slug}`;
  const title = `${d.title}（${d.who}・無料）｜アオハルラーン｜アオハルOS`;
  const description = `${d.lead}印刷・PDF保存して使えます。登録は要りません。`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url },
  };
}

// 書きこめる欄
function Blank({ children, w = "8em" }: { children: ReactNode; w?: string }) {
  return (
    <span
      contentEditable
      suppressContentEditableWarning
      style={{ minWidth: w }}
      className="inline-block border-b border-dashed border-[#15172B] px-1 text-[#1533B8] outline-none focus:bg-[#EEF1FC] print:border-solid print:text-[#15172B]"
    >
      {children}
    </span>
  );
}

function Sheet({ children }: { children: ReactNode }) {
  return (
    <article className="mx-auto box-border w-full max-w-[800px] bg-white px-6 py-8 text-[#15172B] shadow-[0_2px_12px_rgba(0,0,0,0.08)] sm:px-12 sm:py-10 print:max-w-none print:p-0 print:shadow-none">
      {children}
    </article>
  );
}

function Foot() {
  return (
    <div className="mt-6 flex items-center gap-4 border-t-2 border-[#15172B] pt-4">
      <div className="min-w-0 flex-1 text-[12px] leading-[1.7]">
        <p className="m-0 text-[16px] font-black">アオハルラーン</p>
        <p className="m-0">app.bluespring.co.jp/learn</p>
        <p className="m-0 text-[#4A4D63]">
          運営：株式会社ブルースプリング　お問い合わせ：pr@bluespring.co.jp
        </p>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/qr-learn.svg"
        alt="app.bluespring.co.jp/learn を開くQRコード"
        width={84}
        height={84}
        className="shrink-0"
      />
    </div>
  );
}

const h2 = "m-0 mt-5 text-[15px] font-black";
const p = "m-0 mt-1.5 text-[13px] leading-[1.8]";

function Guide() {
  const g = OSHIERU_LIMITS.guest;
  const f = OSHIERU_LIMITS.free;
  const per = (x: string) => (x === "day" ? "1日" : "1か月");
  // 登録した人の回数。プラスルームの公開のあとは、プラスルーム（お試し中もふくむ）の回数を言う（lib/plus/ai-rules.ts）
  const second = TOC_LIVE.plusRoom ? `${PLUS.name}：${per(OSHIERU_LIMITS.plus.per)}${OSHIERU_LIMITS.plus.n}回` : `無料登録：${per(f.per)}${f.n}回`;
  const doors = [
    {
      k: "読む",
      n: "図解レクチャー",
      d: `図解と物語で単元の全体をつかむ。${LECTURES.length}単元。`,
    },
    {
      k: "聞く",
      n: "ちょっと待った授業",
      d: `2人のかけあいの授業を聞く。${JUGYO_UNITS.length}単元。`,
    },
    {
      k: "ツッコむ",
      n: "ツッコミ学習法",
      d: `ボケのまちがいを見つけて直す。いまは一部の単元（${TSUKKOMI_UNITS.length}単元）。`,
    },
    {
      k: "教える",
      n: "オシエル",
      d: `AIの生徒「ハル」に説明し、正確さ・わかりやすさ・たとえ／例・つまずきへの対応の4つで確かめる。${OSHIERU_UNITS.length}単元。`,
    },
  ];
  return (
    <Sheet>
      <p className="m-0 text-[12px] font-black tracking-[0.2em] text-[#1533B8]">
        先生向け
      </p>
      <h1 className="m-0 mt-1 text-[26px] font-black leading-snug">
        アオハルラーン　授業で使う1枚ガイド
      </h1>
      <p className={p}>
        小・中・高の単元を、スマホやパソコンで読む教科書です。1つの単元に、4つの入り口があります。
      </p>
      <table className="mt-3 w-full border-collapse text-[12.5px] leading-[1.6]">
        <tbody>
          {doors.map((x) => (
            <tr key={x.k} className="border-t border-[#D6D4CA]">
              <th className="w-[5.5em] py-1.5 pr-2 text-left align-top font-black">
                {x.k}
              </th>
              <td className="w-[10em] py-1.5 pr-2 align-top font-bold">
                {x.n}
              </td>
              <td className="py-1.5 align-top">{x.d}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2 className={h2}>授業での使い方の例</h2>
      <ol className="m-0 mt-1.5 grid list-decimal gap-1 pl-5 text-[13px] leading-[1.75]">
        <li>
          <b>導入（5分）</b>
          ：図解レクチャーを画面に映して、きょうの単元の全体を見る。
        </li>
        <li>
          <b>家庭学習</b>
          ：ちょっと待った授業を1本聞いてくる。ツッコミ学習法がある単元は、まちがい直しも。
        </li>
        <li>
          <b>まとめ（10分）</b>
          ：オシエルで、AIの生徒に説明できるか確かめる。説明できなかったところが、次の授業の材料になる。
        </li>
      </ol>
      <p className={p}>
        きょう使う単元：
        <Blank w="16em">【学年・教科・単元名】</Blank>
      </p>

      <h2 className={h2}>はじめる前に知っておくこと</h2>
      <ul className="m-0 mt-1.5 grid list-disc gap-1 pl-5 text-[13px] leading-[1.75]">
        <li>
          登録は要りません。生徒の名前など、個人の情報を入れる必要はありません。
        </li>
        <li>
          オシエルの会話はサーバーに保存しません。端末には、単元・日付・評価だけが残ります。
        </li>
        <li>
          オシエルでAIと話す回数には上限があります（登録なし：{per(g.per)}
          {g.n}回、{second}）。登録なしの回数は、同じネットワークからの利用でまとめて数えるため、校内のネットワークではすぐに上限になることがあります。読む・聞く・ツッコむに回数の上限はありません。
        </li>
        {TOC_LIVE.plusRoom && (
          <li>
            学習の記録（読んだ授業・模試の点など）は、お申し込みのない人は、{wipeDayLabel()}から、その日かぎりです（朝{PLUS.dayStartsAtHour}時に消えます）。その日の学習は、「きょうの記録」のカードや、記録用紙（ひな形）で残せます。{PLAN_NAME}の席がある生徒さんは、記録が残ります。
          </li>
        )}
        <li>画面は開発中のものをふくみ、表示が変わることがあります。</li>
      </ul>
      <p className={p}>
        単元をさがす：学校の教科の地図（app.bluespring.co.jp/learn/school）
      </p>
      <Foot />
    </Sheet>
  );
}

function Oshirase() {
  return (
    <Sheet>
      <div className="flex flex-wrap justify-between gap-2 text-[13px]">
        <span>保護者の皆さまへ</span>
        <span>
          <Blank w="9em">【日付】</Blank>
        </span>
      </div>
      <p className="m-0 mt-1 text-right text-[13px] leading-[1.9]">
        <Blank w="12em">【学校名】</Blank>
        <br />
        <Blank w="6em">【学年・組】</Blank>　担任{" "}
        <Blank w="6em">【名前】</Blank>
      </p>
      <h1 className="m-0 mt-4 text-center text-[22px] font-black leading-snug">
        学習アプリ「アオハルラーン」を使います
      </h1>
      <p className="m-0 mt-4 text-[13.5px] leading-[1.9]">
        <Blank w="10em">【いつから・どの教科で】</Blank>
        、授業や家での学習で、学習アプリ「アオハルラーン」を使います。小学校から高校までの単元を、スマホやパソコンで読む教科書です。図解で読む、授業を聞く、AIの生徒に説明して確かめる、などの方法で学べます。
      </p>

      <h2 className={h2}>ご家庭で使うとき</h2>
      <ul className="m-0 mt-1.5 grid list-disc gap-1 pl-5 text-[13px] leading-[1.8]">
        <li>
          下のQRコードか、app.bluespring.co.jp/learn
          を開くだけで使えます。登録は要りません。
        </li>
        <li>
          {TOC_LIVE.plusRoom
            ? "無料で始められます。一部の機能（学習の記録を残して続けるための部屋、作文のAI添削など）は有料で、保護者の方が申し込んだときだけ、料金がかかります。学校からお願いする学習で、有料の機能を使っていただく必要はありません。"
            : "無料で始められます。一部の機能（作文のAI添削など）は有料です。学校からお願いする学習で、有料の機能を使っていただく必要はありません。"}
        </li>
        {TOC_LIVE.plusRoom && (
          <li>
            学習の記録（読んだ授業・模試の点など）は、お申し込みがないときは、{wipeDayLabel()}から、その日かぎりです（朝{PLUS.dayStartsAtHour}時に消えます）。授業・ドリル・模試は、そのまま使えます。
          </li>
        )}
        <li>
          AIの生徒に説明する「オシエル」の会話は、サーバーに保存されません。お子さまの名前などを入れる必要もありません。
        </li>
      </ul>

      <h2 className={h2}>学校からのお願い</h2>
      <p className="m-0 mt-1.5 min-h-[5.5em] rounded-[8px] border border-dashed border-[#15172B] p-2 text-[13px] leading-[1.8]">
        <Blank w="100%">
          【例：週に2回、宿題として「ちょっと待った授業」を1本聞いてきてください。】
        </Blank>
      </p>
      <p className={p}>
        ご不明な点は、担任の
        <Blank w="6em">【名前】</Blank>
        までお知らせください。
      </p>
      <Foot />
    </Sheet>
  );
}

function Kiroku() {
  const rows = Array.from({ length: 14 }, (_, i) => i);
  return (
    <Sheet>
      <h1 className="m-0 text-center text-[22px] font-black leading-snug">
        家での学習の記録（アオハルラーン）
      </h1>
      <p className="m-0 mt-3 text-[13px] leading-[1.9]">
        学校名 <Blank w="10em">【学校名】</Blank>　学年・組{" "}
        <Blank w="5em">【　】</Blank>　名前 <Blank w="8em">【　】</Blank>
      </p>
      <p className="m-0 mt-1 text-[12.5px] leading-[1.7] text-[#3A3D55]">
        学んだ日ごとに1行書きます。使った入り口に○をつけてください。
      </p>
      <table className="mt-2 w-full border-collapse text-[12px] leading-[1.5]">
        <thead>
          <tr className="bg-[#F2F0EA]">
            <th className="w-[4.5em] border border-[#15172B] px-1 py-1">
              日付
            </th>
            <th className="w-[10em] border border-[#15172B] px-1 py-1">
              教科・単元
            </th>
            <th className="w-[9.5em] border border-[#15172B] px-1 py-1">
              使った入り口
            </th>
            <th className="border border-[#15172B] px-1 py-1">
              わかったこと・できたこと（ひとこと）
            </th>
            <th className="w-[4em] border border-[#15172B] px-1 py-1">時間</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((i) => (
            <tr key={i} className="h-[2.6em]">
              <td className="border border-[#15172B] px-1 text-right">／</td>
              <td className="border border-[#15172B] px-1" />
              <td className="border border-[#15172B] px-1 text-center text-[11px] tracking-[0.05em]">
                読・聞・ツ・教
              </td>
              <td className="border border-[#15172B] px-1" />
              <td className="border border-[#15172B] px-1 text-right text-[11px]">
                分
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="m-0 mt-1 text-[11px] leading-[1.6] text-[#4A4D63]">
        読＝図解レクチャー　聞＝ちょっと待った授業　ツ＝ツッコミ学習法（一部の単元）　教＝オシエル
      </p>
      <p className="m-0 mt-3 text-[13px] leading-[1.9]">
        保護者の確認　<Blank w="8em">【名前】</Blank>　　学校の確認{" "}
        <Blank w="8em">【　】</Blank>
      </p>
      <p className="m-0 mt-3 rounded-[8px] bg-[#F2F0EA] p-2.5 text-[11.5px] leading-[1.7]">
        アオハルラーンは、家などで使う学習の教材です。対面での指導は行っていません。この記録の扱いや、出席の扱いは、在籍する学校の校長先生の判断になります。
      </p>
      <Foot />
    </Sheet>
  );
}

export default async function Page({
  params,
}: {
  params: Promise<{ doc: string }>;
}) {
  const d = getSenseiDoc((await params).doc);
  if (!d) notFound();
  return (
    <main className="w-full flex-1 bg-[#EFEBE0] py-6 print:bg-white print:py-0">
      {/* 印刷のときは、画面に固定で出ているボタン類（無料登録など）を紙に出さない */}
      <style>{`@media print { [class~="fixed"] { display: none !important; } @page { size: A4; margin: 14mm; } }`}</style>
      <div className="mx-auto mb-4 max-w-[800px] px-4 print:hidden">
        <p className="m-0 text-[13px]">
          <Link href={SENSEI_HOME} className="font-black text-[#1533B8]">
            ← 先生向けのひな形へもどる
          </Link>
        </p>
        <p className="m-0 mt-2 text-[13px] leading-[1.8]">
          青い【
          】の欄は、ここで書きこめます。書きおえたら、印刷するかPDFで保存してください。
        </p>
        <PrintButton className="mt-3 min-h-[44px] cursor-pointer rounded-[12px] border-[1.5px] border-[#15172B] bg-[#15172B] px-4 text-[14px] font-black text-white" />
      </div>
      {d.slug === "guide" ? (
        <Guide />
      ) : d.slug === "oshirase" ? (
        <Oshirase />
      ) : (
        <Kiroku />
      )}
    </main>
  );
}
