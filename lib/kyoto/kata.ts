import type { KyotoKata } from "./types";

// 型のページの中身。試作（2026-12-02）は「② 建物の型」だけ。例は、公式サイトで確かめた清水寺・下鴨神社の事実にかぎる。

export interface KataLesson {
  key: KyotoKata;
  lead: string;
  questions: { q: string; how: string; example: string; spot: string }[];
  practice: { q: string; a: string }[];
}

export const KATA_LESSONS: KataLesson[] = [
  {
    key: "tatemono",
    lead: "建物を見るときは、3つの問いを順番に立てます。「何が建っているか」「いつ建てられたか」「どう支えているか」。この3つで、はじめての寺社でも自分で読みとれます。",
    questions: [
      {
        q: "問い1　何が、いくつ建っているか",
        how: "まず、中心の建物をさがします。寺なら本堂、神社なら本殿です。数と並び方を見ると、何をまつる場所かがわかります。",
        example:
          "下鴨神社の本殿は、東と西に2棟。西に賀茂建角身命、東にその子の玉依媛命をまつるので、建物も2つあります。",
        spot: "shimogamo",
      },
      {
        q: "問い2　いつ建てられたか（建て直しか、修理か）",
        how: "古い寺社でも、いまの建物が創建のときのものとはかぎりません。案内板で「再建」「修理」の年をさがします。",
        example:
          "清水寺は778年の開創ですが、火事のたびに建て直され、いまの建物のほとんどは1633年の再建です。下鴨神社は21年ごとの式年遷宮で、修理をしながら社殿を伝えています。",
        spot: "kiyomizudera",
      },
      {
        q: "問い3　どう支えているか",
        how: "床の下、柱、木と木のつなぎ目を見ます。土地の形にあわせた工夫が見つかります。",
        example:
          "清水寺の舞台は、崖の上に張り出す「懸造り」。18本の柱と横木を、釘を使わずに組んで支えています。",
        spot: "kiyomizudera",
      },
    ],
    practice: [
      {
        q: "1036年に式年遷宮の制度が定まり、21年ごとに修理をつづけている神社があります。この神社の建物を見るとき、3つの問いのうち、どれがいちばん役に立ちますか。",
        a: "問い2（いつ建てられたか）。創建の古さと、いまの建物の年を分けて考える。",
      },
      {
        q: "山の斜面に建つ寺で、床の下に長い柱が何本も立っています。どの問いを使いますか。",
        a: "問い3（どう支えているか）。斜面という土地の形にあわせた建て方を見る。",
      },
    ],
  },
];

export function getKataLesson(key: string): KataLesson | undefined {
  return KATA_LESSONS.find((k) => k.key === key);
}
