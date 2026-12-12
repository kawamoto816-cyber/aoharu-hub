import type { KyotoSpot } from "../types";

// 安楽寿院（京都市伏見区竹田中内畑町）。鳥羽離宮（鳥羽殿）の東殿に、鳥羽上皇が建てた御堂がはじまりの寺。
// 事実は、京都市「京都歴史散策マップ 鳥羽離宮跡」「京都歴史散策マップ 吉祥院・鳥羽」「鳥羽離宮跡 発掘調査速報」で確かめた（2026-12-06）。
// クチコミは使わない。宗派・寺の始まりの年は資料にないので書かない（1086年は鳥羽離宮の始まり）。
// お墓・陵のことは書かない。三重塔の話は、埋葬にかかわるので書かない。戦いのことも書かない。
// 本尊のまつられている場所は資料の中で書き方が分かれるので書かない。北向山不動院は別の寺なので、その不動明王は書かない。
// 公開のようすが資料にないので、ミッションは「読む」だけにする。料金・時間は書かない。
// 写真は、このとき Commons の画像の権利を確かめられなかったので、のせない（あとで足す）。

export const ANRAKUJUIN: KyotoSpot = {
  id: "anrakujuin",
  kind: "tera",
  name: "安楽寿院",
  reading: "あんらくじゅいん",
  formal: "安楽寿院",
  hitokoto:
    "伏見区竹田にある寺。平安時代の鳥羽離宮（鳥羽殿）の東殿に、鳥羽上皇が建てた御堂がはじまり。",
  data: [
    ["始まり", "鳥羽上皇が鳥羽殿の東殿に建てた御堂（京都市）"],
    ["本尊", "阿弥陀如来坐像（重要文化財）"],
    ["場所", "京都市伏見区竹田中内畑町"],
  ],
  image: {
    src: "/media/kyoto/anrakujuin.jpg",
    width: 1280,
    height: 853,
    alt: "安楽寿院の境内。石だたみの道のおくにお堂が見える",
    credit: {
      via: "Wikimedia Commons",
      author: "663highland",
      license: "CC BY 2.5",
      licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
      source: "https://commons.wikimedia.org/wiki/File:Anrakujuin01n3900.jpg",
    },
  },
  official: {
    label: "京都市「京都歴史散策マップ 鳥羽離宮跡」",
    url: "https://www.city.kyoto.lg.jp/bunshi/cmsfiles/contents/0000120/120267/14.pdf",
  },
  points: [
    {
      title: "鳥羽上皇の阿弥陀さま",
      body: "京都市によると、本尊の阿弥陀如来坐像は、鳥羽上皇が身近におがんでいた仏像（念持仏）で、重要文化財です。",
      kata: ["butsuzo"],
    },
    {
      title: "1287年の五輪塔",
      body: "京都市によると、境内の五輪塔には1287年（弘安10年）の年がきざまれ、高さは約3メートル。重要文化財です。",
      kata: ["sakuhin"],
    },
    {
      title: "秀頼が建てなおした多宝塔",
      body: "京都市によると、多宝塔は1606年に豊臣秀頼が建てなおしたものです。",
      kata: ["tatemono"],
    },
  ],
  stories: [
    {
      title: "鳥羽離宮のはじまり",
      body: "京都市によると、鳥羽離宮（鳥羽殿）は1086年（応徳3年）に白河上皇がつくりはじめ、鳥羽上皇のときにほぼできあがりました。14世紀ごろまで、上皇の御所として使われました。",
    },
    {
      title: "おとろえと再興",
      body: "京都市によると、安楽寿院はのちにおとろえましたが、豊臣秀頼によって建てなおされました。",
    },
    {
      title: "地面の下の離宮",
      body: "京都市が出した鳥羽離宮跡の発掘調査の速報では、その地図に安楽寿院ものっています。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "平安時代の鳥羽離宮の御堂がはじまり" },
    { key: "文化財", score: 4, why: "重要文化財の阿弥陀如来坐像と五輪塔" },
    { key: "歴史の舞台", score: 4, why: "白河上皇・鳥羽上皇の鳥羽離宮" },
    { key: "技", score: 3, why: "約3メートルの鎌倉時代の五輪塔" },
    { key: "影響", score: 3, why: "豊臣秀頼が建てなおした" },
  ],
  compare: [
    {
      id: "jonangu",
      text: "城南宮も、鳥羽離宮のあたりにある神社です。2つを地図で見くらべてみましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "read",
      task: "安楽寿院のはじまりは、だれが建てた御堂？",
      choices: ["鳥羽上皇", "聖徳太子", "足利義満", "徳川家康"],
      answer: 0,
      reveal: "鳥羽上皇です（京都市）。",
    },
    {
      id: "m2",
      kind: "read",
      task: "鳥羽離宮をつくりはじめたのは何年？",
      choices: ["1086年", "794年", "1336年", "1603年"],
      answer: 0,
      reveal: "1086年（応徳3年）です（京都市）。",
    },
    {
      id: "m3",
      kind: "read",
      task: "多宝塔を1606年に建てなおした人は？",
      choices: ["豊臣秀頼", "豊臣秀吉", "織田信長", "徳川家光"],
      answer: 0,
      reveal: "豊臣秀頼です（京都市）。",
    },
  ],
  quiz: [
    {
      q: "安楽寿院の本尊は何ですか。",
      a: "阿弥陀如来坐像",
      why: "京都市による。重要文化財。",
    },
    {
      q: "安楽寿院の五輪塔にきざまれている年は何年ですか。",
      a: "1287年（弘安10年）",
      why: "京都市による。",
    },
    {
      q: "鳥羽離宮は、何世紀ごろまで上皇の御所として使われましたか。",
      a: "14世紀ごろ",
      why: "京都市による。",
    },
  ],
  sources: [
    {
      label: "京都市「京都歴史散策マップ 鳥羽離宮跡」",
      url: "https://www.city.kyoto.lg.jp/bunshi/cmsfiles/contents/0000120/120267/14.pdf",
    },
    {
      label: "京都市「京都歴史散策マップ 吉祥院・鳥羽」",
      url: "https://www.city.kyoto.lg.jp/bunshi/cmsfiles/contents/0000148/148088/32.pdf",
    },
    {
      label: "京都市「鳥羽離宮跡 発掘調査速報」",
      url: "https://www.city.kyoto.lg.jp/bunshi/cmsfiles/contents/0000269/269410/tobatoba.pdf",
    },
  ],
  checkedAt: "2026-12-06",
};
