import type { KyotoSpot } from "../types";

// 大覚寺（旧嵯峨御所）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は大覚寺 公式サイト、京都観光Navi（京都市観光協会）の紅葉情報、るるぶ&more.で確認（2026-12-03）。
// 「日本最古の林泉式庭園」は京都観光Naviの表現として書く。名古曽の滝跡は今回の資料にないので書かない。

export const DAIKAKUJI: KyotoSpot = {
  id: "daikakuji",
  kind: "tera",
  name: "大覚寺",
  reading: "だいかくじ",
  formal: "旧嵯峨御所 大本山大覚寺",
  hitokoto:
    "嵯峨天皇の離宮が寺になった。天皇や皇族が住んだ門跡寺院で、大沢池と、いけばな嵯峨御流のふるさと。",
  data: [
    ["宗派", "真言宗大覚寺派の大本山"],
    ["はじまり", "嵯峨天皇の離宮「嵯峨院」。876年（貞観18年）に寺になった"],
    ["開山", "恒寂入道親王（嵯峨天皇の孫）"],
    ["宸殿", "重要文化財。京都御所から移したと伝わる"],
    ["大沢池", "名勝。まわりに桜や楓が約700本"],
    ["場所", "京都市右京区嵯峨"],
  ],
  image: {
    src: "/media/kyoto/daikakuji.jpg",
    width: 1280,
    height: 853,
    alt: "夜の大沢池。水面に紅葉と灯りが映る",
    credit: {
      via: "Wikimedia Commons",
      author: "ttshr1970",
      license: "CC BY 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Daikaku-ji,_Osawa-no-ike_(Pond)_-1_(November_2013)_-_panoramio.jpg",
    },
  },
  official: {
    label: "大覚寺 公式サイト（拝観の案内はこちら）",
    url: "https://www.daikakuji.or.jp/",
  },
  tour: [
    {
      src: "/media/kyoto/daikakuji-t1.jpg",
      width: 1280,
      height: 851,
      alt: "松と丸くかりこんだ木のあいだに立つ、瓦屋根の小さな門",
      caption: "境内の門",
      credit: {
        via: "Wikimedia Commons",
        author: "DimiTalen",
        license: "CC0",
        licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Small_gate_between_two_courts,_Daikaku-ji,_Kyoto,_2016.jpg",
      },
    },
    {
      src: "/media/kyoto/daikakuji-t2.jpg",
      width: 1280,
      height: 960,
      alt: "石の手すりがついた、広い石の橋",
      caption: "入口の前の石橋",
      credit: {
        via: "Wikimedia Commons",
        author: "Yanajin33",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Daikaku-ji_Buddhist_Temple_-_Stone_bridge_in_front_of_the_entrance.jpg",
      },
    },
    {
      src: "/media/kyoto/daikakuji-t3.jpg",
      width: 1280,
      height: 960,
      alt: "白い砂の庭に、木のさくでかこまれた1本の木が立つ。おくにお堂の屋根が見える",
      caption: "白砂の庭",
      credit: {
        via: "Wikimedia Commons",
        author: "popsaurus",
        license: "CC BY 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:%E5%A4%A7%E8%A6%9A%E5%AF%BA%EF%BC%88Daikaku-ji%EF%BC%89_-_panoramio.jpg",
      },
    },
  ],
  points: [
    {
      title: "天皇の住まいだった寺",
      body: "大覚寺は、代々天皇や皇族が住職をつとめた門跡寺院です。鎌倉時代には後嵯峨・亀山・後宇多の法皇がここで院政を行い、明治時代まで「嵯峨御所」とよばれました。",
      kata: ["ricchi", "tatemono"],
    },
    {
      title: "唐の湖をまねた大沢池",
      body: "大沢池は、平安時代に唐（中国）の洞庭湖をまねて造られた庭で、京都観光Naviは「日本最古の林泉式庭園」と紹介しています。池のまわりには桜や楓が約700本、池の中には約3000株の蓮があります。",
      kata: ["niwa"],
      image: {
        src: "/media/kyoto/daikakuji-p1.jpg",
        width: 1280,
        height: 853,
        alt: "山を背にした広い池。水面に空と木がうつり、岸に桜が咲く",
        caption: "春の大沢池",
        credit: {
          via: "Wikimedia Commons",
          author: "ignis",
          license: "CC BY-SA 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Osawaike_spring_Kyoto_001_JPN.jpg",
        },
      },
    },
    {
      title: "御所から来た宸殿",
      body: "宸殿（重要文化財）は、後水尾天皇から賜り、京都御所から移したと伝わる建物です。牡丹の間・紅梅の間の襖絵は狩野山楽が描きました。",
      kata: ["tatemono", "sakuhin"],
      image: {
        src: "/media/kyoto/daikakuji-p2.jpg",
        width: 1280,
        height: 960,
        alt: "格子の手すりがつづく、屋根の深い広い縁側",
        caption: "宸殿の入口のあたりの縁側",
        credit: {
          via: "Wikimedia Commons",
          author: "Yanajin33",
          license: "CC BY-SA 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Daikaku-ji_Buddhist_Temple_-_Entrance_for_Shinden.jpg",
        },
      },
    },
  ],
  stories: [
    {
      title: "60年に1度ひらく般若心経",
      body: "818年、疫病が広がったとき、嵯峨天皇が般若心経を書き写して納めたと伝えられます。この「勅封心経」は60年に1度だけ開かれ、2018年に開封法会が行われました。",
    },
    {
      title: "いけばなのふるさと",
      body: "大覚寺には、いけばな「嵯峨御流」の華道総司所があります。2018年には、創流1200年を記念する華道祭が開かれました。",
    },
    {
      title: "池に舟をうかべる",
      body: "「観月の夕べ」では、大沢池に龍頭鷁首舟をうかべる催しが行われてきました。",
      image: {
        src: "/media/kyoto/daikakuji-s2.jpg",
        width: 1280,
        height: 960,
        alt: "桜の下の池にうかぶ、船首に龍の頭をつけた屋根つきの舟",
        caption: "大沢池にうかぶ龍頭鷁首舟",
        credit: {
          via: "Wikimedia Commons",
          author: "モフミ",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:%E5%B5%AF%E5%B3%A8%E5%BE%A1%E6%B5%81%E8%8F%AF%E9%81%93%E7%A5%AD_%E9%BE%8D%E9%A0%AD%E9%B7%81%E9%A6%96%E8%88%9F.jpg",
        },
      },
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "平安時代のはじめの離宮。876年に寺に" },
    { key: "文化財", score: 4, why: "宸殿などが重要文化財。大沢池が名勝" },
    {
      key: "歴史の舞台",
      score: 5,
      why: "嵯峨天皇、鎌倉時代の院政、嵯峨御所",
    },
    { key: "技", score: 4, why: "狩野山楽の襖絵と、唐の湖をまねた池の庭" },
    { key: "影響", score: 4, why: "真言宗大覚寺派の大本山。いけばな嵯峨御流" },
  ],
  compare: [
    {
      id: "ninnaji",
      text: "仁和寺も天皇が開き、出家した天皇が住んだ寺で、御所の紫宸殿を移した金堂があります。2つの「御所の寺」を比べましょう。",
    },
    {
      id: "nanzenji",
      text: "南禅寺は亀山上皇の離宮から、大覚寺は嵯峨天皇の離宮から寺になりました。離宮が寺になった2つの例です。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "大沢池のほとりに立とう。この池がまねたとされる中国の湖は？",
      choices: ["西湖", "洞庭湖", "太湖", "青海湖"],
      answer: 1,
      reveal: "洞庭湖。平安時代に造られた庭です。",
    },
    {
      id: "m2",
      kind: "read",
      task: "案内を読もう。大覚寺は明治時代まで何とよばれていた？",
      choices: ["嵯峨御所", "粟田御所", "桂離宮", "仙洞御所"],
      answer: 0,
      reveal: "嵯峨御所。鎌倉時代には3人の法皇がここで院政を行いました。",
    },
    {
      id: "m3",
      kind: "read",
      task: "嵯峨天皇が書き写した般若心経は、何年に1度開かれる？",
      choices: ["10年に1度", "33年に1度", "60年に1度", "100年に1度"],
      answer: 2,
      reveal: "60年に1度。2018年に開封法会が行われました。",
    },
  ],
  quiz: [
    {
      q: "大覚寺は、もともとだれの離宮でしたか。",
      a: "嵯峨天皇",
      why: "離宮「嵯峨院」が、876年に寺になった。",
    },
    {
      q: "大沢池がまねたとされる、中国の湖の名前は何ですか。",
      a: "洞庭湖",
      why: "平安時代に、唐の洞庭湖をまねて造られた。",
    },
    {
      q: "嵯峨天皇が書き写した般若心経は、何年に1度開かれますか。",
      a: "60年に1度",
      why: "「勅封心経」とよばれ、2018年に開封法会が行われた。",
    },
  ],
  sources: [
    { label: "大覚寺 公式サイト", url: "https://www.daikakuji.or.jp/" },
    {
      label: "京都観光Navi（京都市観光協会）紅葉情報「大覚寺」",
      url: "https://ja.kyoto.travel/flower/momiji/single.php?flower_id=1223",
    },
    {
      label: "るるぶ&more.「旧嵯峨御所 大本山 大覚寺」",
      url: "https://rurubu.jp/andmore/spot/80027272/",
    },
  ],
  checkedAt: "2026-12-03",
};
