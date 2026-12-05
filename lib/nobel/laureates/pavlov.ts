import type { NobelLaureate } from "../types";

// イワン・パブロフ（1904年 生理学・医学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、授賞式のスピーチ、ノーベル講演）で確かめた（2026-12-04）。1904年の summary ページは読めなかった。
// 受賞の理由は「消化の生理学」。条件反射は、消化の研究から生まれた次の仕事として書く（1904年の講演ですでに「条件」反射という言葉が使われている）。
// ベルやメトロノームの話、「パブロフの小袋」というよび名、ドイツでの留学先、ロシアで最初の受賞者かどうかは、読めたページにないので書かない。
// 動物を使った実験なので、手術のこまかいようすは書かず、資料にある「麻酔を使い、清潔にし、犬は長く元気に生きた」という点を書く。
// ノーベル財団の賞金の表（今回の表は一部の年だけ）に1904年を入れていないので、「賞金の重み」は出ない。

export const PAVLOV: NobelLaureate = {
  id: "pavlov",
  group: "world",
  name: "イワン・パブロフ",
  reading: "いわん・ぱぶろふ",
  nameEn: "Ivan Petrovich Pavlov",
  year: 1904,
  field: "medicine",
  share: 1,
  motivationEn:
    "in recognition of his work on the physiology of digestion, through which knowledge on vital aspects of the subject has been transformed and enlarged",
  motivationJa:
    "消化のはたらきについての研究。この研究によって、大切な点についての知識が大きく変わり、広がった（単独受賞）",
  living: false,
  hitokoto:
    "食べたものは、体の中でどうやって消化されるのか。元気な犬を長いあいだ観察して、消化の液が「神経」の合図で出ていることをつきとめた人。そこから「条件反射」の研究が生まれた。",
  photo: {
    src: "/media/nobel/pavlov.jpg",
    width: 822,
    height: 1200,
    alt: "白いあごひげをたくわえた、年をとったパブロフの白黒の肖像写真",
    caption: "イワン・パブロフ",
    credit: {
      via: "Wikimedia Commons",
      author: "撮影者不明",
      license: "パブリックドメイン",
      source: "https://commons.wikimedia.org/wiki/File:Ivan_Pavlov_NLM3.jpg",
    },
  },
  data: [
    ["生まれ", "1849年9月14日、ロシアのリャザン"],
    [
      "亡くなった日",
      "1936年2月27日、レニングラード（いまのサンクトペテルブルク）",
    ],
    ["受賞", "1904年 ノーベル生理学・医学賞（単独受賞）"],
    ["受賞のときの所属", "軍医学アカデミー（サンクトペテルブルク）"],
    [
      "学び",
      "リャザンの教会の学校と神学校で学ぶ。1870年に大学の自然科学の課程に進み、1875年に学位。そのあと医学を学び、1879年に金メダルで修了。1883年に博士論文",
    ],
    [
      "しごと",
      "1890年 実験医学研究所の生理学部門をまかされ、亡くなるまで45年間ひきいた。同じ1890年に軍医学アカデミーの薬理学の教授、5年後に生理学の教授（1925年まで）",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "食べものは、胃や腸で消化の液とまざって、体に取りこめる形に変わる。けれども、その液がいつ、どれだけ、何の合図で出るのかは、よくわかっていなかった。体の中は、外からは見えないからだ。昔は、胃の中で食べものが「煮える」とか「すりつぶされる」とか、想像で語られていた。パブロフの前には、胃の液が出るのに神経は関係がない、という考えがふつうだった。また、胃のかべは、何かがふれさえすれば液を出す、とも考えられていた。",
      fig: "pavlov-question",
    },
    {
      title: "どう考えたか",
      body: "パブロフは、元気な動物を、ふだんどおりにくらしている状態で、長いあいだ観察しなければならないと考えた。そこで、麻酔を使ったていねいな手術で、消化の液の出口を体の外から見えるようにし、傷がきれいに治った犬で実験をした。犬たちは、7〜8年以上、元気に生きたという。こうして、食べものを口に入れてから液が出るまでを、はじめて、じかに測れるようになった。研究の中心は、1891年から1900年の実験医学研究所での仕事である。",
      fig: "pavlov-nerve",
    },
    {
      title: "どう確かめられたか",
      body: "食べものを口に入れるだけで、胃にとどかなくても、数分のうちに胃の液がたくさん出た。ところが、脳から胃へのびる神経（迷走神経）を切ると、液は出なくなった。合図は神経を通っていたのである。胃のかべに物がふれるだけでは、液は出なかった。さらに、食べものの種類によって、出る液の量や性質がちがうこともわかった。パンにはパンの、肉には肉の、牛乳には牛乳の液が出る。パブロフは1895年の講義を、1897年に本にまとめた。",
      fig: "pavlov-foods",
    },
  ],
  stories: [
    {
      title: "条件反射は、ここから生まれた",
      body: "犬は、食べものが口に入る前、遠くに見えただけでも、だ液や胃の液を出す。パブロフははじめ、これを「心による分泌」とよんでいた。けれども、「犬の気持ち」を想像して説明するのをやめ、これも反射の1つだと考えた。食べものといつもいっしょにあらわれる合図が、液を出させるようになる。1904年のノーベル講演で、パブロフはすでにこれを「条件」反射とよんでいる。ノーベル財団は、消化の研究が、条件反射の科学へと「論理的にみちびいた」と書いている。",
    },
    {
      title: "司祭の息子から科学者へ",
      body: "パブロフの父は、村の司祭だった。パブロフも教会の学校と神学校で学んだが、「ロシアの生理学の父」とよばれるセーチェノフたちの考えにふれて、科学の道に進んだ。",
    },
    {
      title: "ノーベルからの手紙",
      body: "ノーベル講演の中で、パブロフは、10年ほど前にアルフレッド・ノーベル本人から手紙と寄付を受けとったことを語っている。ノーベルは、年をとることと死ぬことについての研究を提案していたという。",
    },
    {
      title: "45年つづけた研究所",
      body: "パブロフは、1890年にまかされた実験医学研究所の生理学部門を、亡くなるまで45年間ひきいた。1921年には、レーニンが署名した政府の布告が、パブロフの「すぐれた科学上の功績」をたたえている。1935年には、国際生理学会議がレニングラードとモスクワでひらかれた。",
    },
  ],
  impact: {
    lead: "パブロフの研究は、消化のしくみの理解を変え、心のはたらきを実験でしらべる道もひらきました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "消化の生理学",
        value: "いまの消化の研究の土台",
        note: "ノーベル財団は、神経が消化を調節していることを示したパブロフの仕事が、いまの消化の生理学の土台になったと書いている。",
        source: {
          label: "NobelPrize.org「Ivan Pavlov – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1904/pavlov/biographical/",
        },
      },
      {
        label: "行動の研究へ",
        value: "行動主義の土台",
        note: "ノーベル財団は、パブロフの行動についての研究が、心理学の「行動主義」の土台になり、生理学のほかの分野にも影響をあたえたと書いている。",
        source: {
          label: "NobelPrize.org「Ivan Pavlov – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1904/pavlov/facts/",
        },
      },
    ],
    moneyNote:
      "この研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（消化と吸収、刺激と反応）", href: "/learn/chu-rika" },
    { label: "高校理科（生物・神経と体の調節）", href: "/learn/ko-rika" },
    { label: "フレミング（世界の受賞者）", href: "/learn/nobel/fleming" },
    {
      label: "大隅良典（細胞の中のリサイクル）",
      href: "/learn/nobel/ohsumi",
    },
    {
      label: "バンティングとマクラウド（すい臓とインスリン）",
      href: "/learn/nobel/insulin",
    },
    { label: "シェリントン（反射のしくみ）", href: "/learn/nobel/sherrington" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Ivan Pavlov – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1904/pavlov/facts/",
    },
    {
      label: "NobelPrize.org「Ivan Pavlov – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1904/pavlov/biographical/",
    },
    {
      label: "NobelPrize.org「Award ceremony speech」（1904年 生理学・医学賞）",
      url: "https://www.nobelprize.org/prizes/medicine/1904/ceremony-speech/",
    },
    {
      label: "NobelPrize.org「Ivan Pavlov – Nobel Lecture」",
      url: "https://www.nobelprize.org/prizes/medicine/1904/pavlov/lecture/",
    },
  ],
  checkedAt: "2026-12-04",
};
