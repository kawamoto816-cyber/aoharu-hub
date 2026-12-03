import type { NobelLaureate } from "../types";

// 朝永振一郎（1965年 物理学賞・3人で共同受賞）。事実は nobelprize.org と筑波大学 朝永記念室で確かめた（2026-12-03）。

export const TOMONAGA: NobelLaureate = {
  id: "tomonaga",
  name: "朝永振一郎",
  reading: "ともなが しんいちろう",
  nameEn: "Sin-Itiro Tomonaga",
  year: 1965,
  field: "physics",
  share: 1 / 3,
  motivationEn:
    "for their fundamental work in quantum electrodynamics, with deep-ploughing consequences for the physics of elementary particles",
  motivationJa:
    "量子電磁力学の基礎となる研究によって、素粒子の物理学に深い影響をもたらした功績（3人の共同受賞）",
  living: false,
  hitokoto:
    "電子の計算をするとなぜか「無限大」が出てしまう、という物理学の行きづまりを「くりこみ」という考えで切り開いた人。日本人で2人目のノーベル賞。",
  data: [
    [
      "生まれ",
      "1906年3月31日（ノーベル財団の資料では、生まれた場所に東京と京都の両方の記述がある）",
    ],
    ["亡くなった日", "1979年7月8日、東京"],
    [
      "受賞",
      "1965年 ノーベル物理学賞（シュウィンガー、ファインマンと3人で共同受賞）",
    ],
    ["受賞のときの所属", "東京教育大学"],
    ["大学", "1929年 京都帝国大学を卒業"],
    [
      "研究の場所",
      "理化学研究所（仁科芳雄のもと）、1937〜1939年 ドイツのライプツィヒ（ハイゼンベルクのもと）、1941年から東京文理科大学の教授",
    ],
    ["くりこみ理論", "1947〜1949年に、関係する論文を発表"],
    [
      "そのほか",
      "1948年 日本学士院賞、1952年 文化勲章。1956〜1962年 東京教育大学の学長",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "電子と光（電磁場）の関係を、量子力学と相対性理論にあうように計算する理論（量子電磁力学）があった。ところが、電子の質量や電気の量を計算すると答えが「無限大」になり、使いものにならなかった。",
    },
    {
      title: "どう考えたか",
      body: "朝永は、計算の中に出てくる質量や電気の量を、実験で測った値に置きかえることにした。そうすると、無限大どうしが打ち消しあって、意味のある答えが残る。この方法が「くりこみ」。その前に、相対性理論にあう形で量子の場を書き表す理論（超多時間理論）も作っていた。",
    },
    {
      title: "どう確かめられたか",
      body: "1947年、水素原子の光のわずかなずれ（ラムシフト）が実験で見つかった。朝永は1948年、くりこみを使ってこのずれを計算し、測定とよく合う結果を出した。同じころ、アメリカのシュウィンガーとファインマンも別の方法で同じ問題を解き、3人がそろって受賞した。",
    },
  ],
  stories: [
    {
      title: "湯川秀樹と同じ年に同じ大学を卒業",
      body: "朝永も湯川秀樹も、1929年に京都帝国大学を卒業した。日本人のはじめての受賞（1949年の湯川）と2人目の受賞（1965年の朝永）は、同じ年の卒業生だった。",
    },
    {
      title: "生まれは東京か、京都か",
      body: "ノーベル財団の受賞者の基本データには京都生まれ、本人の経歴には東京生まれとある。経歴によると、1913年、父が京都帝国大学の哲学の教授になったので、一家で京都に移り、朝永は京都で育った。資料のちがいは、どちらかを消さずに両方を書くのが正確。",
    },
    {
      title: "3人の答えは、ちがう道から同じ山頂へ",
      body: "授賞の演説によると、朝永とシュウィンガーはくりこみで具体的な数を出し、ファインマンは図を使って計算する方法をつくった。太平洋をはさんで、別々に同じ行きづまりを解いたことが、3人同時の受賞につながった。",
    },
    {
      title: "大学の名前は、いまの筑波大学",
      body: "受賞したときの所属は東京教育大学。経歴によると、この大学は1973年に筑波大学に生まれかわった。筑波大学には今、朝永記念室がある。",
    },
  ],
  related: [
    { label: "中学理科（電流と電子）", href: "/learn/chu-rika" },
    { label: "高校理科（物理・原子と光）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Sin-Itiro Tomonaga – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1965/tomonaga/facts/",
    },
    {
      label: "NobelPrize.org「Sin-Itiro Tomonaga – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1965/tomonaga/biographical/",
    },
    {
      label:
        "NobelPrize.org「Nobel Prize in Physics 1965 – Presentation Speech」",
      url: "https://www.nobelprize.org/prizes/physics/1965/ceremony-speech/",
    },
    {
      label: "筑波大学 朝永記念室「事績 くりこみ理論」",
      url: "https://tomonaga.tsukuba.ac.jp/achieve/kurikomi.htm",
    },
  ],
  checkedAt: "2026-12-03",
};
