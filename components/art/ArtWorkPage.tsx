import Image from "next/image";
import Link from "next/link";
import {
  ART_RANKING,
  artWorkHref,
  getArtWork,
  priceRank,
  valueTotal,
} from "@/lib/art";
import {
  ANCHOR_RULES,
  CPI_NOW,
  CPI_YEAR,
  CPI_YEAR_SOURCE,
  FX,
  VIEWS,
  estimatePrice,
  usdLabel,
  yenLabel,
} from "@/lib/art/price";
import { artKataHref, kataLessonFor } from "@/lib/art/kata-lessons";
import {
  GROUP_LABEL,
  KATA_LABEL,
  type ArtWork,
  type ViewKata,
} from "@/lib/art/types";

// アート鑑賞の技法：作品ページ（1点）。型は 11/29 にじゅんさんが OK した試作と同じ項目。
// アオハル推定価格は lib/art/price.ts の式で、出典つきの数字から毎回計算する。

const INK = "#15172B";
const AI = "#1533B8";

// 型の解説ページがある型は、タグをリンクにする（第1部 見方の型）。
function Kata({ k }: { k: ViewKata }) {
  const cls =
    "mr-1.5 mt-1 inline-block rounded bg-[#E6EBFA] px-2 py-0.5 text-[11.5px] font-bold text-[#1533B8]";
  const lesson = kataLessonFor(k);
  if (lesson)
    return (
      <Link href={artKataHref(lesson.id)} className={`${cls} underline`}>
        {KATA_LABEL[k]}
      </Link>
    );
  return <span className={cls}>{KATA_LABEL[k]}</span>;
}

function H2({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="m-0 mb-3 mt-9 border-b border-[#E4E2D8] pb-1.5 text-[19px] font-black">
      {children}
    </h2>
  );
}

// 見どころ・語りたくなる話は、1つずつカードにする（12/2 じゅんさん「文字だけが並んで読み物感が強い。同じ内容のままカードで見やすく」）。
function Points({
  items,
  tone = "point",
}: {
  items: { title: string; body: string; kata?: ViewKata[] }[];
  tone?: "point" | "story";
}) {
  const story = tone === "story";
  const accent = story ? "#B8892E" : AI;
  return (
    <ol className="m-0 grid list-none grid-cols-1 gap-3.5 p-0">
      {items.map((p, i) => (
        <li
          key={p.title}
          className={`flex min-w-0 flex-col rounded-[14px] border-[1.5px] border-[#15172B] px-4 pb-4 pt-3.5 shadow-[3px_3px_0_#15172B] ${story ? "bg-[#FFF7E0]" : "bg-white"}`}
        >
          <div className="flex items-start gap-2.5">
            <span
              className="flex h-8 w-8 flex-none items-center justify-center rounded-full text-[15px] font-black text-white"
              style={{ background: accent }}
              aria-hidden="true"
            >
              {story ? "話" : i + 1}
            </span>
            <b className="block min-w-0 pt-1 text-[16px] leading-snug">
              {p.title}
            </b>
          </div>
          {p.kata?.length ? (
            <div className="mt-1.5">
              {p.kata.map((k) => (
                <Kata key={k} k={k} />
              ))}
            </div>
          ) : null}
          <p className="m-0 mt-2.5 border-t border-dashed border-[#D9D6C8] pt-2.5 text-[14.5px] leading-[1.8]">
            {p.body}
          </p>
        </li>
      ))}
    </ol>
  );
}

export function ArtWorkPage({ w }: { w: ArtWork }) {
  const total = valueTotal(w);
  return (
    <article className="text-[15px] leading-[1.85]" style={{ color: INK }}>
      <p className="m-0 text-xs font-black tracking-wider text-[#5A5D73]">
        アート鑑賞の技法 ／ {GROUP_LABEL[w.group]}
      </p>
      <h1 className="m-0 mt-1 text-[26px] font-black leading-snug sm:text-[30px]">
        {w.title}
        {w.kokuho ? (
          <span className="ml-2 inline-block rounded bg-[#B8892E] px-2 align-middle text-[12px] font-black text-white">
            国宝
          </span>
        ) : null}
      </h1>
      {w.reading ? (
        <p className="m-0 text-[13px] text-[#5A5D73]">{w.reading}</p>
      ) : null}
      <p className="m-0 mt-0.5 text-[15px] font-bold text-[#5A5D73]">
        {w.artist}
      </p>
      <p className="m-0 mt-4 max-w-[36em] border-l-4 border-[#B8892E] py-0.5 pl-3.5 text-[18px] font-bold leading-relaxed">
        {w.hitokoto}
      </p>

      <div className="mt-5 grid gap-6 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <div className="min-w-0">
          {w.image ? (
            <figure className="m-0 overflow-hidden rounded-[14px] border-[1.5px] border-[#15172B] bg-white">
              <Image
                src={w.image.src}
                alt={w.image.alt}
                width={w.image.width}
                height={w.image.height}
                sizes="(max-width: 768px) 100vw, 560px"
                className="block h-auto w-full bg-[#F7F6F1]"
              />
              <figcaption className="px-3 pb-2.5 pt-2 text-[11px] leading-snug text-[#5A5D73]">
                {w.image.note ? (
                  <span className="mr-1 font-bold text-[#15172B]">
                    {w.image.note}
                  </span>
                ) : null}
                出典：
                <a
                  href={w.image.credit.source}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#5A5D73] underline"
                >
                  {w.image.credit.via}
                </a>
                ／{w.image.credit.author}／
                {w.image.credit.licenseUrl ? (
                  <a
                    href={w.image.credit.licenseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#5A5D73] underline"
                  >
                    {w.image.credit.license}
                  </a>
                ) : (
                  w.image.credit.license
                )}
              </figcaption>
            </figure>
          ) : (
            <div className="flex min-h-[180px] items-center justify-center rounded-[14px] border border-dashed border-[#C9C6B8] bg-[#F7F6F1] p-4 text-center text-[12.5px] leading-relaxed text-[#5A5D73]">
              <span>
                <b className="block text-[13px] text-[#15172B]">
                  画像は準備中です
                </b>
                {w.noImage}
                {w.official ? (
                  <>
                    <br />
                    <a
                      href={w.official.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-[#1533B8] underline"
                    >
                      公式のページで見る
                    </a>
                  </>
                ) : null}
              </span>
            </div>
          )}
        </div>
        <div className="min-w-0">
          <table className="w-full border-collapse text-[13.5px]">
            <tbody>
              {w.data.map(([k, v]) => (
                <tr key={k}>
                  <th
                    scope="row"
                    className="w-[6.5em] whitespace-nowrap border-b border-[#E4E2D8] py-1.5 pr-2 text-left align-top font-bold text-[#5A5D73]"
                  >
                    {k}
                  </th>
                  <td className="border-b border-[#E4E2D8] py-1.5">{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {w.official ? (
            <p className="m-0 mt-2 text-[12.5px]">
              <a
                href={w.official.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-[#1533B8] underline"
              >
                {w.official.label}
              </a>
            </p>
          ) : null}
          <p className="m-0 mt-5 text-[13px] font-black">使う見方の型</p>
          <div>
            {w.kata.map((k) => (
              <Kata key={k} k={k} />
            ))}
          </div>
        </div>
      </div>

      <H2>見どころ</H2>
      <Points items={w.points} />

      <H2>語りたくなる話</H2>
      <Points items={w.stories} tone="story" />

      <H2>なぜ価値が高いのか（5つの物差し）</H2>
      <div className="grid gap-2">
        {w.values.map((v) => (
          <div
            key={v.key}
            className="grid grid-cols-[4.5em_minmax(0,1fr)_1.4em] items-center gap-x-2.5 gap-y-0.5 text-[13.5px] sm:grid-cols-[4.5em_90px_1.4em_minmax(0,1fr)]"
          >
            <span className="font-bold">{v.key}</span>
            <span
              className="block h-2 border border-[#E4E2D8] bg-[#F7F6F1]"
              aria-label={`${v.score}点（5点満点）`}
            >
              <i
                className="block h-full"
                style={{ width: `${v.score * 20}%`, background: AI }}
              />
            </span>
            <span className="font-black tabular-nums" style={{ color: AI }}>
              {v.score}
            </span>
            <span className="col-span-3 text-[#5A5D73] sm:col-span-1">
              {v.why}
            </span>
          </div>
        ))}
        <p className="m-0 mt-1 font-black">合計 {total} / 25</p>
        <p className="m-0 text-[12px] text-[#5A5D73]">
          点数は、美術史での評価をもとにアオハルラーンがつけた目安です。
        </p>
      </div>
      <PriceBlock w={w} total={total} />

      <H2>比べて見る</H2>
      <div className="grid gap-2">
        {w.compare.map((c) => {
          const o = getArtWork(c.id);
          if (!o) return null;
          return (
            <div
              key={c.id}
              className="rounded-[10px] border border-[#E4E2D8] bg-[#F7F6F1] px-3.5 py-2.5"
            >
              <Link
                href={artWorkHref(o.id)}
                className="font-black text-[#1533B8]"
              >
                {o.title} →
              </Link>
              <p className="m-0 mt-0.5 text-[14px]">{c.text}</p>
            </div>
          );
        })}
      </div>

      <H2>この作品で練習する3問</H2>
      <ol className="m-0 grid gap-3 pl-5">
        {w.quiz.map((q) => (
          <li key={q.q}>
            <p className="m-0">{q.q}</p>
            <details className="mt-1 rounded-[8px] border border-[#E4E2D8] bg-white px-3 py-1.5 text-[14px]">
              <summary className="cursor-pointer font-bold text-[#1533B8]">
                答えを見る
              </summary>
              <p className="m-0 mt-1 font-black">{q.a}</p>
              <p className="m-0 text-[#5A5D73]">{q.why}</p>
            </details>
          </li>
        ))}
      </ol>

      {w.related?.length ? (
        <>
          <H2>学校の美術で学ぶ</H2>
          <ul className="m-0 grid gap-1 pl-5">
            {w.related.map((r) => (
              <li key={r.href}>
                <Link
                  href={r.href}
                  className="font-bold text-[#1533B8] underline"
                >
                  {r.label}
                </Link>
              </li>
            ))}
          </ul>
        </>
      ) : null}

      <H2>出典</H2>
      <ul className="m-0 grid gap-1 pl-5 text-[12.5px] text-[#5A5D73]">
        {w.sources.map((s) => (
          <li key={s.url}>
            <a
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#5A5D73] underline"
            >
              {s.label}
            </a>
          </li>
        ))}
      </ul>
      <p className="m-0 mt-2 text-[12px] text-[#5A5D73]">
        事実を確かめた日：{w.checkedAt}
        。見どころの読み方や点数は、アオハルラーンの解説です。
      </p>
    </article>
  );
}

function PriceBlock({ w, total }: { w: ArtWork; total: number }) {
  if (!w.price) {
    return (
      <div className="mt-4 rounded-[10px] border border-[#B8892E] bg-[#FFF7E0] px-4 py-3 text-[13px]">
        <b>もし売られたら？　アオハル推定価格</b>：準備中です。{w.priceNote}
      </div>
    );
  }
  const p = w.price;
  const r = estimatePrice(p, total);
  const rank = priceRank(w.id);
  const rows: [string, string, string][] = [
    [
      "基準価格",
      `${p.anchor.artist}「${p.anchor.title}」${p.anchor.sale}の落札額 ${p.anchor.usdLabel}`,
      usdLabel(p.anchor.usd),
    ],
    [
      "× 物価の補正",
      `米国の消費者物価指数 ${CPI_YEAR[p.anchor.year]}（${p.anchor.year}年平均）→ ${CPI_NOW.value}（${CPI_NOW.label}）`,
      `×${r.cpiFactor.toFixed(2)}`,
    ],
    ["× 知名度", r.popularityWhy, `×${r.popularity.toFixed(2)}`],
    [
      "× 美術史の重み",
      `5つの物差しの合計 ${total} ÷ 基準の作品 ${p.anchor.scoreTotal}（${p.anchor.scoreWhy}）`,
      `×${r.weight.toFixed(2)}`,
    ],
    ["× 状態・来歴", p.condition.why, `×${p.condition.value.toFixed(1)}`],
  ];
  if (p.quantity) rows.push(["× 数", p.quantity.why, `×${p.quantity.value}`]);
  return (
    <>
      <H2>もし売られたら？　アオハル推定価格</H2>
      <div className="grid gap-0.5 rounded-[12px] border-2 border-[#B8892E] bg-white px-4 py-3.5">
        <span className="text-[12px] font-black tracking-wider text-[#B8892E]">
          推定価格
        </span>
        <span className="text-[40px] font-black leading-tight tabular-nums sm:text-[52px]">
          {yenLabel(r.yen)}
        </span>
        <span className="text-[14px] font-bold">
          幅：{yenLabel(r.low)}〜{yenLabel(r.high)}
          {rank ? (
            <>
              　／　
              <Link href={ART_RANKING} className="text-[#1533B8] underline">
                アオハル推定価格ランキング
              </Link>{" "}
              {rank.rank}位（計算ずみ {rank.of}点中）
            </>
          ) : null}
        </span>
        <span className="text-[12px] text-[#5A5D73]">{FX.label}</span>
      </div>
      <div className="mt-3 rounded-[10px] border border-[#B8892E] bg-[#FFF7E0] px-4 py-3">
        {p.anchor.rule ? (
          <p className="m-0 mb-2 text-[13px]">
            <b>基準にした作品</b>：{p.anchor.rule}
          </p>
        ) : null}
        <table className="w-full border-collapse text-[13px]">
          <tbody>
            {rows.map(([a, b, c]) => (
              <tr key={a}>
                <th
                  scope="row"
                  className="w-[7.5em] whitespace-nowrap border-b border-[#E9DDB8] py-1.5 pr-2 text-left align-top font-bold"
                >
                  {a}
                </th>
                <td className="border-b border-[#E9DDB8] py-1.5">{b}</td>
                <td className="whitespace-nowrap border-b border-[#E9DDB8] py-1.5 pl-2 text-right align-top font-black tabular-nums">
                  {c}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="m-0 mt-2 font-black">
          推定：{usdLabel(r.usd)} × {FX.yenPerUsd}円 ＝ {yenLabel(r.yen)}（幅は
          0.5〜1.5倍）
        </p>
        <p className="m-0 mt-2 text-[12px] leading-relaxed text-[#5A5D73]">
          この価格は、公開した計算式による「遊びの推定」です。実際に売買されるものではなく、美術館の所蔵品の多くは売られることがありません。
          {w.kokuho
            ? "国宝・重要文化財は、法律で海外への持ち出しが原則として禁じられ、売るときは先に国へ申し出る決まりがあります。"
            : ""}
          知名度は{VIEWS.period}
          の比で、上限3倍・下限1/3倍。美術史の重みの点数はアオハルラーンの目安です。
        </p>
        <details className="mt-2 text-[12px] text-[#5A5D73]">
          <summary className="cursor-pointer font-bold text-[#15172B]">
            基準の作品の選び方
          </summary>
          <ol className="m-0 mt-1 pl-5">
            {ANCHOR_RULES.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ol>
          <p className="m-0 mt-1">上から順に探して、見つかった段を使います。</p>
        </details>
        <p className="m-0 mt-1 text-[11.5px] leading-relaxed text-[#5A5D73]">
          数字の出典：
          <a
            href={p.anchor.source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#5A5D73] underline"
          >
            {p.anchor.source.label}
          </a>
          ／
          <a
            href={CPI_YEAR_SOURCE.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#5A5D73] underline"
          >
            {CPI_YEAR_SOURCE.label}
          </a>
          ／
          <a
            href={CPI_NOW.source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#5A5D73] underline"
          >
            {CPI_NOW.source.label}
          </a>
          ／
          <a
            href={VIEWS.source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#5A5D73] underline"
          >
            {VIEWS.source.label}
          </a>
          ／
          <a
            href={FX.source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#5A5D73] underline"
          >
            {FX.source.label}
          </a>
        </p>
      </div>
    </>
  );
}
