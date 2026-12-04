import type { KyotoSpot } from "../types";

// 本能寺（京都市中京区）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は京都市中京区の資料「本能寺」、京都市埋蔵文化財研究所「リーフレット京都」No.380（2020年8月）「本能寺跡出土の瓦」で確認（2026-12-03）。
// 寺の公式サイトは今回開けず確かめられなかったので、official は京都市の資料にする。移転の年は資料にないので書かない。

export const HONNOJI: KyotoSpot = {
  id: "honnoji",
  kind: "tera",
  name: "本能寺",
  reading: "ほんのうじ",
  hitokoto:
    "織田信長が最期をむかえた寺。ただし、いまの本能寺は秀吉の命で移ったあとの場所にある。",
  data: [
    ["宗派", "法華宗本門流の本山"],
    [
      "はじまり",
      "1415年（応永22年）、日隆が「本応寺」として開いた。1433年に本能寺と改めた",
    ],
    [
      "本能寺の変",
      "1582年（天正10年）6月2日の早朝、明智光秀の謀反で信長が亡くなった",
    ],
    ["いまの場所", "豊臣秀吉の命で、寺町御池に移った"],
    ["もとの場所", "西洞院通と蛸薬師通の交差点の北西あたり"],
    ["場所", "京都市中京区"],
  ],
  image: {
    src: "/media/kyoto/honnoji.jpg",
    width: 1280,
    height: 960,
    alt: "いまの本能寺の本堂（寺町御池）",
    credit: {
      via: "Wikimedia Commons",
      author: "Hyppolyte de Saint-Rambert",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Honnō-ji_Kyoto_hdsr_IMG_6995.jpg",
    },
  },
  official: {
    label: "京都市中京区「本能寺」の資料（PDF）",
    url: "https://www.city.kyoto.lg.jp/nakagyo/cmsfiles/contents/0000318/318222/11honno.pdf",
  },
  points: [
    {
      title: "変のときの本能寺は別の場所",
      body: "1582年の本能寺の変のとき、本能寺は、北は六角・南は蛸薬師・東は西洞院・西は油小路に囲まれた場所にあり、堀をめぐらせた城のような寺でした。いまの寺町御池の本能寺は、そのあと豊臣秀吉の命で移った場所です。",
      kata: ["ricchi"],
      image: {
        src: "/media/kyoto/honnoji-p0.jpg",
        width: 1280,
        height: 960,
        alt: "ビルにかこまれた境内に立つ、大きな瓦屋根の本堂",
        caption: "いまの本能寺（寺町御池）の本堂",
        credit: {
          via: "Wikimedia Commons",
          author: "そらみみ",
          license: "CC BY-SA 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Hondo_of_Honnoji_Temple.JPG",
        },
      },
    },
    {
      title: "地面の下に残る火事の跡",
      body: "もとの本能寺の跡では4回の発掘調査が行われ、熱で白や橙色に変わった瓦や、焼けた壁土が見つかりました。瓦は堀などに埋められていました。出土品は2019年度に京都市の文化財に指定されています。",
      kata: ["ricchi", "sakuhin"],
    },
    {
      title: "「能」の字のなぞ",
      body: "本能寺の「能」の字は、ふつうとちがう形（異体字）で書かれます。「火事をきらって字を変えた」という俗説がありますが、変で焼けた建物の瓦にも同じ字が使われていたことがわかり、この俗説は成り立たなくなりました。",
      kata: ["kurashi"],
      image: {
        src: "/media/kyoto/honnoji-p2.jpg",
        width: 1280,
        height: 1280,
        alt: "丸い瓦。まん中に、ふつうとちがう形の「能」の字",
        caption: "本能寺跡から出土した軒丸瓦。「能」の字が見える",
        credit: {
          via: "Wikimedia Commons",
          author: "Saigen Jiro",
          license: "Public domain",
          source:
            "https://commons.wikimedia.org/wiki/File:%E6%9C%AC%E8%83%BD%E5%AF%BA%E8%B7%A1%E5%87%BA%E5%9C%9F_%E8%BB%92%E4%B8%B8%E7%93%A6.JPG",
        },
      },
    },
  ],
  stories: [
    {
      title: "信長の最期の地の石碑",
      body: "いまの堀川高校本能館のあたり（元本能小学校の跡）は、信長が自刃した場所とされ、「旧本能寺跡」の石碑が建っています。",
    },
    {
      title: "何度も建て直された寺",
      body: "本能寺は、変より前にもこわされたり焼き討ちにあったりして、何度も建て直されました。変のあとの跡地は片付けられ、そこに建物が建てられることはありませんでした。",
      image: {
        src: "/media/kyoto/honnoji-s1.jpg",
        width: 1280,
        height: 836,
        alt: "建物の前に立つ灰色の石碑。「本能寺跡」ときざまれている",
        caption: "もとの本能寺の跡に建つ「本能寺跡」の石碑",
        credit: {
          via: "Wikimedia Commons",
          author: "Saigen Jiro",
          license: "CC0",
          licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Honnoji-ato,_sekihi.jpg",
        },
      },
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "1415年に開かれた" },
    { key: "文化財", score: 3, why: "本能寺跡の出土品が京都市の文化財" },
    { key: "歴史の舞台", score: 5, why: "1582年の本能寺の変" },
    { key: "技", score: 2, why: "堀をめぐらせた城のような寺だった" },
    { key: "影響", score: 4, why: "法華宗本門流の本山" },
  ],
  compare: [
    {
      id: "daitokuji",
      text: "本能寺で亡くなった信長の葬儀を、秀吉は大徳寺で行いました。2つの寺を地図で確かめましょう。",
    },
    {
      id: "chishakuin",
      text: "本能寺は秀吉の命で場所を移り、智積院は秀吉の子の寺の跡に開かれました。秀吉が京都の寺を動かした例を比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "寺の名前が書かれた所で「能」の字を見よう。どうなっている？",
      choices: [
        "ふつうとちがう形で書かれている",
        "赤い字で書かれている",
        "ひらがなで書かれている",
        "字がぬけている",
      ],
      answer: 0,
      reveal:
        "ふつうとちがう形（異体字）。「火事をきらって変えた」という俗説は、成り立たなくなりました。",
    },
    {
      id: "m2",
      kind: "read",
      task: "いまの本能寺は、本能寺の変のときと同じ場所？",
      choices: ["同じ場所", "ちがう場所"],
      answer: 1,
      reveal:
        "ちがう場所。変のときの本能寺は、西洞院や油小路に囲まれた所にありました。",
    },
    {
      id: "m3",
      kind: "read",
      task: "本能寺をいまの場所に移すよう命じたのはだれ？",
      choices: ["織田信長", "明智光秀", "豊臣秀吉", "徳川家康"],
      answer: 2,
      reveal: "豊臣秀吉。変のあと、寺町御池のいまの場所に移りました。",
    },
  ],
  quiz: [
    {
      q: "本能寺の変が起きた年と月日を答えましょう。",
      a: "1582年（天正10年）6月2日",
      why: "明智光秀の謀反で、織田信長が亡くなった。",
    },
    {
      q: "いまの寺町御池の本能寺は、変のときと同じ場所ですか。",
      a: "ちがう（秀吉の命で移った）",
      why: "もとは西洞院通と蛸薬師通の交差点の北西あたりにあった。",
    },
    {
      q: "もとの本能寺の跡から出た瓦が、白や橙色に変わっているのはなぜですか。",
      a: "火事の熱のため",
      why: "本能寺の変の火事の跡と考えられている。",
    },
  ],
  sources: [
    {
      label: "京都市中京区「本能寺」（PDF）",
      url: "https://www.city.kyoto.lg.jp/nakagyo/cmsfiles/contents/0000318/318222/11honno.pdf",
    },
    {
      label:
        "京都市埋蔵文化財研究所「リーフレット京都」No.380「本能寺跡出土の瓦」（2020年）",
      url: "https://sitereports.nabunken.go.jp/files/attach/48/48262/129477_1_%E3%83%AA%E3%83%BC%E3%83%95%E3%83%AC%E3%83%83%E3%83%88%E4%BA%AC%E9%83%BD.pdf",
    },
  ],
  checkedAt: "2026-12-03",
};
