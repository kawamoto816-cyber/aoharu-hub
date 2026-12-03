import type { KyotoSpot } from "../types";

// 平等院。事実は平等院の公式サイト（古今平等院・建築）と、アート鑑賞の技法の作品ページ（阿弥陀如来坐像・雲中供養菩薩像）で確認（2026-12-03）。画像は Wikimedia Commons（作者・ライセンスは image.credit）。

export const BYODOIN: KyotoSpot = {
  id: "byodoin",
  kind: "tera",
  name: "平等院",
  reading: "びょうどういん",
  hitokoto:
    "藤原頼通が父・道長の別荘を寺にした。池の島に建つ鳳凰堂は、10円玉にえがかれている。",
  data: [
    ["はじまり", "永承7年（1052年）、藤原頼通が寺にする"],
    ["鳳凰堂", "天喜元年（1053年）完成。国宝"],
    ["本尊", "阿弥陀如来坐像（定朝の作・国宝）"],
    ["世界遺産", "古都京都の文化財（1994年登録）"],
    ["場所", "京都府宇治市"],
  ],
  image: {
    src: "/media/kyoto/byodoin.jpg",
    width: 1280,
    height: 852,
    alt: "池の向こうに、左右に翼を広げたような形の鳳凰堂。水面に建物が映っている",
    credit: {
      via: "Wikimedia Commons",
      author: "663highland",
      license: "CC BY 2.5",
      licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
      source:
        "https://commons.wikimedia.org/wiki/File:Byodoin_Phoenix_Hall_Uji_2009.jpg",
    },
  },
  official: {
    label: "平等院 公式サイト（拝観の案内はこちら）",
    url: "https://www.byodoin.or.jp/",
  },
  points: [
    {
      title: "池の向こうの極楽",
      body: "鳳凰堂は池（阿字池）の中の島に東を向いて建ち、池の向こうに西方の極楽浄土を表しています。寺は、藤原氏の摂関政治の時代の建物としてただ1つ残るものと説明しています。",
      kata: ["ricchi", "niwa"],
    },
    {
      title: "なぜ「鳳凰堂」か",
      body: "正面から見ると鳥が翼を広げたように見えること、屋根に1対の鳳凰がのっていることから、江戸時代のはじめから鳳凰堂とよばれるようになりました。いまの鳳凰は1968年につけかえた2代目です。",
      kata: ["tatemono"],
    },
    {
      title: "中の阿弥陀と52体の菩薩",
      body: "堂の中には、定朝の作の阿弥陀如来坐像（像高277.2cm）がまつられ、まわりの壁には雲に乗った52体の雲中供養菩薩がかけられていました。",
      kata: ["butsuzo", "sakuhin"],
    },
  ],
  stories: [
    {
      title: "末法のはじまりの年",
      body: "頼通が別荘を寺にした1052年は、仏の教えがおとろえる「末法」の最初の年と考えられていました。寺はこのことを、平等院のはじまりとあわせて紹介しています。",
    },
    {
      title: "10円玉の絵",
      body: "1951年、鳳凰堂と阿弥陀如来坐像が国宝になり、同じ年に鳳凰堂のデザインの10円硬貨の発行がはじまりました。",
    },
    {
      title: "平成の大修理",
      body: "鳳凰堂は明治と昭和にも大きな修理を受け、2012〜2014年には平成の大修理が行われました。2001年には、宝物を守るミュージアム鳳翔館が開きました。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "1053年の鳳凰堂が残る" },
    { key: "文化財", score: 5, why: "鳳凰堂と阿弥陀如来坐像が国宝" },
    { key: "歴史の舞台", score: 4, why: "摂関政治の藤原頼通の寺" },
    { key: "技", score: 5, why: "定朝の仏像と、池に浮かぶ堂の設計" },
    { key: "影響", score: 5, why: "10円硬貨のデザインにえらばれた" },
  ],
  compare: [
    {
      id: "kinkakuji",
      text: "どちらも池の上に建物を見せる寺です。平安時代の阿弥陀堂と、室町時代の舎利殿を比べましょう。",
    },
  ],
  quiz: [
    {
      q: "鳳凰堂は、どちらの方角を向いて建っていますか。",
      a: "東",
      why: "池の向こう（西）に極楽浄土を表すため。",
    },
    {
      q: "屋根の上の鳳凰はいくつありますか。",
      a: "2つ（1対）",
      why: "いまの鳳凰は1968年につけかえた2代目。",
    },
    {
      q: "ポケットの10円玉を見てみましょう。えがかれているのは何ですか。",
      a: "鳳凰堂",
      why: "1951年から、鳳凰堂のデザインの10円硬貨が発行されている。",
    },
  ],
  related: [
    {
      label: "作品ページ：阿弥陀如来坐像（平等院鳳凰堂）",
      href: "/learn/art/works/byodoin",
    },
    {
      label: "作品ページ：平等院 雲中供養菩薩像",
      href: "/learn/art/works/unchu",
    },
  ],
  sources: [
    {
      label: "平等院 公式サイト「古今平等院」",
      url: "https://www.byodoin.or.jp/learn/history/",
    },
    {
      label: "平等院 公式サイト「建築」",
      url: "https://www.byodoin.or.jp/learn/architecture/",
    },
  ],
  checkedAt: "2026-12-03",
};
