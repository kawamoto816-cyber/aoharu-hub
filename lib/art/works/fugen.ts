import type { ArtWork } from "../types";

// 普賢菩薩像（東京国立博物館）。基本データは文化遺産オンラインと東京文化財研究所×東京国立博物館の「平安仏画」サイトで確認（2026-12-01）。
// 超高精細画像での発見は artscape（2015年、有賀祥隆氏の話）による。女性の信仰との関係は推測なので書かない。

export const FUGEN: ArtWork = {
  id: "fugen",
  group: "kokuho",
  title: "普賢菩薩像",
  reading: "ふげんぼさつぞう",
  artist: "作者不詳",
  kokuho: true,
  hitokoto:
    "白い象に乗って、天から降りてくる菩薩。細く切った金の線が、衣をそっと光らせる。",
  data: [
    ["時代", "平安時代・12世紀"],
    ["形", "掛軸 1幅"],
    ["材料", "絹本著色"],
    ["大きさ", "縦159.1×横74.5cm"],
    ["所蔵", "東京国立博物館"],
    ["国宝の指定", "1951年"],
  ],
  image: {
    src: "/media/art/fugen.jpg",
    width: 562,
    height: 1200,
    alt: "白い象の背に座り、両手を合わせた菩薩。頭上に天蓋、まわりに花が舞う",
    credit: {
      via: "Wikimedia Commons（Google Arts & Culture）",
      author: "作者不詳",
      license: "Public domain",
      source:
        "https://commons.wikimedia.org/wiki/File:Fugen_Bosatsu(Samantabhadra)_-_Google_Art_Project.jpg",
    },
  },
  official: {
    label: "東京文化財研究所・東京国立博物館「平安仏画」普賢菩薩像",
    url: "https://www.tobunken.go.jp/heian-tnm/?p=27",
  },
  points: [
    {
      title: "金箔を細く切って貼る「截金」",
      body: "衣や背後の光の輪、象の鞍などに、金箔を細く切って貼る截金という技法が使われています。線を描くのではなく、金の細い線を1本ずつ貼っていくので、見る角度で光り方が変わります。",
      kata: ["mat", "light"],
    },
    {
      title: "白い肌を守る、うすい墨の線",
      body: "平安の仏画の多くは体の輪郭を朱の線で描きますが、この作品はうすい墨の線で描いています。肌の白さを損なわないための工夫と考えられています。",
      kata: ["mat", "color"],
    },
    {
      title: "ふり返る白い象",
      body: "白い象は画面の右から歩いてきて、ふり返っています。天から花が舞い、頭上には花の傘。菩薩がまさに現れた瞬間をとらえた画面と考えられています。",
      kata: ["comp", "icon"],
    },
  ],
  stories: [
    {
      title: "法華経を信じる人を守る菩薩",
      body: "平安時代、貴族のあいだで『法華経』が深く信仰されました。普賢菩薩は、法華経を信じる人を守る菩薩とされ、六本の牙のある白い象に乗って現れると説かれています。",
    },
    {
      title: "中国の絵の影響",
      body: "緑・朱・青のはっきりした色の組み合わせは、平安の仏画としてはめずらしく、中国（北宋）の絵画の影響が指摘されています。",
    },
    {
      title: "超高精細画像でわかったこと",
      body: "東京文化財研究所と東京国立博物館の研究会で、超高精細の画像を見直したところ、截金の線の下に刻んだ線があることや、截金の上から色が塗られている部分があることが確かめられました。なぜそうしたのかは、まだ分かっていません。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 4,
      why: "截金とうすい墨線で、白く気品ある菩薩像をつくった",
    },
    { key: "技術", score: 5, why: "細い截金を1本ずつ貼り、色と重ねる精密さ" },
    {
      key: "希少性",
      score: 5,
      why: "現存する普賢菩薩の絵の最高傑作の一つとされる国宝",
    },
    { key: "物語", score: 3, why: "法華経の信仰と、超高精細画像による新発見" },
    { key: "影響", score: 4, why: "平安仏画の代表として紹介される" },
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
      rule: "③ 同じ時代（平安末〜鎌倉）の日本の美術の落札記録。仏像と同じく信仰の対象としてつくられた仏画で、出典のある大きな落札記録が見つからなかったため",
      scoreTotal: 21,
      scoreWhy: "革新性4・技術5・希少性5・物語4・影響3",
    },
    popularityFixed: {
      value: 1 / 3,
      why: "この作品だけの Wikipedia の記事がないため、知名度は下限の1/3倍",
    },
    condition: {
      value: 1,
      why: "国宝・美術館の所蔵品として、状態と来歴がはっきりしている",
    },
  },
  compare: [
    {
      id: "genji",
      text: "同じ平安時代の絵。仏画は截金の金の線、源氏物語絵巻は厚い色で気品を出します。",
    },
    {
      id: "pearl",
      text: "白い肌の描き方を比べましょう。うすい墨線の普賢と、光の点のフェルメール。",
    },
  ],
  kata: ["mat", "light", "color", "comp", "icon"],
  quiz: [
    {
      q: "金箔を細く切って、絵の上に貼って模様や線を表す技法を何といいますか。",
      a: "截金（きりかね）",
      why: "見る角度で光り方が変わる。",
    },
    {
      q: "普賢菩薩が乗っている動物は何ですか。",
      a: "白い象（六本の牙がある）",
      why: "法華経を信じる人を守るために現れるとされる。",
    },
    {
      q: "この普賢菩薩像の体の輪郭は、何で描かれていますか。",
      a: "うすい墨の線",
      why: "平安仏画の多くは朱の線。肌の白さを損なわない工夫と考えられる。",
    },
  ],
  related: [
    {
      label: "中学美術：縄文・古墳の造形と仏像",
      href: "/learn/lecture/j-art-jomon-butsuzo",
    },
  ],
  sources: [
    {
      label: "文化遺産オンライン「普賢菩薩像」",
      url: "https://online.bunka.go.jp/heritages/detail/491901",
    },
    {
      label:
        "東京文化財研究所・東京国立博物館「平安仏画」普賢菩薩像（概要・基本データ）",
      url: "https://www.tobunken.go.jp/heian-tnm/?p=27",
    },
    {
      label:
        "artscape 影山幸一「アート・アーカイブ探求」（2015年・超高精細画像での発見）",
      url: "https://artscape.jp/study/art-achive/10107722_1982.html",
    },
  ],
  checkedAt: "2026-12-01",
};
