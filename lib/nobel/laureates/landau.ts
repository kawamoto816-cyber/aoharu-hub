import type { NobelLaureate } from "../types";

// レフ・ランダウ（1962年 物理学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1962年の summary）で確かめた（2026-12-06）。
// 超流動の理論の年は「1941年」（facts）と「1941〜1947年の論文」（biographical）なので、両方を出典名つきで書く。
// 国の賞のこと、亡くなった場所は書かない。
// 写真は、このとき Commons の画像の権利を確かめられなかったので、のせない。

export const LANDAU: NobelLaureate = {
  id: "landau",
  group: "world",
  name: "レフ・ランダウ",
  reading: "れふ・らんだう",
  nameEn: "Lev Davidovich Landau",
  year: 1962,
  field: "physics",
  share: 1,
  motivationEn:
    "for his pioneering theories for condensed matter, especially liquid helium",
  motivationJa:
    "凝縮系（液体や固体）、とくに液体ヘリウムについての先がけの理論に対して（単独受賞）",
  living: false,
  hitokoto:
    "とても冷やしたヘリウムが、まさつなく流れる「超流動」のなぞを、量子の考えで説明した、ソ連の理論物理学者。",
  data: [
    ["生まれ", "1908年1月22日、バクー（今のアゼルバイジャン）"],
    ["亡くなった日", "1968年4月1日"],
    ["受賞", "1962年 ノーベル物理学賞（単独受賞）"],
    ["受賞のときの所属", "ソ連科学アカデミー（モスクワ）"],
    ["学び", "19歳でレニングラード大学の物理学部を卒業"],
    [
      "しごと",
      "1929〜1931年 ヨーロッパで研究（コペンハーゲンのボーアのもとなど）、1932〜1937年 ハリコフのウクライナ物理技術研究所、1937年 モスクワの物理問題研究所",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "ある物質をとても低い温度まで冷やすと、性質が大きく変わる。絶対零度より数度高いだけの温度で、ヘリウムは「超流動」になり、まさつなく流れる。1938年にカピッツァがこれを見つけたが、なぜそうなるのかはわかっていなかった。",
      fig: "landau-cold",
    },
    {
      title: "どう考えたか",
      body: "facts によると、ランダウは1941年、量子の理論を超流動のヘリウムの動きにあてはめた。そして、音の振動やうずを「準粒子」というつぶのように考える方法を取り入れた。",
      fig: "landau-quasi",
    },
    {
      title: "どう確かめられたか",
      body: "この考えで、超流動を説明する理論をつくった。biographical によると、1941〜1947年の論文でヘリウム4の「ボース型」の量子液体の理論を、1956〜1958年にはヘリウム3の「フェルミ型」の量子液体の理論をつくった。",
      fig: "landau-liquids",
    },
  ],
  stories: [
    {
      title: "19歳で大学を卒業",
      body: "技術者の父と医師の母のもとに生まれ、19歳でレニングラード大学の物理学部を卒業した。",
    },
    {
      title: "ボーアのもとで",
      body: "1929〜1931年、ドイツ、スイス、イギリス、とくにコペンハーゲンのボーアのもとで研究した。",
    },
    {
      title: "理論物理学の教科書",
      body: "リフシッツとともに理論物理学の教科書のシリーズ「Course of Theoretical Physics」をつくった。",
    },
  ],
  impact: {
    lead: "とても冷たい液体のふしぎなふるまいを、量子の考えで説明する道を開きました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "超流動の理論",
        value: "1941年",
        note: "音の振動やうずを「準粒子」として考え、超流動を説明した。",
        source: {
          label: "NobelPrize.org「Lev Landau – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1962/landau/facts/",
        },
      },
      {
        label: "2種類の量子液体",
        value: "ボース型とフェルミ型",
        note: "ヘリウム4とヘリウム3の、それぞれの量子液体の理論をつくった。",
        source: {
          label: "NobelPrize.org「Lev Landau – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1962/landau/biographical/",
        },
      },
    ],
    moneyNote:
      "超流動の理論の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "アブリコソフ、ギンツブルク、レゲット（超伝導と超流動の理論）", href: "/learn/nobel/abrikosov" },
    { label: "中学理科（物質のすがたと状態変化）", href: "/learn/chu-rika" },
    { label: "高校理科（物理・量子と物質）", href: "/learn/ko-rika" },
    { label: "ボーア（コペンハーゲンでの先生）", href: "/learn/nobel/bohr" },
    {
      label: "カメルリング・オネス（ヘリウムを液体にした）",
      href: "/learn/nobel/onnes",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1962」",
      url: "https://www.nobelprize.org/prizes/physics/1962/summary/",
    },
    {
      label: "NobelPrize.org「Lev Landau – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1962/landau/facts/",
    },
    {
      label: "NobelPrize.org「Lev Landau – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1962/landau/biographical/",
    },
  ],
  checkedAt: "2026-12-06",
};
