import type { KyotoEn } from "./types";

// 龍安寺の英語版。日本語のページ（spots/ryoanji.ts）の訳。新しい事実は足していない。
// 名前の表記は、出典の奈良文化財研究所 日本庭園辞典（Garden at Ryōanji Abbot's Quarters）による。

export const RYOANJI_EN: KyotoEn = {
  name: "Ryōanji",
  tagline:
    "A Zen temple known for the garden of its abbot’s quarters, where 15 stones are set on white sand. It is the classic example of karesansui, a dry garden that shows a landscape with only stones and sand.",
  data: [
    [
      "Beginning",
      "In 1450 Hosokawa Katsumoto took over a villa of the Tokudaiji family and made it a Zen temple (its founding priest was Giten)",
    ],
    ["School", "Myōshinji school of Rinzai Zen"],
    [
      "Rock garden",
      "The garden south of the abbot’s quarters. A karesansui of 15 stones in five groups on white sand. About 250 square metres",
    ],
    [
      "Cultural property",
      "The abbot’s quarters garden is a Historic Site and a Special Place of Scenic Beauty",
    ],
    [
      "World Heritage",
      "Historic Monuments of Ancient Kyoto (inscribed December 1994)",
    ],
    ["Location", "Ukyō Ward, Kyoto"],
  ],
  imageAlt:
    "A rock garden with several stones ringed by moss on white sand. An earthen wall and autumn leaves behind",
  tour: [
    {
      alt: "A tiled-roof gate at the end of a stone-paved approach, with a stone pillar carved with the temple’s name",
      caption: "The gate on the approach",
    },
    {
      alt: "A large pond with hills behind it. Cherry trees are in bloom on the bank",
      caption: "Kyōyōchi pond",
    },
    {
      alt: "The rock garden seen from the end of the veranda. Trees are visible beyond the earthen wall",
      caption: "The rock garden (from an angle)",
    },
    {
      alt: "The rock garden with autumn-coloured trees behind it",
      caption: "The rock garden in autumn",
    },
  ],
  points: [
    {
      title: "15 stones, five groups",
      body: "The garden south of the abbot’s quarters is a flat garden of about 250 square metres, enclosed on three sides by an earthen wall. White sand is spread over it and 15 stones are set in five groups: a karesansui. It is also called the “Garden of the Tiger Cubs Crossing.”",
      imageAlt:
        "A garden of white sand enclosed by an earthen wall, with stones ringed by moss set in several groups",
      imageCaption: "The rock garden south of the abbot’s quarters",
    },
    {
      title: "When was it made?",
      body: "The garden is said to have been made in 1499, but there is also a view that it took its present form at the beginning of the Edo period. That its date is uncertain is itself a feature of this garden.",
    },
    {
      title: "The fence and camellia of the east garden",
      body: "In the garden east of the abbot’s quarters there is a fence known as “Ryōanji-gaki,” and a wabisuke camellia that Toyotomi Hideyoshi is said to have praised. There is more to see than the rock garden.",
    },
  ],
  stories: [
    {
      title: "From villa to Zen temple",
      body: "In 1450 Hosokawa Katsumoto took over a villa of the Tokudaiji family, invited the priest Giten as founding priest, and made it a Zen temple. It belongs to the Myōshinji school of Rinzai Zen.",
    },
    {
      title: "The tiger cubs crossing",
      body: "According to the Kyoto City Tourism Association, this garden is also called the “Garden of the Tiger Cubs Crossing.” With the name as a hint, think about what the arrangement of the stones looks like.",
    },
    {
      title: "A small garden among the World Heritage sites",
      body: "In December 1994 it became a World Heritage site as one of the “Historic Monuments of Ancient Kyoto.” The rock garden is about 250 square metres, by no means a large garden.",
    },
  ],
  values: [
    "Became a Zen temple in 1450",
    "The abbot’s quarters garden is a Historic Site and a Special Place of Scenic Beauty",
    "A temple founded by Hosokawa Katsumoto",
    "A karesansui that shows a landscape with only stones and sand",
    "Introduced as the classic karesansui garden",
  ],
  quiz: [
    {
      q: "How many stones are there in the rock garden? Try counting from different seats.",
      a: "15",
      why: "They are set in five groups.",
    },
    {
      q: "What do you call a garden like this, which shows a landscape with stones and sand and no water?",
      a: "Karesansui",
      why: "A question of the garden lens: what is it made of?",
    },
    {
      q: "What is this garden’s other name?",
      a: "The Garden of the Tiger Cubs Crossing",
      why: "A name given in the Kyoto City Tourism Association’s introduction.",
    },
  ],
};
