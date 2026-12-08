import type { KyotoEn } from "./types";

// 銀閣寺の英語版。日本語のページ（spots/ginkakuji.ts）の訳。新しい事実は足していない。
// 名前の表記は、相国寺の公式サイトの英語ページ（Ginkaku-ji、Higashiyama Jisho-ji、Silver Pavilion）による。

export const GINKAKUJI_EN: KyotoEn = {
  name: "Ginkaku-ji",
  formal: "Higashiyama Jisho-ji",
  tagline:
    "The mountain villa that the shogun Ashikaga Yoshimasa built in Higashiyama, which became a Zen temple after his death. It was the stage of “Higashiyama culture,” the source of today’s Japanese-style room, including the shoin style and the tea ceremony.",
  data: [
    [
      "Formal name",
      "Higashiyama Jisho-ji (Shōkoku-ji school of Rinzai Zen; a sub-temple of Shōkoku-ji outside its precincts)",
    ],
    [
      "Beginning",
      "In Bunmei 14 (1482) Ashikaga Yoshimasa began building Higashiyama-dono",
    ],
    [
      "Became a temple",
      "After Yoshimasa died in 1490, by his will, it became a Zen temple",
    ],
    [
      "Cultural properties",
      "The Kannon hall (the Silver Pavilion) and the Tōgu-dō are National Treasures. The garden is a Special Place of Scenic Beauty",
    ],
    ["World Heritage", "Historic Monuments of Ancient Kyoto (inscribed 1994)"],
    ["Location", "Sakyō Ward, Kyoto"],
  ],
  imageAlt:
    "Beyond a garden with pine trees and a pond, the two-storey Kannon hall (the Silver Pavilion) is visible among the trees",
  tour: [
    {
      alt: "An approach lined on both sides by tall hedges",
      caption: "The hedges of the approach",
    },
    { alt: "A garden of white sand heaped in a terrace", caption: "Ginshadan" },
    {
      alt: "The roof of the Kannon hall seen beyond trees",
      caption: "The Kannon hall through the trees",
    },
    {
      alt: "The grounds seen from above: the Kannon hall and the roofs of buildings, with the city of Kyoto beyond",
      caption: "The grounds and the city seen from the lookout",
    },
  ],
  points: [
    {
      title: "Only two buildings remain",
      body: "Of the buildings of Yoshimasa’s Higashiyama-dono, only two remain today: the Kannon hall (the Silver Pavilion) and the Tōgu-dō. Both are National Treasures. The other buildings were lost in a fire in 1550.",
      imageAlt:
        "Low-roofed buildings lined up beyond a garden spread with white sand",
      imageCaption: "The Tōgu-dō and Ginshadan",
    },
    {
      title: "A pavilion following the Golden Pavilion and the Ruri-den",
      body: "The Kannon hall has a first floor called Shinkū-den and a second floor called Chōon-kaku. The temple explains that it is a pavilion following the reliquary hall of Rokuon-ji (the Golden Pavilion) and the Ruri-den of Saihō-ji, and the only pavilion-style garden building of the Muromachi period that survives.",
      imageAlt:
        "The two-storey Kannon hall standing beside a pond, with a phoenix on its roof",
      imageCaption: "The Kannon hall (the Silver Pavilion)",
    },
    {
      title: "Mounds of white sand",
      body: "In front of the abbot’s quarters are Ginshadan, white sand heaped in a terrace, and Kōgetsudai, sand heaped in the shape of a cone. The temple says these are thought to have been made later than the Muromachi period, and that explanations such as “they reflect the moonlight” are popular lore.",
      imageAlt:
        "A garden of white sand raked in stripes, and a mound of sand heaped in the shape of a cone",
      imageCaption: "Ginshadan and Kōgetsudai",
    },
  ],
  stories: [
    {
      title: "“Ginkaku-ji” is a name from the Edo period",
      body: "The formal name is Jisho-ji, taken from Yoshimasa’s posthumous title, Jishō-in. The name “Ginkaku-ji” is said to have come into use in the Edo period, in contrast with Kinkaku-ji.",
    },
    {
      title: "Higashiyama culture",
      body: "Around Yoshimasa there grew the layout of the shoin-style room, the way of decorating the shoin, the tea ceremony of Murata Jukō, and more. The temple presents this as Higashiyama culture.",
    },
    {
      title: "A stone carried off to Nijo-jo Castle",
      body: "According to the temple, the “Kusen-hakkai stone” that was in the garden was carried out to Nijo-jo Castle in the time of Oda Nobunaga. Famous stones moved from one holder of power to the next.",
    },
  ],
  values: [
    "Building of Higashiyama-dono began in 1482",
    "The Kannon hall and the Tōgu-dō are National Treasures; the garden is a Special Place of Scenic Beauty",
    "The Higashiyama-dono of Ashikaga Yoshimasa, eighth shogun of the Muromachi shogunate",
    "Buildings that lead to the beginning of the shoin style",
    "The source of later Japanese ways of living, such as the shoin and the tea ceremony",
  ],
  quiz: [
    {
      q: "The first and second floors of the Silver Pavilion each have a name. What are they?",
      a: "The first floor is Shinkū-den, the second floor Chōon-kaku",
      why: "The Kannon hall (the Silver Pavilion) is a two-storey pavilion.",
    },
    {
      q: "What is the name of the cone-shaped mound of white sand in front of the abbot’s quarters?",
      a: "Kōgetsudai",
      why: "The white sand heaped in a terrace is Ginshadan. The temple thinks both were made later than the Muromachi period.",
    },
    {
      q: "Two buildings remain from Yoshimasa’s time. One is the Silver Pavilion; what is the other?",
      a: "The Tōgu-dō",
      why: "It was originally used as a private Buddha hall (an Amida hall). National Treasure.",
    },
  ],
};
