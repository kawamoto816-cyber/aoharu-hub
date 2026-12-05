import type { NobelLaureate } from "../types";

// ベーリング（1901年 生理学・医学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1901年の summary、授賞式のスピーチ）で確かめた（2026-12-05）。
// 北里柴三郎は、biographical の「1890年、ベーリングと S. Kitasato が発表」のとおり、共同で発表した人として書く。どちらが何をしたかの分担や、北里が受賞しなかった理由は資料にないので書かない。
// 「第1回」の生理学・医学賞であることは読んだページにないので書かない。救った人数も資料にないので書かない（スピーチの「何千もの例で」だけ）。授賞式に出たかは書かない。

export const BEHRING: NobelLaureate = {
  id: "behring",
  group: "world",
  name: "ベーリング",
  reading: "べーりんぐ",
  nameEn: "Emil von Behring",
  year: 1901,
  field: "medicine",
  share: 1,
  motivationEn:
    "for his work on serum therapy, especially its application against diphtheria, by which he has opened a new road in the domain of medical science and thereby placed in the hands of the physician a victorious weapon against illness and deaths",
  motivationJa:
    "血清療法、とくにジフテリアへの応用の研究によって、医学に新しい道を開き、病気と死に打ち勝つ武器を医師の手にわたしたことをたたえて（単独受賞）",
  living: false,
  hitokoto:
    "病気にかかった動物の血の中に、毒を打ち消すもの「抗毒素」ができることを、北里柴三郎とともに発表した人。その血清で病気を治す「血清療法」の道を開いた。",
  photo: {
    src: "/media/nobel/behring.jpg",
    width: 596,
    height: 900,
    alt: "いすに座った、口ひげのある男性の白黒の肖像画",
    caption: "ベーリング（カール・ケッピングの版画をもとにした肖像。1914年）",
    credit: {
      via: "Wikimedia Commons",
      author: "Karl Köpping",
      license: "パブリックドメイン",
      source:
        "https://commons.wikimedia.org/wiki/File:Emil_von_Behring_1914.jpg",
    },
  },
  data: [
    [
      "生まれ",
      "1854年3月15日、プロイセンのハンスドルフ（いまのポーランドのワヴィツェ）",
    ],
    ["亡くなった日", "1917年3月31日、ドイツのマールブルク"],
    ["受賞", "1901年 ノーベル生理学・医学賞（単独受賞）"],
    ["受賞のときの所属", "マールブルク大学"],
    [
      "学び",
      "1874年 ベルリンの軍医学校（お金の事情で大学に進めなかった）。1878年 医学の学位",
    ],
    [
      "しごと",
      "1888年 ベルリンでコッホの助手、1894年 ハレ大学の教授、1895年 マールブルク大学の教授、1914年 血清とワクチンの会社をつくる",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "ジフテリアや破傷風は、細菌が体の中で出す「毒」で人を苦しめる。細菌を殺す薬はなかなか見つからなかった。ベーリングは最初の論文（1882年）から、細菌を殺すのではなく、細菌の毒を打ち消すという考えに注目していた。",
      fig: "behring-toxin",
    },
    {
      title: "どう考えたか",
      body: "1890年、ベーリングと北里柴三郎は、ジフテリア菌や破傷風菌の毒を弱めて、少しずつ量をふやしながら動物にあたえると、血の中に毒を打ち消すもの「抗毒素」ができることを発表した。",
      fig: "behring-serum",
    },
    {
      title: "どう確かめられたか",
      body: "抗毒素をふくむ血清を、べつの動物にうつすと、その動物も病気にかからなくなり、すでに病気になった動物を治すこともできた。この結果はヨーロッパのほかの研究者にも確かめられ、広く使われるようになった。授賞式のスピーチは、この治療が何千もの例でとてもよく効いたとのべている。",
      fig: "behring-timeline",
    },
  ],
  stories: [
    {
      title: "大学に行けず、軍医に",
      body: "ベーリングは13人きょうだいで、お金の事情で大学に進めなかった。そこで、ベルリンの軍医学校に入って医学を学んだ。卒業後は、軍医として数年はたらく決まりだった。",
    },
    {
      title: "コッホの研究所で",
      body: "1888年からベルリンでコッホの助手になった。1890年には、エールリヒも同じコッホのチームに加わった。",
    },
    {
      title: "いちばんの成果",
      body: "ベーリングは、1913年に発表したジフテリアの毒と抗毒素をまぜたものを、生涯でいちばんの成果と考えていた。ノーベル財団の経歴ページは、これがのちの予防の方法につながり、ジフテリアを人類の災いからほとんど追いはらったと書いている。",
    },
    {
      title: "晩年は結核の研究",
      body: "1901年からは、体の具合で決まった講義がむずかしくなり、結核の研究に打ちこんだ。1914年には、マールブルクに血清とワクチンをつくる会社をつくった。",
    },
  ],
  impact: {
    lead: "血清療法は、細菌の毒に打ち勝つ方法として広まりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "効いた例",
        value: "何千もの例で",
        note: "授賞式のスピーチは、ジフテリアの血清療法が、何千もの例でとてもよく効いたとのべている。",
        source: {
          label:
            "NobelPrize.org「Award ceremony speech」（1901年 生理学・医学賞）",
          url: "https://www.nobelprize.org/prizes/medicine/1901/ceremony-speech/",
        },
      },
      {
        label: "馬の血清",
        value: "1900年に治療と予防へ",
        note: "ノーベル財団のページは、免疫をつけた馬の血清が、1900年にジフテリアの治療と予防に使われはじめたと書いている。",
        source: {
          label: "NobelPrize.org「Emil von Behring – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1901/behring/facts/",
        },
      },
    ],
    moneyNote:
      "血清療法の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（微生物のはたらき）", href: "/learn/chu-rika" },
    { label: "高校理科（生物・免疫）", href: "/learn/ko-rika" },
    { label: "コッホ（結核菌の発見）", href: "/learn/nobel/koch" },
    { label: "エールリヒ（免疫と魔法の弾丸）", href: "/learn/nobel/ehrlich" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1901」",
      url: "https://www.nobelprize.org/prizes/medicine/1901/summary/",
    },
    {
      label: "NobelPrize.org「Emil von Behring – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1901/behring/facts/",
    },
    {
      label: "NobelPrize.org「Emil von Behring – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1901/behring/biographical/",
    },
    {
      label: "NobelPrize.org「Award ceremony speech」（1901年 生理学・医学賞）",
      url: "https://www.nobelprize.org/prizes/medicine/1901/ceremony-speech/",
    },
  ],
  checkedAt: "2026-12-05",
};
