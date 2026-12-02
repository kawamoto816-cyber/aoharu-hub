// 第3部「流れで見る（通史20）」の中身（/learn/art/history/<id>）。2026-12-03 夜間に作りはじめた。
// 事実は、例にあげる作品ページ（lib/art/works/<id>.ts）の data・points・stories にあることだけを使う。教科書の文章は写さない。

export type HistoryArea = "japan" | "west" | "world";

export const HISTORY_AREA_LABEL: Record<HistoryArea, string> = {
  japan: "日本",
  west: "西洋",
  world: "アジアと世界",
};

export interface ArtHistoryEra {
  id: string;
  no: number;
  area: HistoryArea;
  title: string;
  /** 年代の言い方（例「約5000年前〜6世紀」） */
  span: string;
  /** ひとことで */
  lead: string;
  /** この時代の見どころ。事実は work の作品ページにあることだけ */
  points: { title: string; body: string; work: string }[];
  /** この時代の作品（サイト内の作品ページの id） */
  works: string[];
  /** 前後の時代とのつながり（作品ページの事実から言えることだけ） */
  link: string;
}

export const ART_HISTORY: ArtHistoryEra[] = [
  {
    id: "jomon",
    no: 1,
    area: "japan",
    title: "縄文〜古墳",
    span: "約5,400年前〜6世紀",
    lead: "土をこね、金をきざみ、焼いた人形を古墳にならべた時代。使うための道具が、そのまま見る人をおどろかせる造形になっています。",
    points: [
      {
        title: "炎のような土器",
        body: "縄文時代中期の火焔型土器は、口のまわりに炎のように立ち上がる4つの突起があります。煮炊きに使われたと考えられる一方、高く壊れやすい飾りは日常の調理には不便です。",
        work: "kaen",
      },
      {
        title: "海をこえた金の印",
        body: "中国の歴史書『後漢書』には、57年に光武帝が倭の奴国の王の使いに印を与えたと書かれています。志賀島の金印は、その印だと考えられています。",
        work: "kinin",
      },
      {
        title: "本物を写した埴輪",
        body: "6世紀の「埴輪 挂甲の武人」は、冑・甲・籠手・臑当まで、古墳時代の武人の装備を全身にくわしく表しています。もとは白・赤・灰の3色が塗られていました。",
        work: "haniwa",
      },
    ],
    works: ["kaen", "kinin", "haniwa"],
    link: "古墳の時代のあと、飛鳥時代には仏教とともに、大陸の仏像や絵の表し方が入ってきます。",
  },
  {
    id: "asuka",
    no: 2,
    area: "japan",
    title: "飛鳥",
    span: "7世紀",
    lead: "仏教とともに、大陸の様式が日本に入ってきた時代。正面から見る仏像、かすかな笑み、古墳の石室に描かれた極彩色の絵が生まれました。",
    points: [
      {
        title: "かすかな笑みの仏",
        body: "623年の法隆寺金堂「釈迦三尊像」は、アーモンド形の目と、口もとのかすかな笑み（アルカイック・スマイル）が特徴です。光背の裏には、つくられたいきさつ、年、作者の名が刻まれています。",
        work: "shaka",
      },
      {
        title: "玉虫の羽の工芸",
        body: "7世紀の「玉虫厨子」は、透かし彫りの金具の下に玉虫の羽が敷かれています。いまに残る日本最古の工芸品のひとつとされます。",
        work: "tamamushi",
      },
      {
        title: "石室の中の宇宙",
        body: "7世紀末〜8世紀初めの高松塚古墳壁画は、天井に星宿図、壁に太陽と月、四神、男女の人物が描かれています。1972年に見つかった、日本で初めての極彩色の古墳壁画です。",
        work: "takamatsu",
      },
    ],
    works: ["shaka", "tamamushi", "chuguji", "takamatsu", "yakushi"],
    link: "697年に奉納された薬師寺の薬師三尊像は、藤原京から平城京へ、都とともに移った寺の像です。ここから奈良時代の大きな仏教美術へつながります。",
  },
  {
    id: "nara",
    no: 3,
    area: "japan",
    title: "奈良",
    span: "8世紀",
    lead: "国が仏教を大切にし、大仏をはじめ大きな寺と仏像がつくられた時代。漆と麻布で軽くつくる乾漆の像が生まれ、海をこえて僧もやってきました。",
    points: [
      {
        title: "国をあげた大仏",
        body: "743年、聖武天皇が盧舎那仏をつくる詔を出し、銅約500トン、金約440kgを使って、752年に開眼しました。いまの大仏で奈良時代の部分は、おなかから脚と、台座の蓮弁などです。",
        work: "daibutsu",
      },
      {
        title: "中が空っぽの像",
        body: "734年ごろの「阿修羅像」は、粘土の型に漆をしみこませた麻布を重ね、あとで粘土をかき出す脱活乾漆造です。重さは約15kgと軽く、火事のたびに運び出せたことにつながったと紹介されています。",
        work: "ashura",
      },
      {
        title: "実在の人の像",
        body: "763年ごろの「鑑真和上坐像」は、実在した1人の人を写した像として、日本でもっとも古いものです。鑑真は12年をかけた6回目の挑戦で、753年に日本に着きました。",
        work: "ganjin",
      },
    ],
    works: [
      "daibutsu",
      "ashura",
      "ganjin",
      "fukuken",
      "shukongo",
      "nikko",
      "juni",
    ],
    link: "鑑真がもたらした唐の仏像の様式は、大きな量感をもつ木彫に影響したとされます。その流れは、平安時代初めの神護寺の薬師如来立像へつながります。",
  },
  {
    id: "heian1",
    no: 4,
    area: "japan",
    title: "平安前期（密教の時代）",
    span: "9世紀",
    lead: "空海が唐から密教を伝え、仏の世界を図や像で表した時代。一本の木から彫り出した、どっしりした仏像が各地に生まれました。",
    points: [
      {
        title: "立体の曼荼羅",
        body: "空海は、密教は図や像でしか伝えられないと考え、東寺の講堂に21体の仏像で立体の曼荼羅をつくりました。仏たちの開眼は839年です。",
        work: "toji",
      },
      {
        title: "木のかたまりの量感",
        body: "8世紀末の神護寺「薬師如来立像」は、前腕以外を一つの木の材から彫り出し、金や色をぬらずに木の肌を見せています。",
        work: "jingoji",
      },
      {
        title: "三筆の書",
        body: "9世紀の「風信帖」は、空海が最澄に送った手紙です。空海は、嵯峨天皇・橘逸勢と並んで「三筆」とよばれます。",
        work: "fushin",
      },
    ],
    works: ["toji", "jingoji", "kanshinji", "shojoji", "muroji", "fushin"],
    link: "9世紀初めの勝常寺（福島）の薬師三尊像には、奈良時代後期の都の乾漆像にも見られる衣の表現があり、遠い都とのつながりを感じさせます。次は平安後期の「源氏物語絵巻」や平等院の阿弥陀如来坐像へ進みます。",
  },
];

export const ART_HISTORY_HOME = "/learn/art/history";
export const artHistoryHref = (id: string) => `${ART_HISTORY_HOME}/${id}`;

export function getArtHistoryEra(id: string): ArtHistoryEra | undefined {
  return ART_HISTORY.find((e) => e.id === id);
}
