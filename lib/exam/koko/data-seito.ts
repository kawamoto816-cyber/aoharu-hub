import type { KokoPref } from "./types";

// 過去問チャレンジはまだないが、令和8年度の配点を、教育委員会の正答表・正答率の表で確かめた9道県 (2026-12-30 に開いて読んだ)。
// 分野は正答の中身から読み取ったので、文章の種類や理科の分野の並びには読み取りの目安がまざる (koseiNote に書く)。

const SEITO = "大問の数と配点は、教育委員会が公開している令和8年度の正答表をもとにしました。分野の一部は、正答から読み取った目安です。";

export const KOKO_SEITO: KokoPref[] = [
  {
    slug: "hokkaido", pref: "北海道", total: 100, source: "北海道教育委員会の令和9年度の一般要項（各教科の解答時間50分・100点）", kosei: "official",
    koseiNote: "大問の数・配点・分野は、北海道教育委員会の令和8年度「入学者選抜状況報告書」の、設問ごとの配点の表をもとにしました。国語の文章の種類は目安です。",
    subjects: {
      kokugo: [50, [["kanji", 14, 6], ["koten", 14, 4], ["bungaku", 36, 7], ["hanashi", 16, 3], ["sakubun", 20, 1]]],
      math: [50, [["mkomon", 34, 8], ["shiki", 16, 3], ["kansu", 16, 4], ["zukei", 16, 3], ["msogo", 18, 3]]],
      eigo: [50, [["listen", 35, 11], ["goi", 16, 6], ["taiwa", 20, 6], ["chobun", 17, 6], ["eisaku", 12, 2]]],
      rika: [50, [["rkomon", 28, 11], ["butsuri", 18, 5], ["seibutsu", 18, 5], ["chigaku", 18, 5], ["kagaku", 18, 5]]],
      shakai: [50, [["skomon", 34, 11], ["rekishi", 22, 6], ["chiri", 22, 6], ["komin", 22, 6]]],
    },
  },
  {
    slug: "miyagi", pref: "宮城県", total: 100, source: "宮城県教育委員会の令和9年度の要項の時間割（国語・数学・社会・理科は50分。英語も50分としています）と、令和8年度の正答表（各100点）", kosei: "official", koseiNote: SEITO,
    subjects: {
      kokugo: [50, [["kanji", 16, 8], ["hanashi", 14, 6], ["bungaku", 20, 6], ["setsumei", 20, 5], ["koten", 10, 4], ["sakubun", 20, 1]]],
      math: [50, [["keisan", 26, 8], ["mkomon", 32, 8], ["ichiji", 21, 5], ["heimen", 21, 4]]],
      eigo: [50, [["listen", 25, 8], ["goi", 14, 5], ["chobun", 24, 7], ["taiwa", 29, 6], ["eisaku", 8, 1]]],
      rika: [50, [["rkomon", 36, 11], ["butsuri", 16, 5], ["chigaku", 16, 5], ["seibutsu", 16, 5], ["kagaku", 16, 5]]],
      shakai: [50, [["ssogo", 15, 5], ["sekai", 17, 5], ["rekishi", 17, 5], ["seiji", 17, 5], ["nihon", 17, 5], ["keizai", 17, 5]]],
    },
  },
  {
    slug: "fukushima", pref: "福島県", total: 50, source: "福島県教育委員会の令和9年度の要綱（各教科50分・50点）", kosei: "official", koseiNote: SEITO,
    subjects: {
      kokugo: [50, [["kanji", 9, 9], ["bungaku", 4, 4], ["koten", 5, 4], ["bungaku", 13, 6], ["setsumei", 13, 6], ["sakubun", 6, 1]]],
      math: [50, [["keisan", 10, 5], ["mkomon", 10, 5], ["msogo", 8, 4], ["shiki", 5, 2], ["heimen", 5, 2], ["kansu", 6, 3], ["kukan", 6, 3]]],
      eigo: [50, [["listen", 12, 11], ["goi", 7, 5], ["eisaku", 5, 1], ["taiwa", 12, 6], ["chobun", 14, 7]]],
      rika: [50, [["seibutsu", 6, 5], ["seibutsu", 6, 5], ["chigaku", 7, 6], ["chigaku", 6, 5], ["kagaku", 6, 5], ["kagaku", 6, 4], ["butsuri", 6, 5], ["butsuri", 7, 5]]],
      shakai: [50, [["sekai", 9, 8], ["nihon", 8, 7], ["kodai", 9, 7], ["kindai", 8, 7], ["keizai", 8, 6], ["seiji", 8, 7]]],
    },
  },
  {
    slug: "ibaraki", pref: "茨城県", total: 100, source: "茨城県教育委員会の令和9年度の要項（各教科50分・100点。英語は聞き取りをふくむ）", kosei: "official", koseiNote: SEITO,
    subjects: {
      kokugo: [50, [["chishiki", 23, 11], ["bungaku", 26, 7], ["setsumei", 26, 7], ["koten", 25, 7]]],
      math: [50, [["keisan", 20, 5], ["shiki", 20, 4], ["kansu", 15, 3], ["heimen", 15, 3], ["data", 15, 3], ["kukan", 15, 3]]],
      eigo: [50, [["listen", 30, 9], ["goi", 12, 6], ["taiwa", 21, 6], ["chobun", 25, 7], ["gojun", 12, 3]]],
      rika: [50, [["rkomon", 24, 8], ["butsuri", 12, 4], ["rsogo", 16, 4], ["kagaku", 16, 4], ["seibutsu", 16, 4], ["chigaku", 16, 4]]],
      shakai: [50, [["chiri", 30, 8], ["rekishi", 30, 8], ["komin", 20, 6], ["ssogo", 20, 6]]],
    },
  },
  {
    slug: "chiba", pref: "千葉県", total: 100, source: "千葉県教育委員会の令和9年度の要項（国語・数学・理科・社会50分、英語60分、各100点）", kosei: "official", koseiNote: SEITO,
    note: "一部の学校では、学校設定検査として「思考力を問う問題」などを行います。このページは学力検査の型です。",
    subjects: {
      kokugo: [50, [["hanashi", 6, 3], ["kanji", 16, 8], ["setsumei", 24, 7], ["bungaku", 22, 7], ["koten", 20, 7], ["sakubun", 12, 1]]],
      math: [50, [["mkomon", 51, 12], ["kansu", 15, 3], ["heimen", 16, 3], ["msogo", 18, 5]]],
      eigo: [60, [["listen", 31, 9], ["gojun", 9, 3], ["eisaku", 12, 1], ["chobun", 20, 6], ["chobun", 16, 4], ["taiwa", 12, 4]]],
      rika: [50, [["rkomon", 12, 4], ["chigaku", 10, 4], ["seibutsu", 10, 4], ["butsuri", 10, 4], ["seibutsu", 12, 4], ["kagaku", 12, 4], ["kagaku", 10, 4], ["chigaku", 12, 4], ["butsuri", 12, 4]]],
      shakai: [50, [["ssogo", 12, 4], ["kodai", 16, 5], ["kindai", 16, 5], ["sekai", 15, 5], ["nihon", 16, 5], ["komin", 6, 2], ["keizai", 9, 3], ["seiji", 10, 3]]],
    },
  },
  {
    slug: "niigata", pref: "新潟県", total: 100, source: "新潟県教育委員会の令和9年度の要項（各教科100点）。検査時間は各50分としています（公式の資料では確かめていません）", kosei: "official",
    koseiNote: "大問の数と配点は、新潟県教育委員会の令和8年度「教科別正答率」の表をもとにしました。理科と社会の分野の並びは目安です。",
    subjects: {
      kokugo: [50, [["kanji", 20, 10], ["chishiki", 15, 5], ["koten", 30, 6], ["setsumei", 35, 6]]],
      math: [50, [["mkomon", 36, 9], ["mkomon", 15, 3], ["heimen", 14, 3], ["msogo", 17, 5], ["kukan", 18, 4]]],
      eigo: [50, [["listen", 30, 10], ["taiwa", 38, 7], ["chobun", 24, 7], ["eisaku", 8, 1]]],
      rika: [50, [["seibutsu", 14, 5], ["chigaku", 14, 6], ["kagaku", 13, 5], ["butsuri", 13, 5], ["seibutsu", 11, 5], ["kagaku", 11, 4], ["chigaku", 12, 4], ["butsuri", 12, 4]]],
      shakai: [50, [["sekai", 14, 5], ["nihon", 18, 6], ["kodai", 15, 5], ["kindai", 18, 7], ["komin", 25, 10], ["ssogo", 10, 2]]],
    },
  },
  {
    slug: "nagano", pref: "長野県", total: 100, source: "長野県教育委員会の令和9年度の要綱（後期選抜・各教科50分）と、令和8年度の正答の配点（合計100点）", kosei: "official", koseiNote: SEITO,
    note: "このページは後期選抜の型です。前期選抜の学力検査は、教科の組み合わせと時間がちがいます。",
    subjects: {
      kokugo: [50, [["setsumei", 31, 6], ["hanashi", 18, 4], ["kanji", 9, 6], ["koten", 18, 5], ["bungaku", 24, 6]]],
      math: [50, [["mkomon", 36, 11], ["msogo", 23, 7], ["kansu", 23, 5], ["heimen", 18, 5]]],
      eigo: [50, [["listen", 20, 8], ["taiwa", 52, 7], ["chobun", 28, 7]]],
      rika: [50, [["seibutsu", 25, 7], ["kagaku", 25, 8], ["chigaku", 25, 8], ["butsuri", 25, 7]]],
      shakai: [50, [["chiri", 34, 10], ["rekishi", 32, 10], ["komin", 34, 10]]],
    },
  },
  {
    slug: "fukuoka", pref: "福岡県", total: 60, source: "福岡県教育委員会の令和9年度の要項（各60点。国語・数学・社会・理科50分、英語55分）", kosei: "official", koseiNote: SEITO,
    subjects: {
      kokugo: [50, [["setsumei", 12, 6], ["kanji", 9, 6], ["bungaku", 12, 6], ["koten", 12, 7], ["sakubun", 15, 1]]],
      math: [50, [["mkomon", 18, 9], ["kakuritsu", 6, 2], ["shiki", 7, 3], ["ichiji", 7, 3], ["heimen", 13, 5], ["kukan", 9, 3]]],
      eigo: [55, [["listen", 20, 11], ["taiwa", 8, 4], ["taiwa", 10, 5], ["chobun", 14, 6], ["eisaku", 8, 1]]],
      rika: [50, [["seibutsu", 8, 5], ["seibutsu", 7, 3], ["kagaku", 8, 4], ["kagaku", 7, 4], ["chigaku", 8, 4], ["chigaku", 7, 5], ["butsuri", 8, 4], ["butsuri", 7, 5]]],
      shakai: [50, [["kodai", 12, 6], ["kindai", 8, 5], ["sekai", 10, 6], ["nihon", 10, 6], ["komin", 14, 8], ["kokusai", 6, 3]]],
    },
  },
  {
    slug: "kochi", pref: "高知県", total: 50, source: "高知県教育委員会の令和8年度入学者選抜の手引（A日程・各教科50分・50点）", kosei: "official", koseiNote: SEITO,
    note: "このページは A 日程の型です。",
    subjects: {
      kokugo: [50, [["chishiki", 22, 11], ["setsumei", 12, 4], ["sakubun", 8, 1], ["koten", 8, 4]]],
      math: [50, [["mkomon", 22, 11], ["tokei", 6, 3], ["shiki", 5, 2], ["kukan", 6, 3], ["kansu", 6, 3], ["heimen", 5, 2]]],
      eigo: [50, [["listen", 10, 8], ["goi", 14, 7], ["chobun", 14, 7], ["eisaku", 12, 2]]],
      rika: [50, [["rkomon", 16, 9], ["chigaku", 8, 4], ["kagaku", 9, 5], ["seibutsu", 9, 5], ["butsuri", 8, 4]]],
      shakai: [50, [["nihon", 9, 5], ["kodai", 8, 5], ["seiji", 9, 5], ["sekai", 8, 4], ["kindai", 9, 5], ["keizai", 7, 4]]],
    },
  },
];
