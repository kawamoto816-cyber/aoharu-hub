import type { ArtWork } from "../types";

// ミフラーブ（礼拝のくぼみ）。基本データはメトロポリタン美術館の公式 API（objects/449537）、内容は作品ページで確認（2026-12-02）。メモ：art-facts/seiyo-batch1.md
// 推定価格：基準にできる落札記録を出典つきで確かめられていないので、まだ計算しない。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。

export const MIHRAB: ArtWork = {
  id: "mihrab",
  group: "sekai",
  title: "ミフラーブ（礼拝のくぼみ）",
  artist: "イラン・イスファハーン",
  hitokoto:
    "小さく切ったタイルをすきまなくはめこんだ、高さ3.4メートルの壁のくぼみ。祈る人に、メッカの方角を教える。",
  data: [
    ["制作", "1354〜55年（イスラム暦755年）"],
    ["形", "建物の一部（礼拝のくぼみ）"],
    ["材料", "色ぐすりのタイルのモザイク"],
    ["大きさ", "高さ343.1×幅288.7cm、重さ約2トン"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/mihrab.jpg",
    width: 832,
    height: 1200,
    alt: "青・白・こい青のタイルでうめつくされた、先のとがったアーチ形のくぼみ。まわりの枠に白いアラビア文字がめぐり、くぼみの中は幾何学の文様と草花の文様",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "イスファハーンの工人",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Mihrab_(Prayer_Niche)_MET_DT473.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「Mihrab (Prayer Niche)」",
    url: "https://www.metmuseum.org/en/art/collection/search/449537",
  },
  points: [
    {
      title: "枠をめぐる文字",
      body: "外がわの枠には、コーランの句が、右下から上を通って左下まで書かれています。文字も、切ったタイルでできています。",
      kata: ["sho", "order"],
    },
    {
      title: "3つの書",
      body: "とがったアーチのふちには、角ばったクーフィー体で預言者のことば。くぼみの真ん中の枠には、流れるような書体の文。書体を使い分けています。",
      kata: ["sho", "icon"],
    },
    {
      title: "タイルのモザイク",
      body: "色のついた小さなタイルを切り、組み合わせて、文様と文字を作っています。絵の具でぬるのではなく、色のかけらをはめこむ技法です。",
      kata: ["mat", "kogei"],
    },
  ],
  stories: [
    {
      title: "モスクでいちばん大切な場所",
      body: "ミフラーブは、メッカの方角を示す壁のくぼみです。イスラム教徒はメッカに向かって祈るので、モスクの中でもっとも大切な部分とされます。",
    },
    {
      title: "神学校の壁から",
      body: "このミフラーブは、もとはイスファハーンの神学校（マドラサ）の建物の一部でした。",
    },
    {
      title: "モザイクタイルの早い例",
      body: "美術館は、モザイクタイルの技法で作られたもののうち、今に残るもっとも早く、もっともすぐれた例の一つとしています。",
    },
  ],
  values: [
    { key: "革新性", score: 5, why: "文字と文様をタイルのかけらで組む" },
    { key: "技術", score: 5, why: "切ったタイルをすきまなくはめこむ" },
    { key: "希少性", score: 5, why: "モザイクタイルの早い時期のすぐれた例" },
    { key: "物語", score: 4, why: "祈る方角を示す、モスクの中心" },
    { key: "影響", score: 4, why: "イスラム建築のタイル装飾を伝える" },
  ],
  priceNote:
    "基準にできる落札記録を出典つきで確かめられていないため、まだ計算していません。",
  compare: [
    {
      id: "bluequran",
      text: "どちらも文字が主役のイスラムの美術。金のインクで書いたコーランと、タイルで組んだコーランの句を比べましょう。",
    },
    {
      id: "dendur",
      text: "建物の一部が美術館に来た例どうし。エジプトの神殿と、イランの神学校のくぼみを比べましょう。",
    },
  ],
  kata: ["order", "sho", "icon", "mat", "kogei", "kenchiku"],
  quiz: [
    {
      q: "ミフラーブは、何を示すものですか。",
      a: "メッカの方角",
      why: "イスラム教徒はメッカに向かって祈る。",
    },
    {
      q: "文様や文字は、何で作られていますか。",
      a: "小さく切った色つきのタイル",
      why: "モザイクタイルの技法。",
    },
    {
      q: "このミフラーブは、もとはどんな建物にありましたか。",
      a: "イスファハーンの神学校（マドラサ）",
      why: "建物の一部だった。",
    },
  ],
  sources: [
    {
      label: "メトロポリタン美術館「Mihrab (Prayer Niche)」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/449537",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/449537）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/449537",
    },
  ],
  checkedAt: "2026-12-02",
};
