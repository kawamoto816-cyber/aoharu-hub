// 番外編「京都人の密かな愉しみ」聖地巡礼版（12/5）。番組名は NHK の表記どおり「愉しみ」。この番組だけ番組名を出してよい（12/4 じゅんさん）。
// ロケ地の公式の一覧はない（NHK・京都市・京都府のページで場所名なし。kyoto-facts/hisoka.md）。12/5 じゅんさんの決定で、ファンのまとめにある約60か所をすべて載せ、
// 場所ごとに根拠の強さ（公式／複数のまとめで一致／1つのまとめ）を示す。番組の映像・画像・せりふは使わない。店は名前だけで、価格・営業時間は書かない。

export type HisokaLevel = "official" | "multi" | "single";

export interface HisokaPlace {
  name: string;
  works: string;
  scene?: string;
  level: HisokaLevel;
  /** HISOKA_SOURCES の番号 */
  sources: number[];
  /** 京都観光の技法の名所ページ */
  spot?: string;
  /** 老舗ページ */
  shinise?: string;
}

export const HISOKA_LEVEL: Record<
  HisokaLevel,
  { label: string; note: string }
> = {
  official: {
    label: "公式",
    note: "場所の公式サイトが、撮影に協力したと書いている",
  },
  multi: { label: "まとめ2つ以上", note: "2つ以上のファンのまとめで一致" },
  single: { label: "まとめ1つ", note: "1つのファンのまとめだけにある" },
};

export const HISOKA_SOURCES: Record<number, { label: string; url: string }> = {
  1: {
    label:
      "「ドラマ『京都人の密かな愉しみ』のロケ地まとめ」（uttenainaze.com）",
    url: "https://uttenainaze.com/a-secret-pleasure-of-kyoto-residents/",
  },
  2: {
    label: "京都てっぱん日記「Blue 修行中 燃える秋」ロケ地まとめ",
    url: "https://otaku-son.hatenablog.com/entry/2020/12/02/105121",
  },
  3: {
    label: "ドラマの余白「Rouge-継承-のロケ地巡り」",
    url: "https://doramanoyohaku.com/kyotojin-rouge-keisho-location/",
  },
  4: {
    label: "blakistonlineのblog「ロケ地考察 その２」",
    url: "https://yamagoya.blog.jp/archives/71169173.html",
  },
  5: {
    label: "「「京都人の密かな愉しみ」のロケ地を歩く」（tokyo-kurenaidan.com）",
    url: "https://www.tokyo-kurenaidan.com/youtube_kyoto_001.htm",
  },
  6: {
    label: "月光喫茶室「桜散る」最終話ロケ地めぐり",
    url: "https://theatreimp.com/%E3%80%8C%E4%BA%AC%E9%83%BD%E4%BA%BA%E3%81%AE%E5%AF%86%E3%81%8B%E3%81%AA%E6%84%89%E3%81%97%E3%81%BF-%E6%A1%9C%E6%95%A3%E3%82%8B%E3%80%8D%E6%9C%80%E7%B5%82%E8%A9%B1%E3%83%AD%E3%82%B1%E5%9C%B0%E3%82%81/",
  },
};

/** 公式・自治体で確かめたこと（場所名が出ないものも、調べた記録として示す） */
export const HISOKA_OFFICIAL: { label: string; url: string; note: string }[] = [
  {
    label: "白龍園 公式サイト（2021年1月18日）",
    url: "http://hakuryuen.com/plan/media/post-1290/",
    note: "「Blue 修業中 4 燃える秋」に撮影協力し、ドキュメントの部分で取り上げられたと書いている。",
  },
  {
    label: "京都府ロケーション・スポット「京都人の密かな愉しみBlue修行中」",
    url: "https://www.pref.kyoto.jp/locaspot/archive/works/view/520.html",
    note: "監督は源孝志さん（2019年、NHK）。ロケ地の欄に場所の名前はない。",
  },
  {
    label:
      "京都市メディア支援センター 撮影実績（Blue 修行中「祇園さんの来はる夏」）",
    url: "https://ja.kyoto.travel/support/film/achievements/2019/08/blue-1.php",
    note: "ロケ地は「祇園祭」とだけある。",
  },
];

export const HISOKA_PLACES: HisokaPlace[] = [
  {
    name: "下鴨神社（相生社・糺の森）",
    works: "第1シリーズ",
    scene: "縁結びの場面",
    level: "multi",
    sources: [1, 5],
    spot: "shimogamo",
  },
  {
    name: "俵屋吉富 本店（室町通）",
    works: "第1シリーズ・Rouge 継承",
    scene: "菓子屋「久楽屋春信」の外観",
    level: "multi",
    sources: [1, 3, 5, 6],
    shinise: "tawaraya-yoshitomi",
  },
  {
    name: "茶ろん たわらや（小川通）",
    works: "第1シリーズ",
    scene: "秋の甘味の場面",
    level: "multi",
    sources: [1, 5],
  },
  {
    name: "雨宝院（西陣聖天）",
    works: "第1シリーズ・桜散る",
    scene: "日傘の場面",
    level: "multi",
    sources: [1, 5, 6],
    spot: "uhoin",
  },
  {
    name: "本法寺",
    works: "桜散る",
    scene: "桜の下の別れと再会",
    level: "multi",
    sources: [1, 4, 5, 6],
    spot: "honpoji",
  },
  {
    name: "本満寺",
    works: "第1シリーズ",
    scene: "オープニングの枝垂れ桜",
    level: "single",
    sources: [4],
    spot: "honmanji",
  },
  {
    name: "将軍塚 青龍殿",
    works: "第1シリーズ・Blue 修業中",
    scene: "各編の冒頭、京都を見わたす場面",
    level: "multi",
    sources: [1, 5],
    spot: "shogunzuka",
  },
  {
    name: "青蓮院門跡",
    works: "第1シリーズ",
    scene: "秋の作法の場面",
    level: "multi",
    sources: [1, 5],
    spot: "shorenin",
  },
  {
    name: "出町桝形商店街・出町ふたば",
    works: "第1シリーズ",
    scene: "買い物の場面",
    level: "single",
    sources: [1],
  },
  {
    name: "北野天満宮",
    works: "Blue 修業中",
    scene: "結婚式の場面",
    level: "single",
    sources: [1],
    spot: "kitanotenmangu",
  },
  {
    name: "おおきに迎賓館 黒門中立売邸",
    works: "Blue 修業中",
    scene: "師匠の家",
    level: "single",
    sources: [1],
  },
  {
    name: "同志社大学 今出川キャンパス",
    works: "第1シリーズ・Rouge 継承",
    scene: "大学（劇中の「洛志社」）",
    level: "multi",
    sources: [1, 3, 5],
  },
  {
    name: "霊鑑寺",
    works: "Rouge 継承",
    scene: "まことの花編",
    level: "multi",
    sources: [1, 3],
    spot: "reikanji",
  },
  {
    name: "下御霊神社",
    works: "Rouge 継承",
    level: "single",
    sources: [1],
    spot: "shimogoryo",
  },
  { name: "旧邸御室", works: "Rouge 継承", level: "single", sources: [1] },
  {
    name: "梨木神社（染井の水）",
    works: "第1シリーズ",
    scene: "水をくむ場面",
    level: "multi",
    sources: [1, 5],
    spot: "nashinoki",
  },
  {
    name: "銅駝会館（銅駝の水）",
    works: "第1シリーズ・Rouge 継承",
    scene: "井戸の場面",
    level: "multi",
    sources: [3, 5],
  },
  {
    name: "由岐神社（鞍馬）",
    works: "Rouge 継承",
    scene: "筆者の解釈で、根拠は書かれていない",
    level: "single",
    sources: [3],
    spot: "yukijinja",
  },
  {
    name: "高台寺和久傳",
    works: "Rouge 継承",
    scene: "料亭の外観（まとめの1つは「公式には確認できない」と書いている）",
    level: "multi",
    sources: [2, 3],
  },
  {
    name: "八坂神社（祇園神水）",
    works: "第1シリーズ",
    scene: "名水の場面",
    level: "single",
    sources: [5],
    spot: "yasaka",
  },
  {
    name: "鉄輪井",
    works: "第1シリーズ",
    scene: "井戸の場面",
    level: "single",
    sources: [5],
  },
  {
    name: "市比賣神社（天之真名井）",
    works: "第1シリーズ",
    scene: "名水の場面",
    level: "single",
    sources: [5],
  },
  {
    name: "錦天満宮（錦の水）",
    works: "第1シリーズ",
    scene: "名水の場面",
    level: "single",
    sources: [5],
    spot: "nishikitenmangu",
  },
  {
    name: "直珈琲（木屋町）",
    works: "第1シリーズ",
    scene: "喫茶店の場面",
    level: "single",
    sources: [5],
  },
  {
    name: "晦庵河道屋",
    works: "第1シリーズ",
    scene: "そば屋の場面",
    level: "single",
    sources: [5],
  },
  {
    name: "泉涌寺 雲龍院",
    works: "第1シリーズ",
    scene: "秋の縁結びの場面",
    level: "single",
    sources: [5],
    spot: "sennyuji",
  },
  {
    name: "イノダコーヒ 三条支店",
    works: "第1シリーズ",
    scene: "喫茶店の場面",
    level: "single",
    sources: [5],
  },
  {
    name: "妙心寺 衡梅院",
    works: "第1シリーズ",
    scene: "和菓子の打ち合わせの場面",
    level: "single",
    sources: [5],
    spot: "myoshinji",
  },
  {
    name: "妙心寺 大法院",
    works: "第1シリーズ",
    scene: "代替わり編",
    level: "multi",
    sources: [2, 5],
    spot: "myoshinji",
  },
  {
    name: "妙心寺 天球院",
    works: "第1シリーズ",
    scene: "井戸の場面",
    level: "single",
    sources: [5],
    spot: "myoshinji",
  },
  {
    name: "鹿王院（嵯峨）",
    works: "第1シリーズ",
    scene: "代替わり編",
    level: "single",
    sources: [5],
    spot: "rokuoin",
  },
  {
    name: "上御霊神社",
    works: "第1シリーズ",
    scene: "茅の輪くぐり",
    level: "single",
    sources: [5],
    spot: "kamigoryo",
  },
  {
    name: "千代豆腐",
    works: "第1シリーズ",
    scene: "豆腐屋の場面",
    level: "single",
    sources: [5],
  },
  {
    name: "あじき路地",
    works: "第1シリーズ",
    scene: "門掃き・水うち（まとめは「場所は未確認」と書いている）",
    level: "single",
    sources: [5],
  },
  {
    name: "興聖寺（宇治）・琴坂・朝霧橋",
    works: "第1シリーズ",
    scene: "托鉢の場面",
    level: "multi",
    sources: [5, 6],
    spot: "koshoji",
  },
  {
    name: "福寿園 宇治茶工房",
    works: "第1シリーズ",
    scene: "冬の場面",
    level: "single",
    sources: [5],
  },
  {
    name: "宮川町",
    works: "第1シリーズ・Blue 修業中",
    scene: "芸妓・舞妓の場面",
    level: "multi",
    sources: [3, 5],
  },
  {
    name: "吉田神社（節分祭）",
    works: "第1シリーズ",
    scene: "冬の節分",
    level: "single",
    sources: [3],
    spot: "yoshida",
  },
  {
    name: "相国寺 瑞春院",
    works: "第1シリーズ",
    scene: "門と襖絵",
    level: "single",
    sources: [5],
    spot: "shokokuji",
  },
  {
    name: "古美術 雨月",
    works: "第1シリーズ",
    scene: "秋の月待ちの場面",
    level: "single",
    sources: [5],
  },
  {
    name: "車折神社",
    works: "第1シリーズ",
    scene: "重陽祭",
    level: "single",
    sources: [5],
    spot: "kurumazaki",
  },
  {
    name: "今宮神社（お玉の井）・一文字屋和輔",
    works: "第1シリーズ",
    scene: "夏の味覚編",
    level: "single",
    sources: [5],
    spot: "imamiya",
  },
  {
    name: "一休寺（京田辺）",
    works: "Blue 修業中",
    scene: "燃える秋",
    level: "multi",
    sources: [2, 3],
    spot: "ikkyuji",
  },
  {
    name: "地蔵院（西京区）",
    works: "Blue 修業中",
    scene: "燃える秋",
    level: "multi",
    sources: [2, 3],
    spot: "jizoin",
  },
  {
    name: "東福寺 光明院",
    works: "Blue 修業中",
    scene: "燃える秋のオープニング",
    level: "multi",
    sources: [2, 3],
    spot: "tofukuji",
  },
  {
    name: "光明寺（長岡京）",
    works: "Blue 修業中",
    scene: "燃える秋（紅葉の名所として紹介）",
    level: "single",
    sources: [2],
    spot: "komyoji",
  },
  {
    name: "瑠璃光院",
    works: "Blue 修業中",
    scene: "苔の手入れの場面",
    level: "single",
    sources: [2],
    spot: "rurikoin",
  },
  {
    name: "岩倉実相院",
    works: "Blue 修業中",
    scene: "燃える秋の床もみじ",
    level: "multi",
    sources: [2, 3],
    spot: "jissoin",
  },
  {
    name: "白龍園",
    works: "Blue 修業中",
    scene: "燃える秋のドキュメント部分",
    level: "official",
    sources: [2],
  },
  {
    name: "ブランピエール",
    works: "Blue 修業中",
    scene: "レストランの場面",
    level: "single",
    sources: [2],
  },
  {
    name: "ギャラリー而水",
    works: "Blue 修業中",
    scene: "器を納める店",
    level: "single",
    sources: [2],
  },
  {
    name: "ホテルオークラ京都 地下広場",
    works: "Blue 修業中",
    scene: "演奏を聴く場面",
    level: "single",
    sources: [2],
  },
  {
    name: "京まちや平安宮",
    works: "第1シリーズ",
    scene: "となりの町家（まとめの筆者は「推測」と書いている）",
    level: "single",
    sources: [4],
  },
  {
    name: "長江家住宅",
    works: "桜散る",
    scene: "まとめの筆者は「伝え聞いた話」と書いている",
    level: "single",
    sources: [4],
  },
  {
    name: "報恩寺（鳴虎）",
    works: "第1シリーズ",
    scene: "除夜の鐘（まとめの筆者は「位置からの推定」と書いている）",
    level: "single",
    sources: [4],
    spot: "hoonji",
  },
  {
    name: "満願寺（左京区）",
    works: "桜散る",
    scene: "しだれ桜",
    level: "single",
    sources: [6],
  },
  {
    name: "背割堤（八幡市）",
    works: "桜散る",
    scene: "桜の名所として紹介",
    level: "single",
    sources: [6],
  },
  {
    name: "石山寺（大津市）",
    works: "桜散る",
    scene: "花見の場面",
    level: "single",
    sources: [6],
  },
  {
    name: "西寿寺（右京区）",
    works: "桜散る",
    scene: "石段の場面",
    level: "single",
    sources: [6],
  },
];
