import type { KyotoEn } from "./types";

// 高山寺の英語版。日本語のページ（spots/kozanji.ts）の訳。新しい事実は足していない。
// 名前の表記は、ユネスコ世界遺産センターの構成資産の一覧（Kozan-ji）による。寺の公式サイトには英語の文がなかった。

export const KOZANJI_EN: KyotoEn = {
  name: "Kozan-ji",
  tagline:
    "A mountain temple founded by the Kamakura-period monk Myōe. Treasures born around Myōe, such as the Chōjū-jinbutsu-giga (Scrolls of Frolicking Animals and Humans), have been handed down here.",
  data: [
    [
      "Beginning",
      "In 1206, by order of the emperor, Myōe (1173–1232) founded the temple and revived Buddhism here in earnest",
    ],
    [
      "Before that",
      "There was a temple on this site in the 8th century; by the 12th century it had fallen into decline",
    ],
    [
      "Name",
      "Taken from a passage in the Kegon Sutra. The formal reading is “Kōsan-ji”",
    ],
    ["World Heritage", "Historic Monuments of Ancient Kyoto (inscribed 1994)"],
    ["Location", "Ukyō Ward, Kyoto (Toganoo)"],
  ],
  imageAlt:
    "A gate beside a moss-covered stone wall and a path of white gravel, surrounded by green trees",
  points: [
    {
      title: "The only building that remains from Myōe’s day",
      body: "The Sekisui-in is the only building that remains at the temple from Myōe’s time. It was originally a building for storing sutras, but that was lost in a flood in 1228, and it was rebuilt by moving here a residential building that had stood at the imperial court. It was moved to its present place in 1889.",
      imageAlt: "A low-roofed building surrounded by trees",
      imageCaption: "Sekisui-in",
    },
    {
      title: "Treasures that outlived the fires of war",
      body: "Even through the fires of the 16th century, many paintings, Buddhist statues and documents were protected and handed down. There are National Treasures born around Myōe, such as the Chōjū-jinbutsu-giga (four scrolls), the Illustrated Biographies of the Kegon Patriarchs, and the portrait of Myōe meditating in a tree.",
    },
    {
      title: "A tea field in the mountains",
      body: "It is said that Eisai gave Myōe tea seeds he had brought back from China, and that Myōe grew them near the temple. There is still a small tea field, and a little is picked in May.",
      imageAlt: "A small fenced tea field on a mountain slope",
      imageCaption: "The tea garden",
    },
  ],
  stories: [
    {
      title: "Tea to keep off sleep",
      body: "Tea is said to have been drunk so that monks would not fall asleep during long sessions of seated meditation. Every year on 8 November, tea producers from Uji visit the temple with that year’s new tea.",
    },
    {
      title: "Myōe meditating in a tree",
      body: "The portrait of Myōe meditating in a tree is a hanging scroll showing Myōe in seated meditation up in a pine tree in the mountains, and is a National Treasure. It conveys the figure of Myōe, who practised amid nature.",
    },
    {
      title: "The scrolls of rabbits and frogs",
      body: "The Chōjū-jinbutsu-giga is a set of four picture scrolls showing rabbits and frogs playing like human beings, drawn with ink lines alone. Who drew them is not clear.",
    },
  ],
  values: [
    "Founded by Myōe in 1206 (there was a temple here before that)",
    "National Treasure paintings such as the Chōjū-jinbutsu-giga",
    "The place where Myōe practised",
    "Picture scrolls drawn with ink lines alone",
    "The scrolls showing rabbits and frogs like people are still widely known today",
  ],
  quiz: [
    {
      q: "What is the only building that remains at the temple from Myōe’s time?",
      a: "The Sekisui-in",
      why: "After the flood of 1228, it was rebuilt by moving a residential building from the imperial court.",
    },
    {
      q: "Who gave Myōe the tea seeds?",
      a: "Eisai",
      why: "He is said to have given Myōe seeds he had brought back from China.",
    },
    {
      q: "From a passage in which sutra was the temple’s name taken?",
      a: "The Kegon Sutra",
      why: "The reading is “Kōsan-ji.”",
    },
  ],
};
