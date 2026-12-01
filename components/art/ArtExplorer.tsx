"use client";

// アート鑑賞の技法のトップ：AI時代の図鑑。切り口（時代・形・見方の型・見られる場所・作家）で絞り、
// キーワードで探し、並べ替える。データはサーバーで作った軽い一覧（ExplorerItem）だけを受け取る。
import Image from "next/image";
import Link from "next/link";
import { useMemo, useRef, useState, useSyncExternalStore } from "react";

export type ExplorerItem = {
  id: string;
  href: string;
  title: string;
  reading?: string;
  artist: string;
  artistKey: string | null;
  kokuho: boolean;
  group: string;
  groupLabel: string;
  hitokoto: string;
  img?: { src: string; alt: string };
  era: string;
  eraLabel: string;
  year: number;
  genre: string;
  genreLabel: string;
  region: string;
  regionLabel: string;
  kata: { key: string; label: string }[];
  yen?: number;
  yenLabel?: string;
  rank?: number;
  order: number;
};

export type Facet = { key: string; label: string; count: number };

export type ExplorerProps = {
  items: ExplorerItem[];
  facets: {
    group: Facet[];
    era: Facet[];
    genre: Facet[];
    kata: Facet[];
    region: Facet[];
    artist: Facet[];
  };
  rankingHref: string;
};

type Axis = "era" | "genre" | "kata" | "region" | "artist";
const AXES: { key: Axis; label: string; hint: string }[] = [
  { key: "era", label: "時代", hint: "古い順に時代をたどる" },
  { key: "genre", label: "かたち", hint: "仏像・絵巻・屏風・書・工芸" },
  { key: "kata", label: "見方の型", hint: "構図・光・図像学などの見方で選ぶ" },
  { key: "region", label: "見られる場所", hint: "奈良・京都・東京・海外" },
  { key: "artist", label: "作家", hint: "2点以上ある作家" },
];

type Sort = "pick" | "price" | "old" | "new";
const SORTS: { key: Sort; label: string }[] = [
  { key: "pick", label: "おすすめ順" },
  { key: "price", label: "推定価格の高い順" },
  { key: "old", label: "古い順" },
  { key: "new", label: "新しい順" },
];

type Filters = {
  group: string | null;
  era: string | null;
  genre: string | null;
  kata: string | null;
  region: string | null;
  artist: string | null;
};
const EMPTY: Filters = {
  group: null,
  era: null,
  genre: null,
  kata: null,
  region: null,
  artist: null,
};

// 入口のおすすめ（押すと下の図鑑がその切り口で絞られる）
const STARTERS: {
  title: string;
  sub: string;
  set: Partial<Filters>;
  sort?: Sort;
}[] = [
  {
    title: "仏像の顔を見くらべる",
    sub: "飛鳥から鎌倉まで、仏像だけを時代順に",
    set: { genre: "butsuzo" },
    sort: "old",
  },
  {
    title: "絵巻を読む",
    sub: "右から左へ、横に長い物語の絵",
    set: { genre: "emaki" },
  },
  {
    title: "奈良で会える国宝",
    sub: "旅の前に、見どころを予習",
    set: { region: "nara", group: "kokuho" },
  },
  {
    title: "京都で会える国宝",
    sub: "寺と美術館で見られる作品",
    set: { region: "kyoto", group: "kokuho" },
  },
  {
    title: "海外の美術館の名作",
    sub: "パリ・ニューヨーク・シカゴなど",
    set: { region: "abroad" },
  },
  {
    title: "光を見る",
    sub: "光の当たり方が見どころの作品",
    set: { kata: "light" },
  },
];

const noop = () => () => {};
function useDailyIndex(n: number): number | null {
  // 今日の1点：サーバーでは選ばず、ブラウザの日付で選ぶ（表示のずれを防ぐ）
  return useSyncExternalStore(
    noop,
    () => {
      const d = new Date();
      const seed =
        d.getFullYear() * 400 + (d.getMonth() + 1) * 32 + d.getDate();
      return n ? seed % n : 0;
    },
    () => null,
  );
}

export function ArtExplorer({ items, facets, rankingHref }: ExplorerProps) {
  const [q, setQ] = useState("");
  const [axis, setAxis] = useState<Axis>("era");
  const [f, setF] = useState<Filters>(EMPTY);
  const [sort, setSort] = useState<Sort>("pick");
  const listRef = useRef<HTMLDivElement>(null);
  const daily = useDailyIndex(items.length);

  const shown = useMemo(() => {
    const words = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const r = items.filter((w) => {
      if (f.group && w.group !== f.group) return false;
      if (f.era && w.era !== f.era) return false;
      if (f.genre && w.genre !== f.genre) return false;
      if (f.region && w.region !== f.region) return false;
      if (f.artist && w.artistKey !== f.artist) return false;
      if (f.kata && !w.kata.some((k) => k.key === f.kata)) return false;
      if (words.length) {
        const hay =
          `${w.title} ${w.reading ?? ""} ${w.artist} ${w.hitokoto} ${w.eraLabel} ${w.genreLabel} ${w.regionLabel} ${w.groupLabel}`.toLowerCase();
        if (!words.every((x) => hay.includes(x))) return false;
      }
      return true;
    });
    const s = [...r];
    if (sort === "price") s.sort((a, b) => (b.yen ?? -1) - (a.yen ?? -1));
    else if (sort === "old") s.sort((a, b) => a.year - b.year);
    else if (sort === "new") s.sort((a, b) => b.year - a.year);
    else s.sort((a, b) => a.order - b.order);
    return s;
  }, [items, q, f, sort]);

  const active = Object.entries(f).filter(([, v]) => v) as [
    keyof Filters,
    string,
  ][];
  const labelOf = (k: keyof Filters, v: string) =>
    facets[k].find((x) => x.key === v)?.label ?? v;

  const apply = (set: Partial<Filters>, s?: Sort) => {
    setF({ ...EMPTY, ...set });
    setQ("");
    if (s) setSort(s);
    const firstAxis = (Object.keys(set) as (keyof Filters)[]).find(
      (k) => k !== "group",
    );
    if (firstAxis) setAxis(firstAxis as Axis);
    listRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const today = daily === null ? null : items[daily];

  return (
    <div>
      {/* 検索 */}
      <label className="mt-5 block">
        <span className="sr-only">作品を探す</span>
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="作品名・作家・キーワードで探す（例：運慶、屏風、光、パリ）"
          className="w-full rounded-[14px] border-2 border-[#15172B] bg-white px-4 py-3 text-[15px] text-[#15172B] outline-none placeholder:text-[#8A8C9C] focus:border-[#1533B8]"
        />
      </label>

      {/* 入口：ランキング＋今日の1点＋おすすめの切り口 */}
      <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-[1.2fr_1fr]">
        <Link
          href={rankingHref}
          className="flex items-center justify-between gap-3 rounded-[16px] border-2 border-[#B8892E] bg-[#FFF7E0] px-4 py-4 text-[#15172B] no-underline"
        >
          <span className="min-w-0">
            <span className="block text-[11px] font-black tracking-wider text-[#B8892E]">
              切り口：お金で見る
            </span>
            <b className="block text-[17px] font-black">
              アオハル推定価格ランキング
            </b>
            <span className="block text-[12.5px] text-[#5A5D73]">
              もし名作が売られたら、いくら？ 公開した計算式で高い順に
            </span>
          </span>
          <span className="flex-none text-[22px] font-black text-[#B8892E]">
            →
          </span>
        </Link>
        {today ? (
          <Link
            href={today.href}
            className="flex gap-3 rounded-[16px] border-2 border-[#15172B] bg-white p-3 text-[#15172B] no-underline"
          >
            <span className="relative block h-[76px] w-[76px] flex-none overflow-hidden rounded-[10px] bg-[#F7F6F1]">
              {today.img ? (
                <Image
                  src={today.img.src}
                  alt=""
                  fill
                  sizes="76px"
                  className="object-cover"
                />
              ) : null}
            </span>
            <span className="min-w-0">
              <span className="block text-[11px] font-black tracking-wider text-[#1533B8]">
                今日の1点
              </span>
              <b className="block text-[15px] leading-snug">{today.title}</b>
              <span className="mt-0.5 line-clamp-2 block text-[12.5px] leading-snug text-[#5A5D73]">
                {today.hitokoto}
              </span>
            </span>
          </Link>
        ) : (
          <div className="min-h-[100px] rounded-[16px] border-2 border-dashed border-[#E4E2D8]" />
        )}
      </div>

      <h2 className="m-0 mt-7 text-[17px] font-black">おすすめの切り口</h2>
      <ul className="m-0 mt-2 grid list-none grid-cols-2 gap-2 p-0 md:grid-cols-3">
        {STARTERS.map((s) => (
          <li key={s.title} className="min-w-0">
            <button
              type="button"
              onClick={() => apply(s.set, s.sort)}
              className="h-full w-full cursor-pointer rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-3 py-2.5 text-left text-[#15172B] shadow-[2px_2px_0_#15172B] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none"
            >
              <b className="block text-[14px] leading-snug">{s.title}</b>
              <span className="block text-[11.5px] leading-snug text-[#5A5D73]">
                {s.sub}
              </span>
            </button>
          </li>
        ))}
      </ul>

      {/* 図鑑 */}
      <div ref={listRef} className="scroll-mt-4" />
      <section className="mt-8 rounded-[18px] border-2 border-[#15172B] bg-white p-3 sm:p-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="m-0 text-[19px] font-black">図鑑</h2>
          <span className="text-[12.5px] text-[#5A5D73]">
            {shown.length} / {items.length} 点
          </span>
        </div>

        {/* 国宝・西洋・世界 */}
        <div className="mt-2 flex flex-wrap gap-1.5">
          <Chip on={!f.group} onClick={() => setF({ ...f, group: null })}>
            すべて
          </Chip>
          {facets.group.map((g) => (
            <Chip
              key={g.key}
              on={f.group === g.key}
              onClick={() =>
                setF({ ...f, group: f.group === g.key ? null : g.key })
              }
            >
              {g.label} <small className="opacity-70">{g.count}</small>
            </Chip>
          ))}
        </div>

        {/* 切り口のタブ */}
        <div
          role="tablist"
          aria-label="切り口"
          className="mt-3 flex gap-1 overflow-x-auto border-b border-[#E4E2D8]"
        >
          {AXES.map((a) => (
            <button
              key={a.key}
              type="button"
              role="tab"
              aria-selected={axis === a.key}
              onClick={() => setAxis(a.key)}
              className={`flex-none cursor-pointer border-0 border-b-[3px] bg-transparent px-3 pb-2 pt-1 text-[14px] font-black ${
                axis === a.key
                  ? "border-[#1533B8] text-[#1533B8]"
                  : "border-transparent text-[#5A5D73]"
              }`}
            >
              {a.label}
            </button>
          ))}
        </div>
        <p className="m-0 mt-2 text-[11.5px] text-[#8A8C9C]">
          {AXES.find((a) => a.key === axis)?.hint}
          {axis === "era" || axis === "genre" || axis === "region"
            ? "（基本データから分けた目安）"
            : ""}
        </p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {facets[axis].map((x) => (
            <Chip
              key={x.key}
              on={f[axis] === x.key}
              onClick={() =>
                setF({ ...f, [axis]: f[axis] === x.key ? null : x.key })
              }
            >
              {x.label} <small className="opacity-70">{x.count}</small>
            </Chip>
          ))}
        </div>

        {/* 選んでいる条件と並べ替え */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex min-w-0 flex-wrap items-center gap-1.5 text-[12.5px]">
            {active.length || q ? (
              <>
                {active.map(([k, v]) => (
                  <span
                    key={k}
                    className="rounded-full bg-[#EEF1FF] px-2 py-0.5 font-bold text-[#1533B8]"
                  >
                    {labelOf(k, v)}
                  </span>
                ))}
                {q ? (
                  <span className="rounded-full bg-[#EEF1FF] px-2 py-0.5 font-bold text-[#1533B8]">
                    「{q}」
                  </span>
                ) : null}
                <button
                  type="button"
                  onClick={() => {
                    setF(EMPTY);
                    setQ("");
                  }}
                  className="cursor-pointer border-0 bg-transparent px-1 text-[12.5px] font-bold text-[#5A5D73] underline"
                >
                  条件をはずす
                </button>
              </>
            ) : (
              <span className="text-[#8A8C9C]">
                切り口を選ぶと、作品が絞られます
              </span>
            )}
          </div>
          <label className="flex items-center gap-1.5 text-[12.5px] text-[#5A5D73]">
            並べ方
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="rounded-[8px] border border-[#15172B] bg-white px-2 py-1 text-[13px] text-[#15172B]"
            >
              {SORTS.map((s) => (
                <option key={s.key} value={s.key}>
                  {s.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        {/* 作品のタイル */}
        {shown.length ? (
          <ul className="m-0 mt-3 grid list-none grid-cols-2 gap-2.5 p-0 sm:grid-cols-3 lg:grid-cols-4">
            {shown.map((w) => (
              <li key={w.id} className="min-w-0">
                <Link
                  href={w.href}
                  className="group flex h-full flex-col overflow-hidden rounded-[12px] border-[1.5px] border-[#15172B] bg-white text-[#15172B] no-underline"
                >
                  <span className="relative block aspect-[4/3] w-full overflow-hidden bg-[#F7F6F1]">
                    {w.img ? (
                      <Image
                        src={w.img.src}
                        alt={w.img.alt}
                        fill
                        sizes="(min-width:1024px) 240px, (min-width:640px) 30vw, 46vw"
                        className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <span className="flex h-full items-center justify-center text-[11px] text-[#8A8C9C]">
                        画像準備中
                      </span>
                    )}
                    {w.kokuho ? (
                      <span className="absolute left-1.5 top-1.5 rounded bg-[#B8892E] px-1.5 text-[10.5px] font-bold text-white">
                        国宝
                      </span>
                    ) : null}
                    {sort === "price" && w.rank ? (
                      <span className="absolute right-1.5 top-1.5 rounded bg-[#15172B] px-1.5 text-[10.5px] font-bold text-white">
                        {w.rank}位
                      </span>
                    ) : null}
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col p-2">
                    <b className="block text-[13.5px] leading-snug">
                      {w.title}
                    </b>
                    <span className="block truncate text-[11.5px] text-[#5A5D73]">
                      {w.artist}
                    </span>
                    <span className="mt-auto flex flex-wrap gap-1 pt-1.5 text-[10.5px]">
                      <span className="rounded bg-[#F2F0E8] px-1.5 py-px text-[#5A5D73]">
                        {w.eraLabel}
                      </span>
                      <span className="rounded bg-[#F2F0E8] px-1.5 py-px text-[#5A5D73]">
                        {w.genreLabel}
                      </span>
                      {sort === "price" && w.yenLabel ? (
                        <span className="rounded bg-[#FFF7E0] px-1.5 py-px font-bold text-[#8A6A1E]">
                          {w.yenLabel}
                        </span>
                      ) : null}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="m-0 mt-4 rounded-[12px] bg-[#F7F6F1] p-4 text-[13.5px]">
            この条件の作品はまだありません。条件をはずすか、ほかの言葉で探してください。
          </p>
        )}
      </section>
    </div>
  );
}

function Chip({
  on,
  onClick,
  children,
}: {
  on: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={`cursor-pointer rounded-full border-[1.5px] px-3 py-1 text-[12.5px] font-bold ${
        on
          ? "border-[#1533B8] bg-[#1533B8] text-white"
          : "border-[#D6D4CA] bg-white text-[#15172B]"
      }`}
    >
      {children}
    </button>
  );
}
