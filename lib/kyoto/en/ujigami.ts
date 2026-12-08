import type { KyotoEn } from "./types";

// 宇治上神社の英語版。日本語のページ（spots/ujigami.ts）の訳。新しい事実は足していない。
// 名前の表記は、ユネスコ世界遺産センターの構成資産の一覧（Ujigami-jinja）による。

export const UJIGAMI_EN: KyotoEn = {
  name: "Ujigami-jinja",
  tagline:
    "A shrine standing across the Uji River from Byodoin Temple. Its main sanctuary is regarded as the oldest shrine building that survives today.",
  data: [
    [
      "Beginning",
      "Unknown (according to the Agency for Cultural Affairs database)",
    ],
    [
      "Enshrined deities",
      "Said to be Emperor Ōjin, Uji no Wakiiratsuko and Emperor Nintoku",
    ],
    ["Main sanctuary", "Late Heian period. National Treasure (1952)"],
    ["Worship hall", "Early Kamakura period. National Treasure (1952)"],
    ["World Heritage", "Historic Monuments of Ancient Kyoto (inscribed 1994)"],
    [
      "Location",
      "Uji, Kyoto Prefecture (east bank of the Uji River, opposite Byodoin Temple)",
    ],
  ],
  imageAlt:
    "The worship hall, long from side to side, with two cone-shaped mounds of sand heaped in front of it. Lanterns on both sides",
  tour: [
    {
      alt: "A vermilion torii and a stone pillar carved with the shrine’s name",
      caption: "The torii",
    },
    {
      alt: "The front of the main sanctuary, lined with lattice doors",
      caption: "The outer building of the main sanctuary",
    },
    {
      alt: "The roof of the main sanctuary seen between trees",
      caption: "The main sanctuary from an angle",
    },
  ],
  points: [
    {
      title: "Three shrines inside one building",
      body: "The main sanctuary has three small shrines (inner sanctuaries) standing in a row inside one large building (the outer building). The outer building and the inner sanctuaries share walls and roof, and are thought to have been made as one from the beginning. The middle shrine is made smaller than those on the left and right.",
      imageAlt:
        "The main sanctuary, with a roof long from side to side, standing at the top of stone steps",
      imageCaption: "The main sanctuary",
    },
    {
      title: "The oldest nagare-zukuri",
      body: "The main sanctuary dates from around the end of the 11th century to the beginning of the 12th, and the Agency for Cultural Affairs explains that it is the oldest surviving example both of the nagare-zukuri style and of a shrine building.",
    },
    {
      title: "A worship hall like a residence",
      body: "The worship hall, standing one level below the main sanctuary, is a building of the early Kamakura period, long from side to side and shaped like a residence. There is also a tradition that a building of the Uji detached palace was moved here, but the Agency for Cultural Affairs treats this as a comparatively recent theory.",
      imageAlt:
        "The worship hall, with a roof long from side to side, and the mounds of sand in front of it",
      imageCaption: "The worship hall",
    },
  ],
  stories: [
    {
      title: "Opposite Byodoin",
      body: "The shrine stands across the Uji River from Byodoin Temple. The Agency for Cultural Affairs explains that the shrine was probably put in order around the time when the Phoenix Hall of Byodoin was completed in 1053 and many nobles came to visit Uji.",
    },
    {
      title: "Which of the three shrines is oldest?",
      body: "Of the three inner sanctuaries, the kaerumata (a decorative member under the roof) of the left shrine is regarded as the oldest. Even within the same building there are parts of slightly different dates.",
    },
    {
      title: "A clue inside the worship hall",
      body: "The kaerumata inside the worship hall are thought to date from around the beginning of the 14th century, and it is thought that there was a rebuilding or a major repair around that time. The history of a building can be read from a single member.",
    },
  ],
  values: [
    "Regarded as the oldest shrine architecture that survives today",
    "Two buildings, the main sanctuary and the worship hall, are National Treasures",
    "A shrine of Uji that flourished together with Byodoin",
    "A structure that holds three inner sanctuaries inside an outer building",
    "The oldest example of nagare-zukuri",
  ],
  quiz: [
    {
      q: "How many small shrines stand in a row inside the main sanctuary?",
      a: "Three",
      why: "Three inner sanctuaries stand in a row inside one outer building.",
    },
    {
      q: "Which of the three shrines is a different size?",
      a: "The middle one (smaller than those on the left and right)",
      why: "According to the Agency for Cultural Affairs’ explanation.",
    },
    {
      q: "What famous temple stands on the opposite bank of the Uji River?",
      a: "Byodoin Temple",
      why: "The shrine is on the bank opposite Byodoin.",
    },
  ],
};
