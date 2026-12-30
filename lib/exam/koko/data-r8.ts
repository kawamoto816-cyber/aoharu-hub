import type { KokoPref } from "./types";

// 令和8年度の問題・正答表が公式に公開されていて、過去問チャレンジ (lib/koko) を作った17都府県。
// 大問の並びと配点は、令和8年度の問題と正答表から数えた。作文・漢字は、練習しやすいように大問を分けたところがある。
// 国語は、文章が非公開の大問も、正答表などで配点が分かるものはその点にした (分からないものは koseiNote に書く)。

const R8 = "大問の並びと配点は、教育委員会が公開している令和8年度の問題・正答表をもとにしました。";
const KYU = "作文などは、練習しやすいように大問を分けています。";

export const KOKO_R8: KokoPref[] = [
  {
    slug: "tokyo", pref: "東京都", total: 100, source: "東京都教育委員会「令和9年度東京都立高等学校入学者選抜実施要綱」（各教科50分・100点）", kosei: "official", koseiNote: `${R8}${KYU}`,
    note: "一部の都立高校は、国語・数学・英語で学校ごとの自校作成問題を使います。このページは共通問題の型です。",
    subjects: {
      kokugo: [50, [["kanji", 20, 10], ["bungaku", 25, 5], ["setsumei", 20, 4], ["sakubun", 10, 1], ["koten", 25, 5]]],
      math: [50, [["mkomon", 46, 9], ["shiki", 12, 3], ["kansu", 15, 3], ["heimen", 17, 4], ["kukan", 10, 2]]],
      eigo: [50, [["listen", 20, 5], ["taiwa", 24, 5], ["chobun", 44, 7], ["eisaku", 12, 1]]],
      rika: [50, [["rkomon", 24, 6], ["rsogo", 16, 4], ["chigaku", 16, 4], ["seibutsu", 12, 3], ["kagaku", 16, 4], ["butsuri", 16, 4]]],
      shakai: [50, [["skomon", 15, 3], ["sekai", 15, 3], ["nihon", 15, 3], ["rekishi", 20, 4], ["komin", 20, 4], ["ssogo", 15, 3]]],
    },
  },
  {
    slug: "aomori", pref: "青森県", total: 100, source: "青森県教育委員会「令和9年度青森県立高等学校入学者選抜要項」（国語・英語50分、数学・社会・理科45分）と、令和8年度の採点基準（各100点）", kosei: "official", koseiNote: `${R8}国語の論説文と小説は文章が非公開のため、2題の配点の分け方は目安です。${KYU}`,
    subjects: {
      kokugo: [50, [["hanashi", 16, 4], ["kanji", 12, 11], ["koten", 14, 5], ["setsumei", 22, 5], ["bungaku", 26, 6], ["sakubun", 10, 1]]],
      math: [45, [["mkomon", 43, 12], ["shiki", 11, 4], ["zukei", 17, 5], ["kansu", 12, 4], ["ichiji", 17, 5]]],
      eigo: [50, [["listen", 27, 9], ["goi", 14, 6], ["taiwa", 13, 5], ["chobun", 40, 7], ["eisaku", 6, 1]]],
      rika: [45, [["rkomon", 20, 8], ["rsogo", 20, 8], ["seibutsu", 15, 5], ["kagaku", 15, 5], ["butsuri", 15, 5], ["chigaku", 15, 5]]],
      shakai: [45, [["sekai", 15, 7], ["nihon", 13, 5], ["kodai", 16, 6], ["kindai", 15, 6], ["seiji", 15, 6], ["keizai", 12, 5], ["komin", 14, 6]]],
    },
  },
  {
    slug: "akita", pref: "秋田県", total: 100, source: "秋田県教育委員会の学力検査のページ（国語・数学・英語60分、理科・社会50分）と、令和8年度の採点基準（各100点）", kosei: "official", koseiNote: `${R8}国語の「聞くこと」・論説文・小説の配点の分け方は、令和7年度の採点基準を参考にした目安です。数学の最後の大問は、本番では学校が指示した1問に答えます。`,
    subjects: {
      kokugo: [60, [["hanashi", 10, 4], ["chishiki", 14, 7], ["setsumei", 24, 6], ["bungaku", 22, 6], ["koten", 18, 5], ["sakubun", 12, 1]]],
      math: [60, [["mkomon", 32, 8], ["msogo", 21, 6], ["shiki", 16, 4], ["kansu", 16, 4], ["zukei", 15, 3]]],
      eigo: [60, [["listen", 20, 10], ["goi", 15, 6], ["taiwa", 27, 6], ["chobun", 30, 6], ["eisaku", 8, 1]]],
      rika: [50, [["seibutsu", 18, 7], ["kagaku", 18, 6], ["chigaku", 18, 6], ["butsuri", 18, 6], ["rsogo", 14, 6], ["rsogo", 14, 6]]],
      shakai: [50, [["sekai", 16, 7], ["nihon", 16, 6], ["rekishi", 34, 12], ["komin", 34, 12]]],
    },
  },
  {
    slug: "gunma", pref: "群馬県", total: 100, source: "群馬県の令和9年度入学者選抜の実施要項（各教科50分・100点）", kosei: "official", koseiNote: R8,
    subjects: {
      kokugo: [50, [["setsumei", 36, 7], ["bungaku", 16, 4], ["koten", 17, 5], ["hanashi", 13, 4], ["kanji", 18, 9]]],
      math: [50, [["mkomon", 40, 11], ["tokei", 8, 2], ["heimen", 18, 4], ["kansu", 17, 4], ["kukan", 17, 4]]],
      eigo: [50, [["listen", 28, 9], ["gojun", 9, 3], ["goi", 15, 5], ["taiwa", 15, 4], ["chobun", 17, 5], ["eisaku", 16, 1]]],
      rika: [50, [["rkomon", 21, 8], ["seibutsu", 19, 7], ["chigaku", 20, 8], ["kagaku", 20, 8], ["butsuri", 20, 7]]],
      shakai: [50, [["ssogo", 16, 5], ["nihon", 15, 5], ["sekai", 14, 5], ["kodai", 14, 5], ["kindai", 15, 5], ["keizai", 13, 5], ["seiji", 13, 5]]],
    },
  },
  {
    slug: "saitama", pref: "埼玉県", total: 100, source: "埼玉県教育委員会の令和9年度入学者選抜の資料（各教科50分）と、令和8年度の採点の手引（各100点）", kosei: "official", koseiNote: `${R8}${KYU}`,
    note: "令和9年度入試から、マークシート方式と記述式を組み合わせた答え方になります（県の発表では、配点でマークシートが9割程度）。数学と英語は、一部の学校で「学校選択問題」を使います。このページは共通問題の型です。",
    subjects: {
      kokugo: [50, [["bungaku", 26, 5], ["chishiki", 24, 10], ["setsumei", 26, 5], ["koten", 12, 4], ["sakubun", 12, 1]]],
      math: [50, [["mkomon", 65, 12], ["zukei", 11, 2], ["ichiji", 14, 3], ["tokei", 10, 2]]],
      eigo: [50, [["listen", 28, 11], ["goi", 17, 5], ["taiwa", 25, 6], ["chobun", 24, 6], ["eisaku", 6, 1]]],
      rika: [50, [["rkomon", 24, 8], ["chigaku", 19, 5], ["seibutsu", 19, 5], ["kagaku", 19, 5], ["butsuri", 19, 5]]],
      shakai: [50, [["sekai", 14, 4], ["nihon", 16, 5], ["kodai", 16, 5], ["kindai", 17, 5], ["komin", 23, 7], ["ssogo", 14, 4]]],
    },
  },
  {
    slug: "kanagawa", pref: "神奈川県", total: 100, source: "神奈川県教育委員会の令和9年度入学者選抜の資料（各教科50分）と、令和8年度の正答表（各100点）", kosei: "official", koseiNote: `${R8}${KYU}`,
    note: "本番は、記号をえらぶマークシートの問題が中心です。",
    subjects: {
      kokugo: [50, [["kanji", 20, 9], ["bungaku", 24, 6], ["setsumei", 30, 7], ["koten", 16, 4], ["hanashi", 10, 3]]],
      math: [50, [["keisan", 15, 5], ["mkomon", 24, 6], ["zukei", 25, 6], ["kansu", 15, 3], ["kakuritsu", 11, 2], ["kukan", 10, 2]]],
      eigo: [50, [["listen", 21, 7], ["goi", 18, 9], ["gojun", 15, 5], ["eisaku", 5, 1], ["taiwa", 25, 5], ["chobun", 16, 4]]],
      rika: [50, [["butsuri", 9, 3], ["kagaku", 9, 4], ["seibutsu", 9, 3], ["chigaku", 9, 3], ["butsuri", 16, 6], ["kagaku", 16, 4], ["seibutsu", 16, 5], ["chigaku", 16, 5]]],
      shakai: [50, [["sekai", 14, 5], ["nihon", 15, 5], ["kodai", 15, 5], ["kindai", 15, 5], ["keizai", 14, 5], ["seiji", 15, 5], ["kokusai", 12, 4]]],
    },
  },
  {
    slug: "shizuoka", pref: "静岡県", total: 50, source: "静岡県教育委員会の令和9年度入学者選抜の資料（各教科50分・50点）", kosei: "official", koseiNote: R8,
    subjects: {
      kokugo: [50, [["bungaku", 15, 6], ["setsumei", 13, 5], ["hanashi", 9, 5], ["koten", 7, 4], ["sakubun", 6, 1]]],
      math: [50, [["keisan", 12, 6], ["mkomon", 6, 3], ["shiki", 5, 2], ["kukan", 7, 3], ["tokei", 3, 2], ["kansu", 8, 3], ["heimen", 9, 3]]],
      eigo: [50, [["listen", 14, 7], ["taiwa", 16, 6], ["eisaku", 4, 1], ["chobun", 16, 7]]],
      rika: [50, [["rkomon", 6, 4], ["seibutsu", 11, 6], ["kagaku", 11, 7], ["chigaku", 5, 3], ["chigaku", 6, 4], ["butsuri", 11, 6]]],
      shakai: [50, [["rekishi", 18, 12], ["nihon", 12, 9], ["sekai", 9, 7], ["komin", 11, 5]]],
    },
  },
  {
    slug: "gifu", pref: "岐阜県", total: 100, source: "岐阜県教育委員会の令和9年度入学者選抜の要項（1教科50分）と、令和8年度の正答（各100点）", kosei: "official", koseiNote: `${R8}${KYU}`,
    subjects: {
      kokugo: [50, [["kanji", 20, 10], ["bungaku", 25, 6], ["setsumei", 25, 6], ["koten", 15, 4], ["hanashi", 5, 2], ["sakubun", 10, 1]]],
      math: [50, [["mkomon", 24, 6], ["shiki", 10, 3], ["kakuritsu", 11, 3], ["kansu", 19, 6], ["heimen", 18, 4], ["shiki", 18, 6]]],
      eigo: [50, [["listen", 27, 9], ["taiwa", 24, 6], ["chobun", 27, 7], ["gojun", 8, 2], ["eisaku", 14, 2]]],
      rika: [50, [["rkomon", 16, 8], ["seibutsu", 21, 7], ["kagaku", 21, 7], ["chigaku", 21, 7], ["butsuri", 21, 7]]],
      shakai: [50, [["rekishi", 34, 12], ["chiri", 33, 12], ["komin", 33, 12]]],
    },
  },
  {
    slug: "aichi", pref: "愛知県", total: 22, mark: true, source: "愛知県教育委員会「令和8年度入学者選抜方法の基本方針及び基本事項」（各22点。国語・数学・社会・理科45分、英語は聞き取り約10分と筆記40分）", kosei: "official", koseiNote: R8,
    note: "本番はマークシート式です。このページでも、えらぶ問題と数で答える問題だけを出します。",
    subjects: {
      kokugo: [45, [["setsumei", 8, 6], ["kanji", 3, 3], ["bungaku", 7, 5], ["koten", 4, 4]]],
      math: [45, [["mkomon", 10, 10], ["kansu", 4, 3], ["kakuritsu", 3, 2], ["zukei", 5, 5]]],
      eigo: [50, [["listen", 5, 5], ["goi", 6, 5], ["chobun", 5, 5], ["taiwa", 6, 5]]],
      rika: [45, [["rkomon", 2, 2], ["seibutsu", 4, 4], ["kagaku", 5, 4], ["butsuri", 5, 4], ["chigaku", 4, 4], ["rsogo", 2, 2]]],
      shakai: [45, [["kodai", 3, 3], ["rekishi", 4, 4], ["nihon", 3, 3], ["sekai", 5, 4], ["keizai", 4, 4], ["komin", 3, 3]]],
    },
  },
  {
    slug: "mie", pref: "三重県", total: 50, source: "三重県教育委員会の令和9年度後期選抜の要項（各教科45分・50点が標準）", kosei: "official", koseiNote: `${R8}${KYU}`,
    note: "このページは後期選抜の型です。前期選抜は、学校によって検査の内容がちがいます。",
    subjects: {
      kokugo: [45, [["kanji", 8, 8], ["bungaku", 12, 5], ["setsumei", 12, 5], ["koten", 10, 5], ["hanashi", 2, 2], ["sakubun", 6, 1]]],
      math: [45, [["mkomon", 20, 11], ["tokei", 4, 4], ["kakuritsu", 4, 2], ["shiki", 4, 3], ["kansu", 7, 4], ["kukan", 4, 2], ["heimen", 7, 3]]],
      eigo: [45, [["listen", 18, 11], ["taiwa", 8, 4], ["eisaku", 12, 2], ["chobun", 12, 6]]],
      rika: [45, [["chigaku", 4, 3], ["butsuri", 4, 3], ["seibutsu", 5, 5], ["kagaku", 4, 4], ["chigaku", 8, 6], ["seibutsu", 8, 7], ["kagaku", 8, 7], ["butsuri", 9, 8]]],
      shakai: [45, [["sekai", 9, 8], ["nihon", 9, 7], ["kodai", 9, 6], ["kindai", 9, 6], ["komin", 14, 10]]],
    },
  },
  {
    slug: "shiga", pref: "滋賀県", total: 100, source: "滋賀県教育委員会の令和9年度入学者選抜の要項（各教科50分・100点が標準）", kosei: "official", koseiNote: `${R8}${KYU}`,
    subjects: {
      kokugo: [50, [["setsumei", 31, 5], ["setsumei", 22, 4], ["sakubun", 16, 1], ["chishiki", 24, 12], ["koten", 7, 3]]],
      math: [50, [["mkomon", 36, 9], ["heimen", 23, 4], ["kansu", 20, 4], ["kukan", 21, 4]]],
      eigo: [50, [["listen", 33, 9], ["taiwa", 27, 6], ["chobun", 30, 7], ["eisaku", 10, 1]]],
      rika: [50, [["kagaku", 25, 5], ["chigaku", 25, 5], ["seibutsu", 25, 6], ["butsuri", 25, 5]]],
      shakai: [50, [["chiri", 31, 8], ["rekishi", 39, 11], ["komin", 30, 8]]],
    },
  },
  {
    slug: "osaka", pref: "大阪府", total: 90, source: "大阪府教育委員会の一般入学者選抜の資料（各90点。国語・数学50分、英語は筆答40分とリスニング15分、理科・社会40分）", kosei: "official", koseiNote: `${R8}国語・数学・英語は B 問題（標準的問題）の形です。`,
    note: "国語・数学・英語は A・B・C の3種類があり、どれを使うかは高校によってちがいます。このページは B 問題の型です。",
    subjects: {
      kokugo: [50, [["setsumei", 17, 4], ["koten", 20, 5], ["kanji", 14, 9], ["setsumei", 21, 5], ["sakubun", 18, 1]]],
      math: [50, [["keisan", 15, 5], ["mkomon", 29, 8], ["ichiji", 16, 5], ["zukei", 30, 6]]],
      eigo: [55, [["listen", 22, 8], ["taiwa", 29, 6], ["chobun", 29, 7], ["eisaku", 10, 2]]],
      rika: [40, [["seibutsu", 22, 8], ["butsuri", 23, 9], ["kagaku", 22, 8], ["chigaku", 23, 9]]],
      shakai: [40, [["chiri", 23, 10], ["komin", 22, 10], ["rekishi", 22, 10], ["ssogo", 23, 10]]],
    },
  },
  {
    slug: "nara", pref: "奈良県", total: 50, source: "奈良県教育委員会の令和9年度入学者選抜の要項（各教科50分・50点）", kosei: "official", koseiNote: `${R8}${KYU}`,
    subjects: {
      kokugo: [50, [["setsumei", 18, 7], ["setsumei", 14, 6], ["koten", 6, 3], ["hanashi", 4, 2], ["kanji", 2, 2], ["sakubun", 6, 1]]],
      math: [50, [["mkomon", 19, 11], ["zukei", 10, 6], ["kansu", 10, 4], ["heimen", 11, 4]]],
      eigo: [50, [["listen", 13, 7], ["taiwa", 9, 4], ["chobun", 18, 7], ["eisaku", 10, 2]]],
      rika: [50, [["rsogo", 5, 3], ["chigaku", 12, 6], ["butsuri", 4, 2], ["kagaku", 10, 7], ["seibutsu", 10, 7], ["butsuri", 9, 5]]],
      shakai: [50, [["kodai", 8, 5], ["kindai", 8, 5], ["sekai", 14, 8], ["ssogo", 6, 4], ["komin", 14, 8]]],
    },
  },
  {
    slug: "wakayama", pref: "和歌山県", total: 100, source: "和歌山県教育委員会の令和9年度入学者選抜の要項（各50分）と、令和8年度の採点表（各100点）", kosei: "official", koseiNote: `${R8}`,
    subjects: {
      kokugo: [50, [["chishiki", 31, 12], ["setsumei", 27, 6], ["bungaku", 27, 5], ["sakubun", 15, 1]]],
      math: [50, [["mkomon", 36, 10], ["msogo", 29, 7], ["kansu", 14, 3], ["heimen", 21, 4]]],
      eigo: [50, [["listen", 25, 10], ["taiwa", 39, 7], ["eisaku", 10, 1], ["chobun", 26, 7]]],
      rika: [50, [["rkomon", 20, 8], ["seibutsu", 20, 8], ["chigaku", 20, 7], ["kagaku", 20, 8], ["butsuri", 20, 7]]],
      shakai: [50, [["sekai", 19, 7], ["nihon", 14, 5], ["kodai", 22, 9], ["kindai", 12, 5], ["seiji", 16, 6], ["kokusai", 17, 6]]],
    },
  },
  {
    slug: "okayama", pref: "岡山県", total: 70, source: "岡山県教育委員会の令和9年度一般入学者選抜の要項（各教科45分・70点）", kosei: "official", koseiNote: `${R8}${KYU}`,
    subjects: {
      kokugo: [45, [["bungaku", 22, 7], ["koten", 14, 6], ["setsumei", 21, 7], ["hanashi", 5, 2], ["sakubun", 8, 1]]],
      math: [45, [["mkomon", 23, 11], ["tokei", 10, 4], ["kansu", 11, 6], ["kukan", 13, 4], ["shiki", 13, 5]]],
      eigo: [45, [["listen", 20, 9], ["taiwa", 27, 7], ["eisaku", 6, 1], ["chobun", 17, 7]]],
      rika: [45, [["rkomon", 16, 8], ["butsuri", 13, 7], ["kagaku", 13, 6], ["chigaku", 14, 7], ["seibutsu", 14, 7]]],
      shakai: [45, [["kodai", 15, 7], ["sekai", 12, 6], ["nihon", 12, 5], ["kindai", 13, 6], ["komin", 18, 8]]],
    },
  },
  {
    slug: "hiroshima", pref: "広島県", total: 50, source: "広島県教育委員会の令和9年度一次選抜の要項（各教科50分・50点）", kosei: "official", koseiNote: R8,
    subjects: {
      kokugo: [50, [["chishiki", 8, 8], ["bungaku", 17, 6], ["setsumei", 15, 4], ["koten", 10, 4]]],
      math: [50, [["mkomon", 16, 8], ["zukei", 6, 2], ["shiki", 7, 2], ["tokei", 7, 2], ["kansu", 9, 3], ["heimen", 5, 2]]],
      eigo: [50, [["listen", 13, 5], ["taiwa", 12, 5], ["chobun", 17, 7], ["eisaku", 8, 1]]],
      rika: [50, [["rkomon", 16, 8], ["seibutsu", 8, 4], ["chigaku", 9, 4], ["kagaku", 9, 4], ["butsuri", 8, 4]]],
      shakai: [50, [["chiri", 12, 6], ["rekishi", 13, 7], ["komin", 12, 7], ["ssogo", 13, 6]]],
    },
  },
  {
    slug: "kagoshima", pref: "鹿児島県", total: 90, source: "鹿児島県教育委員会の令和9年度入学者選抜実施要綱（各教科50分・90点）", kosei: "official", koseiNote: `${R8}${KYU}`,
    subjects: {
      kokugo: [50, [["kanji", 14, 7], ["setsumei", 26, 6], ["koten", 13, 4], ["bungaku", 21, 5], ["hanashi", 7, 3], ["sakubun", 9, 1]]],
      math: [50, [["mkomon", 27, 9], ["msogo", 18, 5], ["tokei", 15, 5], ["kansu", 15, 5], ["kukan", 15, 5]]],
      eigo: [50, [["listen", 24, 8], ["goi", 16, 8], ["eisaku", 12, 1], ["taiwa", 17, 6], ["chobun", 21, 5]]],
      rika: [50, [["rkomon", 18, 8], ["chigaku", 18, 8], ["kagaku", 18, 8], ["seibutsu", 18, 8], ["butsuri", 18, 7]]],
      shakai: [50, [["chiri", 31, 12], ["rekishi", 31, 12], ["komin", 28, 11]]],
    },
  },
];
