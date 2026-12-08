import type { ArtEn } from "./types";

// 檜図屏風の英語版。日本語のページ（works/hinoki.ts）の訳。新しい事実は足していない。
// 題・作者・時代・材料の表記は、東京国立博物館の英語ページ（Cypress Trees、Kanō Eitoku、Azuchi-Momoyama period, 1590、Color and gold leaf on paper）による。

export const HINOKI_EN: ArtEn = {
  title: "Cypress Trees",
  artist: "Kanō Eitoku",
  tagline:
    "A giant cypress twisting as it grows up from a ground of gold. A work of the very last years of Eitoku, who died in this same year.",
  data: [
    ["Period", "Azuchi-Momoyama period, 1590 (Tenshō 18)"],
    ["Format", "Pair of four-panel screens (originally four sliding doors)"],
    ["Materials", "Color and gold leaf on paper"],
    ["Size", "Each H. 170.0 × W. 230.4 cm"],
    ["Collection", "Tokyo National Museum"],
  ],
  imageAlt:
    "Between clouds and ground of gold, a giant cypress with a twisted trunk, rocks and a blue surface of water",
  points: [
    {
      title: "A twisting trunk, spreading branches",
      body: "The trunk of the cypress rises with a great twist, and thick branches spread across the whole picture. A single tree alone dominates the large picture.",
    },
    {
      title: "Only a tree, rocks and water are painted",
      body: "Apart from the ground and clouds covered in gold leaf, all that is painted is the cypress, the rocks and the ultramarine surface of the water. A few things are painted as large as can be.",
    },
    {
      title: "What the flaked paint tells us",
      body: "From the parts where the paint has flaked off, we can tell that many more green leaves were originally painted. Look at it bearing in mind that what we see now is how it looks after more than 400 years.",
    },
  ],
  stories: [
    {
      title: "Sliding doors of the Hachijō-no-miya palace",
      body: "It was a painting on four sliding doors that decorated the palace of the Hachijō-no-miya (later the Katsura-no-miya family), completed in 1590. Later it was remounted as a screen of eight panels.",
    },
    {
      title: "In 2013, into a pair of four-panel screens",
      body: "In the repair of 2013, to correct the misalignment in the way the picture joined up, it was remounted as a pair of four-panel screens.",
    },
    {
      title: "Eitoku’s sudden death at 48",
      body: "Eitoku, a painter of the Kanō school, died suddenly at the age of 48 in 1590, the same year as this work. Cypress Trees is regarded as a work of his very last years.",
    },
  ],
  values: [
    "A composition in which a single giant tree dominates a large picture",
    "The volume of the twisting trunk and branches is brought out on a gold ground",
    "A National Treasure regarded as a work of Eitoku’s very last years",
    "From the sliding doors of the Hachijō-no-miya to a screen; Eitoku’s death in the same year",
    "It continues to be introduced as representative of the wall paintings of the Momoyama period",
  ],
  quiz: [
    {
      q: "Which painter painted Cypress Trees?",
      a: "Kanō Eitoku",
      why: "It is regarded as a work of his very last years, just before he died at 48 in 1590.",
    },
    {
      q: "What was Cypress Trees originally used as?",
      a: "Sliding doors (four) of the Hachijō-no-miya palace",
      why: "It was later remounted as a screen.",
    },
    {
      q: "What is painted in Cypress Trees besides the gold ground?",
      a: "A cypress, rocks and an ultramarine surface of water",
      why: "A few things are painted large.",
    },
  ],
};
