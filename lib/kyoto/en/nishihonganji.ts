import type { KyotoEn } from "./types";

// 西本願寺の英語版。日本語のページ（spots/nishihonganji.ts）の訳。新しい事実は足していない。
// 名前の表記は、本願寺の公式サイトの英語ページ（Nishi Hongwanji Temple、Jodo Shinshu Hongwanji-ha、Goeido、Amidado、Karamon、Hiunkaku、Shinran Shonin）による。

export const NISHIHONGANJI_EN: KyotoEn = {
  name: "Nishi Hongwanji Temple",
  formal: "Hongwanji (head temple of Jodo Shinshu Hongwanji-ha)",
  tagline:
    "The head temple of Jodo Shinshu, where the great Goeido and Amidado stand side by side; more than 1,200 people can worship in the Goeido at one time.",
  data: [
    ["Formal name", "Hongwanji (Jodo Shinshu Hongwanji-ha)"],
    ["Goeido", "Rebuilt in Kan’ei 13 (1636). National Treasure (2014)"],
    ["Amidado", "Rebuilt in Hōreki 10 (1760). National Treasure (2014)"],
    ["World Heritage", "Historic Monuments of Ancient Kyoto (inscribed 1994)"],
    ["Location", "Shimogyō Ward, Kyoto"],
  ],
  imageAlt: "Two halls with large roofs standing side by side in wide grounds",
  tour: [
    { alt: "A large gate facing the street", caption: "Goeido gate" },
    {
      alt: "A gate with a curved roof and gold metal fittings",
      caption: "Amidado gate",
    },
    {
      alt: "The Karamon, decorated with brightly coloured carvings and metal fittings",
      caption: "Karamon",
    },
    {
      alt: "A three-storey pavilion seen across a pond",
      caption: "Hiunkaku (across the pond)",
    },
  ],
  points: [
    {
      title: "One of the largest wooden buildings in the world",
      body: "The Goeido is 29 metres high, and 227 pillars hold up a roof of about 115,000 tiles. The outer hall has 441 tatami mats, and more than 1,200 people can worship at one time. The temple explains that it is one of the largest wooden buildings in the world.",
      imageAlt:
        "The Goeido, with a large roof that is long from side to side, seen from an angle",
      imageCaption: "Goeido",
    },
    {
      title: "Two halls, two central figures",
      body: "At the centre of the Goeido is enshrined a wooden image of Shinran Shonin, and at the centre of the Amidado a wooden image of Amida Buddha. A hall enshrining the founder and a hall enshrining the principal image stand side by side.",
      imageAlt: "The Amidado, with its large tiled roof, seen from the front",
      imageCaption: "Amidado",
    },
    {
      title: "A pavilion ranked with the Golden and Silver Pavilions",
      body: "Hiunkaku, in the Tekisui-en garden in the grounds, is a three-storey pavilion that, together with the Golden Pavilion and the Silver Pavilion, is called one of the “three famous pavilions of Kyoto.” On the second floor is the “Kasen no Ma,” a room painted with 36 poets.",
      imageAlt: "A three-storey pavilion standing beside a pond",
      imageCaption: "Hiunkaku",
    },
  ],
  stories: [
    {
      title: "The first great restoration in 200 years",
      body: "A great restoration of the Goeido began in 1999 and was completed in December 2008. According to the temple, it was the first great restoration in about 200 years.",
    },
    {
      title: "Did Hiunkaku come from Hideyoshi’s Jurakudai?",
      body: "Hiunkaku is said to be part of the Jurakudai, built by Toyotomi Hideyoshi, moved here in Kan’ei 9 (1632). The temple’s English explanation, however, says it is more likely to have been built when the Tekisui-en garden was made in the middle of the 17th century. Read the legend and the date suggested by the building separately.",
    },
    {
      title: "A pavilion entered by boat",
      body: "On the first floor of Hiunkaku is the “Funairi no Ma,” a room made so that one could step up directly from a boat. It is thought that the pavilion once stood as if floating on the pond and was reached by boat.",
    },
  ],
  values: [
    "The Goeido was rebuilt in 1636",
    "The Goeido and Amidado are National Treasures. Six buildings are National Treasures (table in the City of Kyoto’s plan)",
    "Head temple of Jodo Shinshu Hongwanji-ha",
    "One of the largest wooden halls in the world",
    "The centre of the Hongwanji-ha temples across Japan",
  ],
  quiz: [
    {
      q: "Whose image is enshrined at the centre of the Goeido?",
      a: "Shinran Shonin",
      why: "At the centre of the Amidado is Amida Buddha.",
    },
    {
      q: "How many tatami mats does the outer hall of the Goeido have?",
      a: "441",
      why: "More than 1,200 people can worship at one time.",
    },
    {
      q: "Which pavilion, together with the Golden Pavilion and the Silver Pavilion, is called one of the “three famous pavilions of Kyoto”?",
      a: "Hiunkaku",
      why: "A three-storey pavilion in the Tekisui-en garden in the grounds.",
    },
  ],
};
