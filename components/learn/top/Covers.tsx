import { Fragment, type ReactNode } from "react";
import { AfterWinter, BeforeSangakki } from "@/components/course/UntilWinter";
import { TrackedLink } from "@/components/TrackedLink";
import { NUMARU_HOME, numaruCourses } from "@/lib/numaru";
import { KOKO_PUBLIC } from "@/lib/season/flags";
import { ZUKAN_HREF } from "@/lib/zukan/words";

// 表紙の新しい形「開いている本棚」の、教科のほかの棚（2026-12-28）。
// 模試・プリント・暗記・大人の読みもの・総合型選抜を、本の表紙としてならべる。横にすべらせて見る（パソコンでは折り返す）。
// 説明の文は書かない（表紙の絵と題だけ）。リンク先は、いまの /learn にあるものと同じ。
// 一部の機能が有料のアプリには、表紙に「一部有料」と書く（正直に分かるように。値段や申し込みの案内は、ここには出さない）。

type Motif = "score" | "mark" | "gate" | "exam" | "check" | "sum" | "date" | "pen" | "fill" | "cards" | "grade" | "maker" | "root" | "words" | "note" | "flip" | "kanji" | "abc" | "karuta" | "map" | "game" | "boke" | "scroll" | "frame" | "torii" | "medal" | "books" | "self" | "mic" | "letter";
interface Book {
  href: string;
  /** 題。「|」は、折り返してよい場所（ことばの途中で切れないように） */
  title: string;
  /** だれ向けか（小さく） */
  who?: string;
  motif: Motif;
  color: string;
  when?: "winter" | "matsu";
  paid?: boolean;
}

const BLUE = "#1533B8";
const INK = "#23264A";
const GREEN = "#0F7A54";
const RUST = "#B8431A";
const PLUM = "#6B35BB";
const TEAL = "#0B6E82";
const OCHRE = "#8F5E12";
const ROSE = "#A82A6E";

const NYUSHI: Book[] = [
  { href: "/learn/koko-moshi", title: "公立高校|入試模試", who: "中3", motif: "score", color: BLUE },
  { href: "/learn/kyotsu-moshi", title: "共通テスト模試", who: "高校", motif: "mark", color: INK },
  { href: "/learn/daigaku-moshi", title: "大学別模試", who: "高校", motif: "gate", color: RUST },
  { href: "/learn/koko-nyushi", title: "過去問|チャレンジ|公立高校", who: "中3", motif: "exam", color: TEAL },
  { href: "/learn/kakomon", title: "過去問|チャレンジ|共通テスト", who: "高校", motif: "exam", color: PLUM },
  { href: "/learn/niji", title: "過去問|チャレンジ|国公立2次", who: "高校", motif: "exam", color: GREEN },
  { href: "/learn/kyotsu-chokuzen", title: "共通テスト|直前チェック", who: "高校", motif: "check", color: OCHRE },
  { href: "/learn/nyushi-matome", title: "高校入試の|総まとめ", who: "中3", motif: "sum", color: ROSE },
  ...(KOKO_PUBLIC ? [{ href: "/learn/koko-guide", title: "公立高校入試|日程と配点", who: "中3", motif: "map", color: INK } satisfies Book] : []),
  { href: "/learn/ato-nannichi", title: "試験まで|あと何日", motif: "date", color: BLUE },
  { href: "/learn/eiken-writing", title: "英検|ライティング", who: "3級・2級", motif: "pen", color: PLUM },
];
const TEST: Book[] = [
  { href: "/learn/gakunenmatsu", title: "学年末|テスト対策", who: "小1〜中2", motif: "date", color: RUST, when: "matsu" },
  { href: "/learn/toki-koshu", title: "アオハル|冬期講習", who: "小1〜高校", motif: "date", color: RUST, when: "winter" },
  { href: "/learn/worksheet", title: "穴うめ|プリント", who: "小1〜高校", motif: "fill", color: GREEN },
  { href: "/learn/matome", title: "まとめと|一問一答", who: "小1〜高校", motif: "cards", color: BLUE },
  { href: "/learn/gakunen", title: "学年ごとの|総復習", who: "小1〜中3", motif: "grade", color: OCHRE },
  { href: "/learn/test-maker", title: "範囲テスト|メーカー", who: "小1〜高校", motif: "maker", color: TEAL },
  { href: "/learn/sakanobori", title: "つまずきの|根っこを|さがす", who: "小1〜高校", motif: "root", color: INK },
  { href: "/learn/gakko", title: "毎日の|時間割", who: "小1〜高校", motif: "flip", color: PLUM },
  { href: "/learn/yogo", title: "用語集", who: "小1〜高校", motif: "words", color: ROSE },
  { href: "/learn/fuyu", title: "冬休みの|学習計画", motif: "date", color: PLUM, when: "winter" },
  { href: "/learn/jigaku", title: "自学ノートの|ネタ", who: "小1〜中3", motif: "note", color: GREEN },
  { href: "/learn/himekuri", title: "日めくり|カウント|ダウン", motif: "flip", color: BLUE },
  { href: "/learn/note", title: "まちがい|ノート", motif: "note", color: RUST },
  { href: "/learn/gakko/dashboard", title: "学びの|ダッシュボード", motif: "grade", color: TEAL },
];
const OBOERU: Book[] = [
  { href: "/learn/kotowaza", title: "ことわざ・|四字熟語", motif: "karuta", color: RUST },
  { href: "/learn/kanji", title: "小学校の漢字", who: "小1〜小6", motif: "kanji", color: GREEN },
  { href: "/learn/chu-tango", title: "中学英単語", who: "中1〜中3", motif: "abc", color: BLUE },
  { href: "/learn/eitango", title: "高校英単語", who: "高校", motif: "abc", color: PLUM },
  { href: "/learn/kobun-tango", title: "古文単語", who: "高校", motif: "scroll", color: OCHRE },
  { href: "/learn/todofuken", title: "都道府県", motif: "map", color: TEAL },
  { href: "/learn/tsukkomi", title: "ツッコミ道場", motif: "boke", color: ROSE },
  { href: "/learn/hyakunin-isshu", title: "百人一首", motif: "karuta", color: INK },
  { href: ZUKAN_HREF, title: "つまずき図鑑", motif: "cards", color: OCHRE },
  { href: "/learn/oshogatsu", title: "お正月の|学習あそび", motif: "game", color: RUST, when: "winter" },
  { href: "/learn/sengen", title: "2027年の|宣言カード", motif: "letter", color: GREEN, when: "winter" },
];
const NUMARU_MOTIF: [RegExp, Motif, string][] = [
  [/art/, "frame", ROSE],
  [/kyoto/, "torii", RUST],
  [/nobel/, "medal", OCHRE],
];
const otona = (): Book[] => [
  { href: "/learn/tokubetsu/shoin", title: "吉田松陰と|松下村塾", motif: "scroll", color: INK },
  ...numaruCourses().map((c) => {
    const m = NUMARU_MOTIF.find(([re]) => re.test(c.href));
    return { href: c.href, title: c.title.replace(/（.*?）/g, "").replace(/の技法$/, "の|技法"), motif: m?.[1] ?? "books", color: m?.[2] ?? TEAL } satisfies Book;
  }),
  { href: NUMARU_HOME, title: "沼る|シリーズ", motif: "books", color: BLUE },
  { href: "/learn/library", title: "知の図書館|名著30冊", motif: "books", color: GREEN },
  { href: "/learn/unizeb", title: "起業の棚", motif: "gate", color: PLUM },
];
const SOGO: Book[] = [
  { href: "/learn/jibun", title: "自分を知る", motif: "self", color: TEAL },
  { href: "/learn/daigaku", title: "志望校を知る", motif: "gate", color: BLUE },
  { href: "/learn/shiboriyusho", title: "志望理由書", motif: "letter", color: RUST },
  { href: "/learn/shoronbun", title: "小論文", motif: "pen", color: GREEN },
  { href: "/learn/mensetsu", title: "面接", motif: "mic", color: PLUM },
  { href: "/learn/kyoyo", title: "教養・時事", motif: "words", color: OCHRE },
  { href: "/tensaku", title: "テンサクン|添削", motif: "check", color: INK, paid: true },
];

const s = { fill: "none", stroke: "#fff", strokeWidth: 3, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const t = { fill: "#fff", fontWeight: 900, textAnchor: "middle" } as const;
const Y = "#FFE45C";

/** 表紙の絵（120×84）。字と線だけの、かんたんな図形 */
function Picture({ m }: { m: Motif }): ReactNode {
  switch (m) {
    case "score":
      return (
        <g>
          <text x="60" y="52" fontSize="46" {...t}>
            100
          </text>
          <path d="M22 64q38 9 76 0M30 72q30 7 60 0" {...s} stroke={Y} />
        </g>
      );
    case "mark":
      return (
        <g>
          {[0, 1, 2].map((r) =>
            [0, 1, 2, 3].map((c) => <ellipse key={`${r}${c}`} cx={27 + c * 22} cy={18 + r * 24} rx="7.5" ry="10" {...s} fill={(r * 2 + 1) % 4 === c ? Y : "none"} stroke={(r * 2 + 1) % 4 === c ? Y : "#fff"} />),
          )}
        </g>
      );
    case "gate":
      return <path d="M14 76h92M24 76V36M44 76V36M76 76V36M96 76V36M16 36h88L60 10zM54 76V54h12v22" {...s} />;
    case "exam":
      return (
        <g>
          <path d="M32 6h42l14 14v58H32z" {...s} />
          <path d="M74 6v14h14" {...s} />
          <path d="M42 34h24M42 46h36M42 58h30" {...s} strokeWidth={2.4} />
          <circle cx="88" cy="62" r="15" {...s} stroke={Y} strokeWidth={4} />
        </g>
      );
    case "check":
      return (
        <g>
          {[0, 1, 2].map((r) => (
            <g key={r}>
              <rect x="24" y={9 + r * 24} width="15" height="15" rx="3" {...s} />
              <path d={`M50 ${17 + r * 24}h46`} {...s} />
              {r < 2 ? <path d={`M27 ${16 + r * 24}l4 5 9 -11`} {...s} stroke={Y} strokeWidth={4} /> : null}
            </g>
          ))}
        </g>
      );
    case "sum":
      return (
        <g>
          {["国", "数", "英", "理", "社"].map((c, i) => (
            <g key={c}>
              <circle cx={[30, 60, 90, 45, 75][i]} cy={i < 3 ? 26 : 60} r="14" {...s} />
              <text x={[30, 60, 90, 45, 75][i]} y={(i < 3 ? 26 : 60) + 6} fontSize="16" {...t}>
                {c}
              </text>
            </g>
          ))}
        </g>
      );
    case "date":
      return (
        <g>
          <rect x="26" y="14" width="68" height="62" rx="7" {...s} />
          <path d="M26 32h68M42 6v14M78 6v14" {...s} />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <circle key={i} cx={39 + (i % 4) * 14} cy={i < 4 ? 46 : 62} r="4" fill={i === 5 ? Y : "#fff"} />
          ))}
        </g>
      );
    case "flip":
      return (
        <g>
          <rect x="30" y="12" width="60" height="64" rx="6" {...s} />
          <path d="M42 6v12M60 6v12M78 6v12" {...s} />
          <text x="60" y="62" fontSize="38" {...t} fill={Y}>
            7
          </text>
        </g>
      );
    case "pen":
      return (
        <g>
          <path d="M20 74h80" {...s} />
          <path d="M34 60l4 -16L82 8l14 14 -44 36z" {...s} />
          <path d="M72 16l14 14" {...s} stroke={Y} />
        </g>
      );
    case "fill":
      return (
        <g>
          <path d="M20 18h26M74 18h26M20 42h50M20 66h16M64 66h36" {...s} />
          <rect x="50" y="8" width="20" height="18" rx="4" {...s} stroke={Y} />
          <rect x="76" y="32" width="24" height="18" rx="4" {...s} stroke={Y} />
          <rect x="40" y="56" width="20" height="18" rx="4" {...s} stroke={Y} />
        </g>
      );
    case "cards":
      return (
        <g>
          <rect x="18" y="20" width="52" height="40" rx="6" {...s} transform="rotate(-9 44 40)" />
          <rect x="48" y="26" width="52" height="42" rx="6" {...s} fill={Y} stroke={Y} />
          <text x="74" y="56" fontSize="25" fontWeight={900} textAnchor="middle" fill="#15172B">
            Q
          </text>
        </g>
      );
    case "grade":
      return (
        <g>
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={i} x={16 + i * 19} y={62 - i * 12} width="13" height={14 + i * 12} rx="2" fill={i === 4 ? Y : "#fff"} />
          ))}
        </g>
      );
    case "maker":
      return (
        <g>
          <rect x="22" y="8" width="52" height="68" rx="6" {...s} />
          <path d="M34 24h28M34 38h28M34 52h16" {...s} strokeWidth={2.4} />
          <circle cx="86" cy="56" r="16" fill={Y} />
          <path d="M86 48v16M78 56h16" stroke="#15172B" strokeWidth={4} strokeLinecap="round" />
        </g>
      );
    case "root":
      return (
        <g>
          <path d="M96 12L74 32 52 48 28 72" {...s} strokeDasharray="1 7" />
          <circle cx="96" cy="12" r="8" fill="#fff" />
          <circle cx="74" cy="32" r="8" fill="#fff" />
          <circle cx="52" cy="50" r="8" fill="#fff" />
          <circle cx="27" cy="72" r="10" fill={Y} />
        </g>
      );
    case "words":
      return (
        <g>
          <text x="38" y="50" fontSize="42" {...t}>
            語
          </text>
          <path d="M70 22h32M70 38h32M70 54h20" {...s} stroke={Y} />
        </g>
      );
    case "note":
      return (
        <g>
          <rect x="30" y="8" width="62" height="70" rx="5" {...s} />
          <path d="M42 8v70M52 26h30M52 42h30M52 58h18" {...s} strokeWidth={2.4} />
          <path d="M84 50l14 -14 8 8 -14 14 -10 2z" fill={Y} />
        </g>
      );
    case "kanji":
      return (
        <g>
          <rect x="28" y="8" width="64" height="68" rx="4" {...s} />
          <path d="M60 8v68M28 42h64" {...s} strokeWidth={1.4} strokeDasharray="4 5" />
          <text x="60" y="62" fontSize="52" {...t} fill={Y}>
            学
          </text>
        </g>
      );
    case "abc":
      return (
        <g>
          <text x="38" y="56" fontSize="46" {...t}>
            A
          </text>
          <text x="80" y="56" fontSize="46" {...t} fill={Y}>
            b
          </text>
          <path d="M18 70h84" {...s} />
        </g>
      );
    case "karuta":
      return (
        <g>
          <rect x="20" y="10" width="36" height="56" rx="4" {...s} transform="rotate(-7 38 38)" />
          <rect x="62" y="14" width="38" height="58" rx="4" fill={Y} />
          <text x="81" y="54" fontSize="30" fontWeight={900} textAnchor="middle" fill="#15172B">
            句
          </text>
        </g>
      );
    case "map":
      return (
        <g>
          <path d="M18 20l26 -10 32 10 26 -10v54l-26 10 -32 -10 -26 10z" {...s} />
          <path d="M44 10v54M76 20v54" {...s} strokeWidth={2} />
          <path d="M60 24c9 0 14 6 14 13 0 9 -14 21 -14 21s-14 -12 -14 -21c0 -7 5 -13 14 -13z" fill={Y} />
        </g>
      );
    case "game":
      return (
        <g>
          <rect x="22" y="22" width="40" height="40" rx="8" {...s} transform="rotate(-10 42 42)" />
          <circle cx="42" cy="42" r="5" fill="#fff" />
          <rect x="66" y="26" width="38" height="38" rx="8" fill={Y} transform="rotate(12 85 45)" />
          <circle cx="78" cy="37" r="4" fill="#15172B" />
          <circle cx="92" cy="53" r="4" fill="#15172B" />
        </g>
      );
    case "boke":
      return (
        <g>
          <path d="M14 12h58a8 8 0 0 1 8 8v20a8 8 0 0 1 -8 8H40L26 60V48h-12z" {...s} />
          <path d="M34 22l18 16M52 22L34 38" {...s} stroke={Y} strokeWidth={5} />
          <path d="M92 40l6 -6M96 52h9M92 64l6 6" {...s} />
        </g>
      );
    case "scroll":
      return (
        <g>
          <path d="M30 12h60v56H30zM22 6h12v68H22zM86 6h12v68H86z" {...s} />
          <path d="M74 22v34M62 22v26M50 22v34" {...s} stroke={Y} />
        </g>
      );
    case "frame":
      return (
        <g>
          <rect x="18" y="8" width="84" height="68" rx="3" {...s} />
          <rect x="28" y="18" width="64" height="48" {...s} strokeWidth={2} />
          <circle cx="76" cy="32" r="6" fill={Y} />
          <path d="M28 64l20 -24 14 14 10 -9 20 19" {...s} strokeWidth={2.4} />
        </g>
      );
    case "torii":
      return <path d="M12 16q48 12 96 0M20 32h80M34 22v54M86 22v54M60 20v12" {...s} strokeWidth={5} />;
    case "medal":
      return (
        <g>
          <path d="M42 6l14 26M78 6L64 32" {...s} />
          <circle cx="60" cy="52" r="23" {...s} fill={Y} stroke={Y} />
          <path d="M60 40l4 8 9 1 -6.500 6 1.500 9 -8 -4.500 -8 4.500 1.500 -9 -6.500 -6 9 -1z" fill="#15172B" />
        </g>
      );
    case "books":
      return (
        <g>
          <rect x="20" y="16" width="14" height="58" rx="2" fill="#fff" />
          <rect x="38" y="8" width="16" height="66" rx="2" {...s} />
          <rect x="58" y="20" width="12" height="54" rx="2" fill={Y} />
          <rect x="78" y="14" width="15" height="60" rx="2" {...s} transform="rotate(9 85 44)" />
          <path d="M12 77h96" {...s} />
        </g>
      );
    case "self":
      return (
        <g>
          <circle cx="60" cy="42" r="33" {...s} />
          <path d="M60 16l9 26 -9 26 -9 -26z" fill={Y} />
          <circle cx="60" cy="42" r="4" fill="#15172B" />
        </g>
      );
    case "mic":
      return (
        <g>
          <rect x="48" y="6" width="24" height="40" rx="12" fill={Y} />
          <path d="M38 34v4a22 22 0 0 0 44 0v-4M60 60v14M46 76h28" {...s} />
        </g>
      );
    case "letter":
      return (
        <g>
          <rect x="18" y="16" width="84" height="54" rx="5" {...s} />
          <path d="M20 20l40 28 40 -28" {...s} />
          <circle cx="60" cy="50" r="9" fill={Y} />
        </g>
      );
  }
}

function Cover({ b, row }: { b: Book; row: string }) {
  return (
    <TrackedLink
      href={b.href}
      event="learn_top_cover"
      params={{ row, href: b.href }}
      className="relative flex h-[188px] w-[138px] flex-none flex-col overflow-hidden lg:w-full rounded-[5px_13px_13px_5px] pl-[18px] pr-2.5 pt-3 text-white no-underline shadow-[0_5px_14px_rgba(21,23,43,.2)] transition duration-150 focus-visible:-translate-y-1 motion-safe:hover:-translate-y-1 "
      style={{ background: b.color }}
    >
      <span aria-hidden="true" className="absolute inset-y-0 left-0 w-[9px] bg-black/25" />
      <svg aria-hidden="true" viewBox="0 0 120 84" className="block h-auto w-full">
        <Picture m={b.motif} />
      </svg>
      <span className="mt-2.5 block break-keep text-[14.5px] font-black leading-[1.4]">
        {b.title.split("|").map((x, i) => (
          <Fragment key={i}>
            {i > 0 && <wbr />}
            {x}
          </Fragment>
        ))}
      </span>
      <span className="mt-auto flex items-center justify-between pb-2.5 text-[11.5px] font-bold">
        <span>{b.who}</span>
        {b.paid ? <span className="rounded-full bg-white px-2 py-0.5 text-[10.5px] font-black text-[#15172B]">一部有料</span> : null}
      </span>
    </TrackedLink>
  );
}

function Row({ id, title, books }: { id: string; title: string; books: Book[] }) {
  return (
    <section aria-labelledby={`row-${id}`} className="mt-10">
      <h2 id={`row-${id}`} className="m-0 text-[20px] font-black sm:text-[23px]">
        {title}
      </h2>
      <div className="-mx-4 mt-3 overflow-x-auto px-4 pb-4 pt-1 [scrollbar-width:thin] sm:-mx-6 sm:px-6 lg:mx-0 lg:overflow-visible lg:px-0 lg:pb-0">
        <ul className="m-0 flex w-max list-none gap-3 p-0 lg:grid lg:w-auto lg:grid-cols-7 lg:gap-x-0 lg:gap-y-6">
          {books.map((b) => {
            const li = (
              <li key={b.href} className="lg:border-b-[7px] lg:border-[#DCCFA9] lg:px-[7px] lg:pb-3">
                <Cover b={b} row={id} />
              </li>
            );
            return b.when === "matsu" ? <AfterWinter key={b.href}>{li}</AfterWinter> : b.when === "winter" ? <BeforeSangakki key={b.href}>{li}</BeforeSangakki> : li;
          })}
        </ul>
      </div>
      <div aria-hidden="true" className="-mt-2 h-[7px] rounded-full bg-[#DCCFA9] lg:hidden" />
    </section>
  );
}

export function Covers() {
  return (
    <>
      <Row id="nyushi" title="入試の前に" books={NYUSHI} />
      <Row id="test" title="テストの前に・プリント" books={TEST} />
      <Row id="oboeru" title="おぼえる・あそぶ" books={OBOERU} />
      <Row id="otona" title="大人も読む本" books={otona()} />
      <Row id="sogo" title="総合型選抜・推薦入試" books={SOGO} />
    </>
  );
}
