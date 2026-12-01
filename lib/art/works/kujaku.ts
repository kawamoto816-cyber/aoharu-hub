import type { ArtWork } from "../types";

// 孔雀明王像（東京国立博物館）。年・大きさ・材料・持ち物・孔雀経法・色と技法は
// 東京文化財研究所×東京国立博物館「平安仏画」、東京国立博物館の Google Arts & Culture の解説、キヤノン綴プロジェクトで確認（2026-12-01）。
// 伝来と国宝に指定された年は今回の資料にないので書かない。
// 画像は Wikimedia Commons（パブリックドメイン）。推定価格は docs/art-price.md の規則（作品だけの記事がないので知名度1/3倍）。

export const KUJAKU: ArtWork = {
  id: "kujaku",
  group: "kokuho",
  title: "孔雀明王像",
  reading: "くじゃくみょうおうぞう",
  artist: "作者不詳",
  kokuho: true,
  hitokoto:
    "怒った顔が多い明王の中で、めずらしく穏やかな顔。毒を食べる孔雀に乗り、災いをのぞく仏。",
  data: [
    ["時代", "平安時代・12世紀"],
    ["形", "掛軸 1幅"],
    ["材料", "絹本著色"],
    ["大きさ", "縦147.9×横98.9cm"],
    ["所蔵", "東京国立博物館"],
  ],
  image: {
    src: "/media/art/kujaku.jpg",
    width: 811,
    height: 1200,
    alt: "大きく尾羽を広げた孔雀の背に、白い肌の仏が座っている",
    credit: {
      via: "Wikimedia Commons",
      author: "作者不詳",
      license: "Public domain",
      source: "https://commons.wikimedia.org/wiki/File:Kujaku_Myoo_edit.jpg",
    },
  },
  official: {
    label: "東京文化財研究所・東京国立博物館「平安仏画」孔雀明王像",
    url: "https://www.tobunken.go.jp/heian-tnm/kujaku-myoo-mahamayuri/",
  },
  points: [
    {
      title: "穏やかな明王",
      body: "明王の多くは怒った顔をしていますが、孔雀明王は穏やかで、慈悲の表情です。白い肌は、うすい桃色と朱の線でふちどられています。",
      kata: ["icon", "color"],
    },
    {
      title: "持ち物を数える",
      body: "右の手には蓮の花と、西瓜に似た果物。左の手にはざくろと、5本の孔雀の羽。何をいくつ持っているか、手を順に追ってみましょう。",
      kata: ["icon", "order"],
    },
    {
      title: "金の細い線",
      body: "衣や飾りには、金箔を細く切って貼る截金。孔雀の羽や蓮の葉脈は、金の粉をにかわで溶いた金泥で描いています。色のぼかしも見どころです。",
      kata: ["mat", "light"],
    },
  ],
  stories: [
    {
      title: "毒をのぞく孔雀",
      body: "孔雀は毒ヘビや毒虫を食べる鳥です。その孔雀を神格化した孔雀明王は、毒や恐れ、迷いをのぞいて人々を守ると信じられました。",
    },
    {
      title: "雨を呼ぶ、止める",
      body: "孔雀明王は、雨を降らせたり止めたり、災いをのぞいたりするための「孔雀経法」という儀式の本尊でした。",
    },
    {
      title: "院政期の色",
      body: "桃色・だいだい・朱・緑の衣、緑・青・朱・金の孔雀と光背。色を重ね、ぼかす技法は、院政期に発達したものです。",
    },
  ],
  values: [
    { key: "革新性", score: 4, why: "穏やかな明王を、華やかな色と金で描いた" },
    { key: "技術", score: 5, why: "截金・金泥・ぼかしを組み合わせる精密さ" },
    { key: "希少性", score: 5, why: "平安仏画の代表で、国宝" },
    { key: "物語", score: 3, why: "毒を食べる孔雀と、雨を祈る儀式" },
    { key: "影響", score: 4, why: "平安仏画の名品として紹介されつづけている" },
  ],
  price: {
    anchor: {
      title: "大日如来坐像",
      artist: "運慶（とされる）",
      sale: "2008年3月、クリスティーズ（ニューヨーク）",
      year: 2008,
      usd: 14_377_000,
      usdLabel: "約1,438万ドル（手数料こみ）",
      source: {
        label:
          "The Art Wolf「Dainichi Nyorai sold」（2008年3月20日。日本美術の落札記録と報じた）",
        url: "https://theartwolf.com/news/dainichi-nyorai-sold/",
      },
      rule: "③ 同じ時代（平安末〜鎌倉）の日本の美術の落札記録。仏像と同じく信仰の対象としてつくられた仏画で、出典のある大きな落札記録が見つからなかったため（普賢菩薩像と同じ扱い）",
      scoreTotal: 21,
      scoreWhy: "革新性4・技術5・希少性5・物語4・影響3",
      views: 49_516,
      viewsNote: "基準の作品の記事がないため、作者「運慶」の記事でくらべた",
    },
    popularityFixed: {
      value: 1 / 3,
      why: "この作品だけの Wikipedia の記事がない（「孔雀明王」は仏の記事）ため、知名度は下限の1/3倍",
    },
    condition: {
      value: 1,
      why: "国宝・美術館の所蔵品として、状態と来歴がはっきりしている",
    },
  },
  compare: [
    {
      id: "fugen",
      text: "同じ平安仏画の国宝。白い象に乗る普賢と、孔雀に乗る明王。截金の使い方を比べましょう。",
    },
    {
      id: "niou",
      text: "同じ「守る」仏でも、怒りの仁王と、穏やかな孔雀明王です。",
    },
  ],
  kata: ["icon", "color", "order", "mat", "compare"],
  quiz: [
    {
      q: "孔雀明王は、何という鳥に乗っていますか。",
      a: "孔雀",
      why: "毒ヘビや毒虫を食べる鳥で、毒をのぞく力の象徴。",
    },
    {
      q: "孔雀明王を本尊として、雨を祈ったり災いをのぞいたりした儀式を何といいますか。",
      a: "孔雀経法",
      why: "雨を降らせたり止めたり、災いをのぞくために行われた。",
    },
    {
      q: "金箔を細く切って貼り、衣の模様などを表す技法を何といいますか。",
      a: "截金",
      why: "孔雀の羽などには金泥も使われている。",
    },
  ],
  sources: [
    {
      label: "東京文化財研究所・東京国立博物館「平安仏画」孔雀明王像",
      url: "https://www.tobunken.go.jp/heian-tnm/kujaku-myoo-mahamayuri/",
    },
    {
      label: "東京国立博物館「孔雀明王像」（Google Arts & Culture）",
      url: "https://artsandculture.google.com/asset/kujaku-myoo-mahamayuri/uwEm0Ca3wrGrww",
    },
    {
      label: "キヤノン 綴プロジェクト「孔雀明王像」",
      url: "https://global.canon/ja/tsuzuri/works/kujakumyoozo/",
    },
  ],
  checkedAt: "2026-12-01",
};
