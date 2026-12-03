import { ART_WORKS, getArtWork } from "./index";
import { ART_HISTORY } from "./history";
import type { ArtWork } from "./types";

// 美術検定をめざす人の学習コース（非公式）。12/3 じゅんさんの決定で、4級相当・3級相当から試作。
// 守ること：美術検定協会の公式の教材ではない。過去問・公式テキストは使わない。練習問題は、このサイトの作品ページのデータから自作する。
// 出題範囲・形式は、協会の2026年7月のリリース（PR TIMES）で確かめた。受験料・日程は変わるので載せない。

export const KENTEI_HOME = "/learn/art/kentei";
export const kenteiHref = (id: string) => `${KENTEI_HOME}/${id}`;

export const KENTEI_SOURCES = [
  {
    label: "美術検定 公式サイト（一般社団法人美術検定協会）",
    url: "https://www.bijutsukentei.com/",
  },
  {
    label: "美術検定協会のお知らせ（2026年7月10日、PR TIMES）",
    url: "https://prtimes.jp/main/html/rd/p/000000008.000046181.html",
  },
];

export type Coverage = "ok" | "part" | "todo";

export interface KenteiLevel {
  id: "4kyu" | "3kyu";
  title: string;
  /** 協会の発表にある、その級のねらい */
  aim: string;
  /** 協会の発表にある出題範囲・形式（要約） */
  official: { label: string; value: string }[];
  /** このサイトで学べる範囲 */
  coverage: { label: string; status: Coverage; note: string; href?: string }[];
  /** 学習の道すじ */
  steps: {
    title: string;
    body: string;
    links: { label: string; href: string }[];
  }[];
}

export const KENTEI_LEVELS: KenteiLevel[] = [
  {
    id: "4kyu",
    title: "4級相当：名作を知る",
    aim: "西洋美術・日本美術の基礎知識として、代表的な作品や作家を知る。",
    official: [
      { label: "試験範囲", value: "西洋美術の名作／日本美術の名作" },
      { label: "形式", value: "選択式・美術史の問題50問・45分（オンライン）" },
      { label: "合格の目安", value: "正答率60％" },
    ],
    coverage: [
      {
        label: "日本美術の名作",
        status: "ok",
        note: "国宝100点を、時代順に見られます。",
        href: "/learn/art/kokuho",
      },
      {
        label: "西洋美術の名作",
        status: "ok",
        note: "西洋の名作100点あまりを、作品ページで学べます（20世紀の作家はまだありません）。",
        href: "/learn/art",
      },
    ],
    steps: [
      {
        title: "1　作品と作者を結びつける",
        body: "まず「作品名・作者・だいたいの時代」の3つをセットで覚えます。作品ページの「ひとことで」と基本データを読み、画像を見ながら声に出して言ってみましょう。",
        links: [
          { label: "国宝100選を時代順に", href: "/learn/art/kokuho" },
          { label: "アート鑑賞の技法（図鑑）", href: "/learn/art" },
        ],
      },
      {
        title: "2　見どころを1つ言えるようにする",
        body: "作品ページの「見どころ3つ」から、いちばん気に入った1つを自分の言葉で説明します。見方の型「見る順番」を使うと、どの作品でも見どころが見つけやすくなります。",
        links: [
          { label: "見方の型1「見る順番」", href: "/learn/art/kata/order" },
        ],
      },
      {
        title: "3　練習問題で確かめる",
        body: "下の練習問題で、作品名・作者・時代を当ててみましょう。まちがえた作品は、ページを開いて見直します。",
        links: [],
      },
    ],
  },
  {
    id: "3kyu",
    title: "3級相当：美術の歴史を知る",
    aim: "西洋美術史と日本美術史の流れを知る（協会の発表では「アートの歴史を知る」）。",
    official: [
      {
        label: "試験範囲",
        value:
          "西洋美術史と日本美術史（1970年代まで。工芸・デザインをふくむ）／色彩の基本・画材・技法など",
      },
      { label: "形式", value: "選択式・美術史の問題90問・60分（オンライン）" },
      {
        label: "合格の目安",
        value: "正答率約60％（受験者全体の正答率で変わる）",
      },
    ],
    coverage: [
      {
        label: "日本美術史（縄文〜昭和前期）",
        status: "ok",
        note: "通史11ページ（縄文から近代まで）で、時代ごとの見どころと作品を見られます（近代は文章だけ）。",
        href: "/learn/art/history",
      },
      {
        label: "西洋美術史（15世紀〜1970年代）",
        status: "ok",
        note: "通史7ページで、初期ルネサンスから印象派、20世紀まで（20世紀は文章だけ）。",
        href: "/learn/art/history",
      },
      {
        label: "工芸",
        status: "part",
        note: "見方の型「工芸の見方」と、工芸の作品ページがあります。",
        href: "/learn/art/kata/kogei",
      },
      {
        label: "技法・画材",
        status: "part",
        note: "見方の型「素材と技法」で、作品ごとの材料と作り方を学べます。",
        href: "/learn/art/kata/mat",
      },
      {
        label: "日本の近代（明治〜昭和前期）",
        status: "part",
        note: "通史「近代（明治〜昭和前期）」で、黒田清輝や近代の重要文化財を紹介しています（作品ページはまだありません）。",
        href: "/learn/art/history/kindai",
      },
      {
        label: "20世紀の西洋美術（〜1970年代）",
        status: "part",
        note: "通史「20世紀（〜1970年代）」で、ピカソ「アヴィニョンの娘たち」・抽象・レディメイド・ウォーホルを文章で紹介しています（作品の画像は著作権のため使わず、所蔵館のページへ案内します）。",
        href: "/learn/art/history/c20",
      },
      {
        label: "デザイン",
        status: "part",
        note: "アーツ・アンド・クラフツからアール・デコまで（19世紀後半〜1930年代）をまとめました。戦後のデザインはまだです。",
        href: "/learn/art/kentei/basics/design",
      },
      {
        label: "色彩の基本",
        status: "part",
        note: "色の3つの性質・色相環と補色・三原色・色の感じ方・配色を1ページにまとめました（確かめの4問つき）。",
        href: "/learn/art/kentei/basics/color",
      },
    ],
    steps: [
      {
        title: "1　時代の順番を体に入れる",
        body: "通史のページを、日本は縄文から江戸まで、西洋は初期ルネサンスから20世紀（〜1970年代）まで、順に読みます。各時代の「ひとことで」を、つぎの時代とのつながりといっしょに覚えます。",
        links: [{ label: "第3部「流れで見る」", href: "/learn/art/history" }],
      },
      {
        title: "2　様式で時代を見分ける",
        body: "同じ時代の作品には、共通の特徴（様式）があります。見方の型「様式で時代を見分ける」で、体つき・表し方・どこから来た様式かを見る練習をします。",
        links: [
          {
            label: "見方の型5「様式で時代を見分ける」",
            href: "/learn/art/kata/style",
          },
        ],
      },
      {
        title: "3　材料と技法をおさえる",
        body: "木・金銅・乾漆・油彩・テンペラなど、材料と作り方は時代と深く結びついています。見方の型「素材と技法」と「仏像の見方」を読みます。",
        links: [
          { label: "見方の型6「素材と技法」", href: "/learn/art/kata/mat" },
          { label: "見方の型9「仏像の見方」", href: "/learn/art/kata/butsuzo" },
        ],
      },
      {
        title: "4　練習問題で確かめる",
        body: "下の練習問題で、作品がどの時代のものかを当ててみましょう。",
        links: [],
      },
    ],
  },
];

export function getKenteiLevel(id: string) {
  return KENTEI_LEVELS.find((l) => l.id === id);
}

/** 練習問題（選択式）。このサイトの作品ページのデータから機械的に作る */
export interface KenteiQuestion {
  id: string;
  q: string;
  /** 問題といっしょに見せる作品（文章だけの問題ではなし） */
  work?: {
    id: string;
    title: string;
    src?: string;
    alt?: string;
    w?: number;
    h?: number;
  };
  choices: string[];
  /** 作品ページがない問題で、答えのあとに出すページ */
  more?: { label: string; href: string };
  answer: number;
  why: string;
}

// 決まった順に選ぶための、簡単な並べかえ（同じ結果を毎回出す）
function pick<T>(list: T[], n: number, seed: number): T[] {
  const a = [...list];
  let s = seed;
  for (let i = a.length - 1; i > 0; i--) {
    s = (s * 9301 + 49297) % 233280;
    const j = s % (i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a.slice(0, n);
}

function workCard(w: ArtWork): KenteiQuestion["work"] {
  return {
    id: w.id,
    title: w.title,
    src: w.image?.src,
    alt: w.image?.alt,
    w: w.image?.width,
    h: w.image?.height,
  };
}

function choicesWith(answer: string, others: string[], seed: number) {
  const wrong = pick(
    [...new Set(others.filter((o) => o && o !== answer))],
    3,
    seed,
  );
  const all = pick([answer, ...wrong], 4, seed + 7);
  return { choices: all, answer: all.indexOf(answer) };
}

// 4級：作者を当てる（日本10問・西洋10問）。西洋は通史のページにのせた作品だけ（裸の多い作品を出さないため）。
function quiz4(): KenteiQuestion[] {
  const westIds = new Set(
    ART_HISTORY.filter((e) => e.area === "west").flatMap((e) => e.works),
  );
  // 作者が1人の名前で書ける作品だけ（「〜ら」「伝〜」「〜とされる」「（左隻は…）」などは、選択肢にすると紛らわしいので外す）
  const clean = (a: string) =>
    !/[（()、・]|ら$|ほか|伝|とされる|時代|中国|人々|不明|不詳|工房|一門/.test(
      a,
    );
  const jp = ART_WORKS.filter(
    (w) => w.group === "kokuho" && w.image && clean(w.artist),
  );
  const west = ART_WORKS.filter(
    (w) => westIds.has(w.id) && w.image && clean(w.artist),
  );
  const out: KenteiQuestion[] = [];
  const make = (pool: ArtWork[], seed: number, label: string) =>
    pick(pool, 10, seed).forEach((w, i) => {
      const others = pool.map((x) => x.artist);
      const c = choicesWith(w.artist, others, seed + i * 13);
      if (c.choices.length < 4) return;
      out.push({
        id: `4-${label}-${w.id}`,
        q: `「${w.title}」をつくった（描いた）のはだれでしょう。`,
        work: workCard(w),
        ...c,
        why: w.hitokoto,
      });
    });
  make(jp, 11, "jp");
  make(west, 23, "west");
  return out;
}

// 3級：作品ページのない範囲（近代・20世紀・色彩・デザイン）を、文章で確かめる問題。答えはそれぞれのページに書いた事実だけ。
const TEXT3: KenteiQuestion[] = [
  {
    id: "3t-kindai-kohan",
    q: "黒田清輝の「湖畔」（1897年）が描かれた場所はどこでしょう。",
    choices: [
      "琵琶湖のほとり",
      "箱根の芦ノ湖のほとり",
      "十和田湖のほとり",
      "諏訪湖のほとり",
    ],
    answer: 1,
    why: "1897年の夏、箱根の芦ノ湖のほとりで描かれた油絵です。",
    more: { label: "通史「近代」", href: "/learn/art/history/kindai" },
  },
  {
    id: "3t-kindai-bunten",
    q: "文部省の美術展覧会（文展）がはじまったのは何年でしょう。",
    choices: ["1877年", "1897年", "1907年", "1923年"],
    answer: 2,
    why: "1907年（明治40年）にはじまり、黒田清輝が開設の中心になりました。",
    more: { label: "通史「近代」", href: "/learn/art/history/kindai" },
  },
  {
    id: "3t-c20-picasso",
    q: "1907年にパリで描かれた「アヴィニョンの娘たち」の作者はだれでしょう。",
    choices: ["マティス", "モンドリアン", "ピカソ", "デュシャン"],
    answer: 2,
    why: "ピカソです。人物の顔はイベリアの彫刻やアフリカの仮面から着想を得ています。",
    more: { label: "通史「20世紀」", href: "/learn/art/history/c20" },
  },
  {
    id: "3t-c20-ready",
    q: "工場で作られた既製品をそのまま作品にすることを、デュシャンは何とよんだでしょう。",
    choices: ["レディメイド", "コラージュ", "ポップ・アート", "新造形主義"],
    answer: 0,
    why: "レディメイド。1917年の「泉」（男性用の小便器）が知られています。",
    more: { label: "通史「20世紀」", href: "/learn/art/history/c20" },
  },
  {
    id: "3t-c20-mondrian",
    q: "水平と垂直の線、原色と白・黒・灰色だけで描く絵を「新造形主義」とよんだ画家はだれでしょう。",
    choices: ["カンディンスキー", "モンドリアン", "マレーヴィチ", "ウォーホル"],
    answer: 1,
    why: "モンドリアンです。",
    more: { label: "通史「20世紀」", href: "/learn/art/history/c20" },
  },
  {
    id: "3t-color-hosyoku",
    q: "色相環で、黄のちょうど反対側にある色（補色）はどれでしょう。",
    choices: ["赤", "緑", "青紫", "だいだい"],
    answer: 2,
    why: "青紫。向かい合う色どうしを補色といい、となりに置くとおたがいを引き立てます。",
    more: { label: "色彩の基本", href: "/learn/art/kentei/basics/color" },
  },
  {
    id: "3t-color-light",
    q: "光の三原色はどれでしょう。",
    choices: [
      "赤・黄・青",
      "赤・緑・青",
      "シアン・マゼンタ・イエロー",
      "白・灰・黒",
    ],
    answer: 1,
    why: "赤・緑・青。重ねるほど明るくなり、3つで白に近づきます（加法混色）。",
    more: { label: "色彩の基本", href: "/learn/art/kentei/basics/color" },
  },
  {
    id: "3t-design-bauhaus",
    q: "1919年にワイマールでバウハウスをはじめたのはだれでしょう。",
    choices: [
      "ウィリアム・モリス",
      "ヴァルター・グロピウス",
      "ル・コルビュジエ",
      "ジョン・ラスキン",
    ],
    answer: 1,
    why: "建築家ヴァルター・グロピウスです。",
    more: { label: "デザインの歴史", href: "/learn/art/kentei/basics/design" },
  },
  {
    id: "3t-design-deco",
    q: "1925年のパリの博覧会が大きな転機になった、幾何学的な形の様式はどれでしょう。",
    choices: [
      "アール・ヌーヴォー",
      "アーツ・アンド・クラフツ",
      "アール・デコ",
      "ロココ",
    ],
    answer: 2,
    why: "アール・デコ。アール・ヌーヴォーの曲線に対して、直線や円を組み合わせた形が特徴です。",
    more: { label: "デザインの歴史", href: "/learn/art/kentei/basics/design" },
  },
];

// 3級：時代を当てる。通史のページの「この時代の作品」から1点ずつ。選択肢は同じ地域（日本／西洋）のほかの時代。
function quiz3(): KenteiQuestion[] {
  const out: KenteiQuestion[] = [];
  for (const area of ["japan", "west"] as const) {
    const eras = ART_HISTORY.filter((e) => e.area === area);
    eras.forEach((e, i) => {
      const ws = e.works
        .map((id) => getArtWork(id))
        .filter((w): w is ArtWork => !!w && !!w.image);
      const w = pick(ws, 1, 31 + i)[0];
      if (!w) return;
      const c = choicesWith(
        e.title,
        eras.map((x) => x.title),
        41 + i * 17,
      );
      out.push({
        id: `3-${e.id}-${w.id}`,
        q: `「${w.title}」がつくられたのは、どの時代でしょう。`,
        work: workCard(w),
        ...c,
        why: `${e.title}（${e.span}）。${e.lead}`,
      });
    });
  }
  return out;
}

export function kenteiQuiz(id: string): KenteiQuestion[] {
  return id === "4kyu" ? quiz4() : id === "3kyu" ? [...quiz3(), ...TEXT3] : [];
}
