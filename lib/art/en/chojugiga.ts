import type { ArtEn } from "./types";

// 鳥獣人物戯画の英語版。日本語のページ（works/chojugiga.ts）の訳。新しい事実は足していない。
// 題・巻の名前・鳥羽僧正の表記は、観光庁の多言語解説文データベースの英語ページ（Choju jinbutsu giga (Scrolls of Frolicking Animals)、Scroll One, Ko …、Toba Sojo、Kosanji Temple）による。

export const CHOJUGIGA_EN: ArtEn = {
  title: "Choju jinbutsu giga (Scrolls of Frolicking Animals)",
  artist:
    "Artist unknown (some attribute it to Toba Sojo, but there is no firm evidence)",
  tagline:
    "Rabbits and frogs at play. Picture scrolls whose movement and laughter still come across, with lines alone.",
  data: [
    ["Period", "Late Heian to Kamakura period (12th–13th century)"],
    [
      "Format",
      "Four picture scrolls (Scroll One, Ko; Scroll Two, Otsu; Scroll Three, Hei; Scroll Four, Tei)",
    ],
    ["Materials", "Ink on paper"],
    ["Collection", "Kosanji Temple (Kyoto)"],
  ],
  imageAlt:
    "A scene from a long horizontal picture scroll. Rabbits and frogs playing like human beings are drawn in ink lines",
  imageNote:
    "Part of Scroll One, Ko (scanned from a photographic reproduction)",
  points: [
    {
      title: "Time flows from right to left",
      body: "A picture scroll is viewed by rolling it up with the right hand and unrolling it with the left. The scenes continue from right to left, and a flow of time is created.",
    },
    {
      title: "Movement drawn with lines alone",
      body: "No colour is added; there are only ink lines. The movements of running, tumbling and laughing come across through the speed and direction of the lines.",
    },
    {
      title: "Animals behave like people",
      body: "In Scroll One, rabbits, frogs, monkeys and others bathe, wrestle sumo and hold Buddhist services like human beings. It is a way of depicting the human world by replacing people with animals.",
    },
  ],
  stories: [
    {
      title: "The four scrolls were made at different times",
      body: "Scrolls One and Two are thought to date from the Heian period, and Scrolls Three and Four from the Kamakura period. What is drawn also differs from scroll to scroll: Scroll One has animals at play, Scroll Two has pictures like an illustrated guide to animals such as oxen, chickens and dragons, and Scroll Four has human contests.",
    },
    {
      title: "The most famous scene",
      body: "The sumo match between a rabbit and a frog in Scroll One is one of the best-known scenes. The force of the rabbit that has been thrown and of the frog breathing out from its mouth comes across with lines alone.",
    },
    {
      title: "Fragments of lost scenes",
      body: "Scroll One is thought to have originally been two scrolls’ worth that was put together into one. Some fragments of scenes that dropped out have been handed down outside the temple.",
    },
    {
      title: "A four-year repair",
      body: "Over four years from 2009, all four scrolls were taken apart and repaired. After the repair, exhibitions bringing all four scrolls together were held in Kyoto (2014) and Tokyo (2015).",
    },
  ],
  values: [
    "A new form of narrative picture, with animals acting out the human world",
    "Speed, weight and expression are all distinguished with ink lines alone",
    "A National Treasure: four picture scrolls of the Heian to Kamakura periods handed down together",
    "The mystery of the artist, the lost scenes, the repair",
    "Often introduced as “Japan’s oldest manga,” and still loved as characters today",
  ],
  quiz: [
    {
      q: "In which direction is a picture scroll unrolled as it is viewed?",
      a: "From right to left",
      why: "It is rolled with the right hand and unrolled with the left. The scenes also continue from right to left.",
    },
    {
      q: "How many scrolls does the Choju jinbutsu giga have in all?",
      a: "Four (Ko, Otsu, Hei, Tei)",
      why: "The period and content differ from scroll to scroll.",
    },
    {
      q: "Which is the correct statement about the artist of the Choju jinbutsu giga? “It is established as the work of Toba Sojo” or “Some attribute it to Toba Sojo, but there is no firm evidence”",
      a: "Some attribute it to Toba Sojo, but there is no firm evidence",
      why: "All the sources say there is no firm evidence.",
    },
  ],
};
