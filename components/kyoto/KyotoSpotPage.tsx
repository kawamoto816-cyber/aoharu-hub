import Image from "next/image";
import Link from "next/link";
import {
  KYOTO_HOME,
  getKyotoSpot,
  kyotoKataHref,
  kyotoSpotHref,
  kyotoValueTotal,
} from "@/lib/kyoto";
import { kataLabel, type KyotoKata, type KyotoSpot } from "@/lib/kyoto/types";
import { WEIGHT_MAX, weightIndex } from "@/lib/kyoto/weight";

// 京都観光の技法：寺社のページ（1か所）。型は提案書（12/2 じゅんさん OK）の「1ページの型」。
// 拝観料・時間は載せない（公式へリンク）。寺社に金額はつけず、「歴史の重み指数」を式つきで見せる。

const AI = "#1533B8";

function Kata({ k }: { k: KyotoKata }) {
  return (
    <Link
      href={kyotoKataHref(k)}
      className="mr-1.5 mt-1 inline-block rounded bg-[#E6EBFA] px-2 py-0.5 text-[11.5px] font-bold text-[#1533B8]"
    >
      {kataLabel(k)}
    </Link>
  );
}

function H2({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="m-0 mb-3 mt-9 border-b border-[#E4E2D8] pb-1.5 text-[19px] font-black">
      {children}
    </h2>
  );
}

function Cards({
  items,
  story,
}: {
  items: { title: string; body: string; kata?: KyotoKata[] }[];
  story?: boolean;
}) {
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
              style={{ background: story ? "#B8892E" : AI }}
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

export function KyotoSpotPage({ s }: { s: KyotoSpot }) {
  const total = kyotoValueTotal(s);
  const w = weightIndex(s.weight);
  const rows: [string, string, string][] = [
    [
      "古さ",
      `${s.weight.oldestNote}。${w.ageYears}年前 ÷ 100（上限 ${WEIGHT_MAX.age}）`,
      w.age.toFixed(1),
    ],
    [
      "文化財",
      `国宝の建物 ${s.weight.kokuho}×3 ＋ 重要文化財の建物 ${s.weight.jubun}×0.5 ＝ ${w.bunkazaiRaw}（上限 ${WEIGHT_MAX.bunkazai}）。${s.weight.bunkazaiNote}`,
      w.bunkazai.toFixed(1),
    ],
    [
      "世界遺産",
      s.weight.worldHeritage
        ? "「古都京都の文化財」の構成資産"
        : "構成資産ではない",
      w.heritage.toFixed(1),
    ],
  ];
  return (
    <article className="text-[15px] leading-[1.85] text-[#15172B]">
      <p className="m-0 text-xs font-black tracking-wider text-[#5A5D73]">
        京都観光の技法 ／ {s.kind === "tera" ? "寺" : "神社"}
      </p>
      <h1 className="m-0 mt-1 text-[26px] font-black leading-snug sm:text-[30px]">
        {s.name}
      </h1>
      <p className="m-0 text-[13px] text-[#5A5D73]">
        {s.reading}
        {s.formal ? `　正式には ${s.formal}` : ""}
      </p>
      <p className="m-0 mt-4 max-w-[36em] border-l-4 border-[#B8892E] py-0.5 pl-3.5 text-[18px] font-bold leading-relaxed">
        {s.hitokoto}
      </p>

      <div className="mt-5 grid gap-6 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <div className="min-w-0">
          {s.image ? (
            <figure className="m-0 overflow-hidden rounded-[14px] border-[1.5px] border-[#15172B] bg-white">
              <Image
                src={s.image.src}
                alt={s.image.alt}
                width={s.image.width}
                height={s.image.height}
                sizes="(max-width: 768px) 100vw, 560px"
                className="block h-auto w-full bg-[#F7F6F1]"
              />
              <figcaption className="px-3 pb-2.5 pt-2 text-[11px] leading-snug text-[#5A5D73]">
                出典：
                <a
                  href={s.image.credit.source}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#5A5D73] underline"
                >
                  {s.image.credit.via}
                </a>
                ／{s.image.credit.author}／
                {s.image.credit.licenseUrl ? (
                  <a
                    href={s.image.credit.licenseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#5A5D73] underline"
                  >
                    {s.image.credit.license}
                  </a>
                ) : (
                  s.image.credit.license
                )}
              </figcaption>
            </figure>
          ) : null}
        </div>
        <div className="min-w-0">
          <table className="w-full border-collapse text-[13.5px]">
            <tbody>
              {s.data.map(([k, v]) => (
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
          <p className="m-0 mt-2 text-[12.5px]">
            <a
              href={s.official.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-[#1533B8] underline"
            >
              {s.official.label}
            </a>
          </p>
        </div>
      </div>

      <H2>見るポイント</H2>
      <Cards items={s.points} />

      <H2>語りたくなる話</H2>
      <Cards items={s.stories} story />

      <H2>なぜ価値が高いのか（5つの物差し）</H2>
      <div className="grid gap-2">
        {s.values.map((v) => (
          <div
            key={v.key}
            className="grid grid-cols-[6em_minmax(0,1fr)_1.4em] items-center gap-x-2.5 gap-y-0.5 text-[13.5px] sm:grid-cols-[6em_90px_1.4em_minmax(0,1fr)]"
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
          点数は、アオハルラーンがつけた目安です。信仰の優劣を表すものではありません。
        </p>
      </div>

      <H2>歴史の重み指数</H2>
      <div className="grid gap-0.5 rounded-[12px] border-2 border-[#B8892E] bg-white px-4 py-3.5">
        <span className="text-[12px] font-black tracking-wider text-[#B8892E]">
          歴史の重み指数（遊びの指標）
        </span>
        <span className="text-[40px] font-black leading-tight tabular-nums sm:text-[52px]">
          {w.total.toFixed(1)}
          <span className="ml-1 text-[16px] font-bold text-[#5A5D73]">
            / {w.max}
          </span>
        </span>
      </div>
      <div className="mt-3 overflow-x-auto rounded-[10px] border border-[#B8892E] bg-[#FFF7E0] px-4 py-3">
        <table className="w-full border-collapse text-[13px]">
          <tbody>
            {rows.map(([k, why, v]) => (
              <tr key={k}>
                <th
                  scope="row"
                  className="w-[5.5em] whitespace-nowrap py-1 pr-2 text-left align-top font-bold"
                >
                  {k}
                </th>
                <td className="py-1 pr-2">{why}</td>
                <td className="whitespace-nowrap py-1 text-right font-black tabular-nums">
                  {v}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="m-0 mt-2 text-[12px] text-[#5A5D73]">
          3つの数を足した、アオハルラーン独自の遊びの指標です。公式の資料で確かめられる数だけで計算しています。寺社の値打ちや信仰の優劣を決めるものではありません。
        </p>
      </div>

      <H2>くらべてみよう</H2>
      <div className="grid gap-2">
        {s.compare.map((c) => {
          const o = getKyotoSpot(c.id);
          if (!o) return null;
          return (
            <div
              key={c.id}
              className="rounded-[10px] border border-[#E4E2D8] bg-[#F7F6F1] px-3.5 py-2.5"
            >
              <Link
                href={kyotoSpotHref(o.id)}
                className="font-black text-[#1533B8]"
              >
                {o.name} →
              </Link>
              <p className="m-0 mt-0.5 text-[14px]">{c.text}</p>
            </div>
          );
        })}
      </div>

      <H2>その場クイズ（現地で答えをさがす3問）</H2>
      <ol className="m-0 grid gap-3 pl-5">
        {s.quiz.map((q) => (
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

      <H2>出典</H2>
      <ul className="m-0 grid gap-1 pl-5 text-[12.5px] text-[#5A5D73]">
        {s.sources.map((x) => (
          <li key={x.url}>
            <a
              href={x.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#5A5D73] underline"
            >
              {x.label}
            </a>
          </li>
        ))}
      </ul>
      <p className="m-0 mt-2 text-[12px] text-[#5A5D73]">
        事実を確かめた日：{s.checkedAt}
        。拝観の時間や料金は変わるので、公式サイトで確かめてください。
      </p>
      <p className="m-0 mt-4 text-[13px]">
        <Link href={KYOTO_HOME} className="font-bold text-[#1533B8] underline">
          ← 京都観光の技法のトップへ
        </Link>
      </p>
    </article>
  );
}
