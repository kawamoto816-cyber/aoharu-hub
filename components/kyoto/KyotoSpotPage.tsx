import Image from "next/image";
import Link from "next/link";
import {
  KYOTO_HOME,
  getKyotoSpot,
  kyotoKataHref,
  kyotoSpotHref,
  kyotoValueTotal,
} from "@/lib/kyoto";
import {
  kataLabel,
  type KyotoImage,
  type KyotoKata,
  type KyotoSpot,
} from "@/lib/kyoto/types";
import { KYOTO_STAMP_HOME } from "@/lib/kyoto/stamp";
import { KyotoMissions } from "./KyotoMissions";
import {
  POPULARITY_PERIOD,
  POPULARITY_SOURCE,
  anabaRank,
  popularityRank,
} from "@/lib/kyoto/popularity";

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

function Credit({ c }: { c: KyotoImage["credit"] }) {
  return (
    <>
      出典：
      <a
        href={c.source}
        target="_blank"
        rel="noopener noreferrer"
        className="text-[#5A5D73] underline"
      >
        {c.via}
      </a>
      ／{c.author}／
      {c.licenseUrl ? (
        <a
          href={c.licenseUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#5A5D73] underline"
        >
          {c.license}
        </a>
      ) : (
        c.license
      )}
    </>
  );
}

const KIND_LABEL: Record<KyotoSpot["kind"], string> = {
  tera: "寺",
  jinja: "神社",
  shiro: "城",
  rikyu: "離宮",
  iseki: "遺跡",
};

export function Photo({ im, sizes }: { im: KyotoImage; sizes: string }) {
  return (
    <figure className="m-0 overflow-hidden rounded-[10px] border border-[#D9D6C8] bg-white">
      <Image
        src={im.src}
        alt={im.alt}
        width={im.width}
        height={im.height}
        sizes={sizes}
        className="block h-auto w-full bg-[#F7F6F1]"
      />
      <figcaption className="px-2.5 pb-2 pt-1.5 text-[11px] leading-snug text-[#5A5D73]">
        {im.caption ? (
          <b className="mb-0.5 block text-[12.5px] text-[#15172B]">
            {im.caption}
          </b>
        ) : null}
        <Credit c={im.credit} />
      </figcaption>
    </figure>
  );
}

function Cards({
  items,
  story,
}: {
  items: {
    title: string;
    body: string;
    kata?: KyotoKata[];
    image?: KyotoImage;
  }[];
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
          {p.image ? (
            <div className="mt-3">
              <Photo im={p.image} sizes="(max-width: 768px) 100vw, 720px" />
            </div>
          ) : null}
        </li>
      ))}
    </ol>
  );
}

export function KyotoSpotPage({ s }: { s: KyotoSpot }) {
  const total = kyotoValueTotal(s);
  const pop = popularityRank(s.id);
  const anaba = anabaRank(s.id);
  return (
    <article className="text-[15px] leading-[1.85] text-[#15172B]">
      <p className="m-0 text-xs font-black tracking-wider text-[#5A5D73]">
        京都観光の技法 ／ {KIND_LABEL[s.kind]}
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
                <Credit c={s.image.credit} />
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

      {s.tour?.length ? (
        <>
          <H2>写真でめぐる（{s.tour.length}枚）</H2>
          <p className="m-0 mb-2 text-[12.5px] text-[#5A5D73]">
            歩く順にならべました。横にスクロールして見られます。
          </p>
          <ol className="m-0 flex list-none snap-x snap-mandatory gap-3 overflow-x-auto p-0 pb-2">
            {s.tour.map((im, i) => (
              <li
                key={im.src}
                className="w-[82%] flex-none snap-start sm:w-[46%]"
              >
                <Photo
                  im={{
                    ...im,
                    caption: `${i + 1}／${s.tour!.length}　${im.caption ?? ""}`,
                  }}
                  sizes="(max-width: 640px) 82vw, 400px"
                />
              </li>
            ))}
          </ol>
        </>
      ) : null}

      <H2>見るポイント</H2>
      <Cards items={s.points} />

      <H2>語りたくなる話</H2>
      <Cards items={s.stories} story />

      {s.missions?.length ? (
        <div id="mission" className="scroll-mt-20">
          <H2>現場ミッション（アオハルスタンプラリー）</H2>
          <KyotoMissions
            spot={s.id}
            name={s.name}
            missions={s.missions}
            stampHref={KYOTO_STAMP_HOME}
          />
        </div>
      ) : null}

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

      {pop ? (
        <>
          <H2>人気ランキング</H2>
          <div className="grid gap-0.5 rounded-[12px] border-2 border-[#B8892E] bg-white px-4 py-3.5">
            <span className="text-[12px] font-black tracking-wider text-[#B8892E]">
              世界遺産17か所の人気ランキング
            </span>
            <span className="text-[40px] font-black leading-tight tabular-nums sm:text-[52px]">
              {pop.rank}
              <span className="ml-1 text-[16px] font-bold text-[#5A5D73]">
                位 / {pop.of}か所
              </span>
            </span>
            <span className="text-[14px] font-bold">
              閲覧数 {pop.row.views.toLocaleString("ja-JP")}回（
              {POPULARITY_PERIOD}）
            </span>
          </div>
          <p className="m-0 mt-2 text-[12px] text-[#5A5D73]">
            日本語版 Wikipedia の記事「{pop.row.article}
            」が読まれた回数
            {pop.row.alias
              ? `（別名「${pop.row.alias.title}」で開かれた分をふくむ）`
              : ""}
            でくらべた、人気の目安です。来場者数ではありません。寺社の値打ちや信仰の優劣を表すものでもありません。出典：
            <a
              href={POPULARITY_SOURCE.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#5A5D73] underline"
            >
              {POPULARITY_SOURCE.label}
            </a>
          </p>
          {anaba ? (
            <p className="m-0 mt-2 rounded-[10px] bg-[#EAF5EE] px-3 py-2 text-[13.5px]">
              <b>
                穴場ランキング {anaba.rank}位 / {anaba.of}か所
              </b>
              　国宝の建物{anaba.row.assets.kokuho}・重要文化財の建物
              {anaba.row.assets.jubun}
              （世界遺産に登録されたときの数）。文化財の数のわりに、どれだけ調べられていないかの目安です。
            </p>
          ) : null}
        </>
      ) : null}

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
