import { MAX_OPEN } from "@/lib/billing/sale";
import { TOC_LIVE } from "@/lib/toc/flags";
import Link from "next/link";
import { PLUS } from "@/lib/plus/config";
import { wipeDayLabel } from "@/lib/plus/notice";
import { JISHU } from "@/lib/station/brand";
import { paidWatch } from "@/lib/station/paid";
import type { StartPrice } from "@/lib/toc/start-price";
import type { PriceMapData } from "@/lib/toc/price-map";
import { OnePage } from "@/components/toc/OnePage";
import { PvCard } from "@/components/pv/PvCard";
import { PriceMap } from "@/components/toc/PriceMap";

// /start の「無料でできること・有料でできること」の表と、有料の選び方。A・B・C どの案でも同じものを出す。

// 無料と有料の境目（2026-11-22 じゅんさんの依頼で「有料」の列を足して作り直し）。
// 境目は1本（2026-11-22 じゅんさん決定で入試模試の上限をなくした）：教科の勉強と模試は無料。お金がかかるのは「受験の書類と面接」だけ（時間配分の分析は Pro のおまけ）。
// 2026-11-23 直前コース（共通テスト・大学入試・公立高校入試・私立高校入試。各4,980円・1回払い）の販売に合わせて、境目を2本にした：
//   お金がかかるのは「受験の書類と面接」と「直前コースの2週目からの伴走」。授業・模試・診断・作戦表・最初の1週間の計画は無料のまま。
// 2026-12-29 値段・期限・売っているコースは lib/toc/start-price.ts（もとの定義から読む）。ここに数字を直に書かない。
//   Pro には直前コースは入らない。Max・受験シーズンパスには入る（lib/station/course-kinds.ts・course-pass.ts）。
// 回数は lib/exam/access.ts（模試）・lib/tensaku/full.ts（添削 月2本）と合わせる。面接練習（メンサツ）の無料は「1問体験（評価レポートつき）月1回」（2026-11-22 に interview.bluespring.co.jp の表示で確認）。
type Cell = string | true;
const table = (p: StartPrice): { group: string; note?: string; rows: [string, Cell, Cell, Cell][] }[] => [
  {
    group: "教科の勉強（小・中・高）",
    note: "回数の制限なし。有料でも中身は同じです",
    rows: [
      ["授業・図解・ドリル", true, true, true],
      ["単元模試", true, true, true],
      ["さかのぼり（前の学年の原因へ戻る）", true, true, true],
    ],
  },
  {
    group: "入試形式の模試",
    rows: [["公立高校入試模試・共通テスト模試", "1回", true, "◯＋時間配分の分析"]],
  },
  {
    group: "受験の書類と面接（主に高校生）",
    rows: [
      ["志望理由書・小論文の添削（AI）", "—", "月2本（2本目は点数と指摘1つまで）", "何本でも"],
      ["面接練習（AI）", "—", "月1回（1問の体験と評価レポート）", "何回でも"],
    ],
  },
  ...(p.courses.length
    ? [
        {
          group: "直前コース（大学入試・高校入試）",
          note: "模試で診断して、試験日までの計画を作ります",
          rows: [
            ["診断・作戦表・最初の1週間の計画", "診断の模試は1回まで", true, true],
            ["2週目からの伴走（毎週の計画の作り直し・進み具合）", "—", "—", TOC_LIVE.plusRoom ? p.coursePrice : `${p.coursePrice}（${MAX_OPEN ? "Max・パス" : "受験シーズンパス"}なら追加なし）`],
          ] as [string, Cell, Cell, Cell][],
        },
      ]
    : []),
  {
    group: JISHU.name,
    rows: [
      [`${JISHU.free}（ひとりで集中する自習室）`, "—", true, true],
      [`${paidWatch().name}（保護者の方に記録が届く）`, "—", "—", p.mimamoriPrice],
    ],
  },
  // アオハル プラスルームの公開のあと：学習の記録は、切りかえの日（lib/plus/config.ts の wipeFrom）から、プラスルームの人だけに残る
  TOC_LIVE.plusRoom
    ? {
        group: "学習の記録",
        note: `${wipeDayLabel()}から（その前の日までは、いままでどおり、この端末に残ります）`,
        rows: [
          ["読んだ授業・模試の点・まちがいノートなど", `その日かぎり（朝${PLUS.dayStartsAtHour}時に消えます）`, `お試しの${PLUS.trialDays}日のあいだ、残ります`, `${PLUS.full}で残ります（どの端末でも、続きから）`],
          ["部屋（目標・クエスト・学習歴・図鑑）", "—", "お試しのあいだ", PLUS.full],
        ] as [string, Cell, Cell, Cell][],
      }
    : {
        group: "記録",
        rows: [["どこまで進んだか", "この端末だけ", true, true]] as [string, Cell, Cell, Cell][],
      },
];

function Mark({ c }: { c: Cell }) {
  if (c === true) return <span aria-label="使える" className="text-[15px] font-black text-[#11643A]">◯</span>;
  if (c === "—") return <span aria-label="なし" className="text-[#9A9DB0]">—</span>;
  return <>{c}</>;
}

// アオハル プラスルームの公開のあとの「こまかい表」（2026-12-31）。料金の3つの箱（lib/toc/price-map.ts）ごとに、列を分ける
//   （前の表は、プラスルームと Pro を1つの「有料」の列に入れていて、どれを買うと何が使えるのかが読めなかった）。
type Small = { title: string; note?: string; cols: string[]; rows: [string, ...Cell[]][] };
const smallTables = (p: StartPrice, m: PriceMapData): Small[] => [
  {
    title: "教科の勉強と模試（0円）",
    cols: ["登録なし", "無料登録"],
    rows: [
      ["授業・図解・ドリル・単元模試", true, true],
      ["さかのぼり（前の学年の原因へ戻る）", true, true],
      ["公立高校入試模試・共通テスト模試", "1回", "何回でも"],
      [`${JISHU.name}の「${JISHU.free}」`, "—", true],
      ...(p.courses.length ? ([["直前コースの診断・作戦表・最初の1週間の計画", "診断の模試は1回まで", true]] as [string, ...Cell[]][]) : []),
    ],
  },
  {
    title: `${m.plus.name}（月${m.plus.monthly}円・はじめの${m.plus.trialDays}日は0円）`,
    note: m.plus.wiped ? undefined : `学習の記録が「その日かぎり」になるのは、${m.plus.wipeDay}からです（その前の日までは、いままでどおり、この端末に残ります）`,
    cols: ["申し込みなし", "プラスルーム（お試し中も）"],
    rows: [
      ["学習の記録（読んだ授業・模試の点・まちがいノート）", `その日かぎり（朝${m.plus.wipeHour}時に消えます）`, "残ります（どの端末でも、続きから）"],
      ["部屋（目標・クエスト・学習歴・図鑑）", "—", true],
      ["保護者の方へのメール（週のまとめ・見守りの設定）", "—", "保護者の方がメールアドレスを登録すると、届きます"],
      ...(m.plus.course ? ([["直前コースの、2週目からの伴走", "—", true]] as [string, ...Cell[]][]) : []),
      ["教科のAI（なぜなぜ先生・ツッコミAI・声で説明）の回数", `1日${m.plus.ai.guest}回ずつ`, `1日${m.plus.ai.plus}回ずつ（合わせて月${m.plus.ai.cap}回まで）`],
    ],
  },
  {
    title: `受験の書類と面接（1通${m.docs.ticket}円から・主に高校生）`,
    cols: ["登録なし", "無料登録", m.docs.season ? "Pro・受験シーズンパス" : "Pro"],
    rows: [
      ["志望理由書・小論文の添削（AI）", "3つの指摘まで", "月2本（2本目は点数と指摘1つまで）", "何本でも"],
      ["面接練習（AI）", "—", "月1回（1問の体験と評価レポート）", "何回でも"],
      ["入試形式の模試の、時間配分の分析", "—", "—", true],
      [m.plus.name, "—", `お試しの${m.plus.trialDays}日`, "ふくまれます"],
    ],
  },
];

function SmallTable({ t }: { t: Small }) {
  return (
    <div className="mt-3 overflow-hidden rounded-[14px] border-[1.5px] border-[#15172B] bg-white first:mt-2">
      <p className="m-0 bg-[#EEF1FF] px-2.5 py-1.5 text-[12.5px] font-black text-[#1533B8]">{t.title}</p>
      <table className="w-full table-fixed border-collapse text-[12.5px] leading-snug">
        <thead>
          <tr className="border-t-[1.5px] border-[#15172B]/20 bg-[#F7F6F1] text-left align-bottom">
            <th scope="col" className={t.cols.length === 3 ? "w-[34%] px-2.5 py-1.5" : "w-[40%] px-2.5 py-1.5"}></th>
            {t.cols.map((c, i) => (
              <th key={c} scope="col" className={`px-1.5 py-1.5 font-black ${i === t.cols.length - 1 ? "bg-[#FFE45C]" : ""}`}>
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {t.rows.map(([a, ...cs]) => (
            <tr key={a} className="border-t border-[#15172B]/10 align-top">
              <th scope="row" className="break-words px-2.5 py-2 text-left font-bold">
                {a}
              </th>
              {cs.map((c, i) => (
                <td key={i} className={`break-words px-1.5 py-2 ${i === cs.length - 1 ? "bg-[#FFFBE6] font-bold" : ""}`}>
                  <Mark c={c} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {t.note && <p className="m-0 border-t border-[#15172B]/10 px-2.5 py-1.5 text-[11.5px] leading-relaxed text-[#5A5D73]">{t.note}</p>}
    </div>
  );
}

/** アオハル プラスルームの公開のあとの形：1枚でわかる使い方 → 料金のしくみ（図）→ こまかい表（たたむ） */
function NewPrice({ price, map }: { price: StartPrice; map: PriceMapData }) {
  return (
    <>
      <OnePage face="start" d={map} className="mt-8">
        {/* 使い方の動画（はじめての1単元。値段は出てこない） */}
        <PvCard id="unit" place="start" />
      </OnePage>
      <section aria-label="料金のしくみ" id="ryokin" className="mt-8 scroll-mt-4">
        <PriceMap d={map} face="start" />
        <details className="mt-3 rounded-[14px] border-[1.5px] border-dashed border-[#15172B] bg-[#FFFBE6] px-3.5 py-1">
          <summary className="cursor-pointer py-2 text-[14px] font-black marker:text-[#1533B8]">こまかい表で見る（登録なし・無料登録・有料のちがい）</summary>
          <div className="pb-3">
            {smallTables(price, map).map((t) => (
              <SmallTable key={t.title} t={t} />
            ))}
            {price.courses.length > 0 && (
              <p className="m-0 mt-2.5 text-[12.5px] font-bold">
                直前コースを見る：
                {price.courses.map((c, i) => (
                  <span key={c.href}>
                    {i > 0 && " ／ "}
                    <Link href={c.href} className="text-[#1533B8] underline">
                      {c.label}
                    </Link>
                  </span>
                ))}
              </p>
            )}
            <p className="m-0 mt-2 text-[12px] leading-relaxed text-[#5A5D73]">値段は、どれも税込です。登録はメールアドレスだけ。カードの登録はいらず、勝手に有料になることはありません。</p>
          </div>
        </details>
      </section>
    </>
  );
}

export function FreeTable({ price, map = null }: { price: StartPrice; /** 新しい料金の図に出す値（アオハル プラスルームの公開のあとだけ。lib/toc/price-map.ts） */ map?: PriceMapData | null }) {
  if (map) return <NewPrice price={price} map={map} />;
  return (
    <section aria-labelledby="free-h" className="mt-8">
      <h2 id="free-h" className="m-0 text-[19px] font-black">
        無料と有料の境目
      </h2>
      <p className="m-0 mt-1 text-[13px] leading-relaxed text-[#3A3D55]">教科の勉強と模試は、無料登録で全部使えます。お金がかかるのは、{price.scope}</p>
      <div className="mt-3 overflow-hidden rounded-[14px] border-[1.5px] border-[#15172B] bg-white">
        <table className="w-full table-fixed border-collapse text-[12.5px] leading-snug">
          <colgroup>
            <col className="w-[31%]" />
            <col className="w-[20%]" />
            <col className="w-[24%]" />
            <col className="w-[25%]" />
          </colgroup>
          <thead>
            <tr className="bg-[#F7F6F1] text-left align-bottom">
              <th scope="col" className="px-2.5 py-2"></th>
              <th scope="col" className="whitespace-nowrap px-1.5 py-2 font-black">登録なし</th>
              <th scope="col" className="whitespace-nowrap px-1.5 py-2 font-black">
                無料登録
                <span className="block text-[10.5px] font-bold text-[#5A5D73]">メールだけ</span>
              </th>
              <th scope="col" className="bg-[#FFE45C] px-1.5 py-2 font-black">
                有料
                <span className="block text-[10.5px] font-bold text-[#15172B]">Pro・パスなど</span>
              </th>
            </tr>
          </thead>
          {table(price).map((g) => (
            <tbody key={g.group}>
              <tr className="border-t-[1.5px] border-[#15172B]/20 bg-[#EEF1FF]">
                <th scope="colgroup" colSpan={4} className="px-2.5 py-1.5 text-left text-[12.5px] font-black text-[#1533B8]">
                  {g.group}
                  {g.note && <span className="ml-1.5 text-[11px] font-bold text-[#3A3D55]">{g.note}</span>}
                </th>
              </tr>
              {g.rows.map(([a, ...cs]) => (
                <tr key={a} className="border-t border-[#15172B]/10 align-top">
                  <th scope="row" className="break-words px-2.5 py-2 text-left font-bold">{a}</th>
                  {cs.map((c, i) => (
                    <td key={i} className={`break-words px-1.5 py-2 ${i === 2 ? "bg-[#FFFBE6] font-bold" : ""}`}>
                      <Mark c={c} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          ))}
        </table>
      </div>
      <PaidBox price={price} />
    </section>
  );
}

// 有料の選び方（2026-11-22 じゅんさんの指摘「Pro が何の回数の制限をなくすのかわからない」で書き直し。値段は lib/toc/start-price.ts）。
export function PaidBox({ price }: { price: StartPrice }) {
  return (
    <div className="mt-3 rounded-[14px] border-[1.5px] border-dashed border-[#15172B] bg-[#FFFBE6] p-4">
      <p className="m-0 text-[14px] font-black">有料の{price.rows.length}つの選び方（税込）</p>
      <p className="m-0 mt-1 text-[12.5px] leading-relaxed text-[#3A3D55]">
        どれも、必要な人が自分で選んだときだけです。教科の勉強のためにお金を払う必要はありません。
      </p>
      <ul className="m-0 mt-2 grid list-none gap-1.5 p-0">
        {price.rows.map((r) => (
          <li key={r.name} className="rounded-[10px] bg-white px-3 py-2 text-[12.5px] leading-relaxed">
            <b>{r.name}</b>
            <span className="ml-1.5 font-black text-[#1533B8]">{r.price}</span>
            <span className="block text-[#3A3D55]">{r.body}</span>
          </li>
        ))}
      </ul>
      {price.courses.length > 0 && (
        <p className="m-0 mt-2 text-[12.5px] font-bold">
          直前コースを見る：
          {price.courses.map((c, i) => (
            <span key={c.href}>
              {i > 0 && " ／ "}
              <Link href={c.href} className="text-[#1533B8] underline">
                {c.label}
              </Link>
            </span>
          ))}
        </p>
      )}
      <p className="m-0 mt-2 text-[12px] text-[#5A5D73]">登録はメールアドレスだけ。カードの登録はいらず、勝手に有料になることはありません。</p>
    </div>
  );
}
