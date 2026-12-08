import type { ArtEn } from "./types";

// 曜変天目（稲葉天目）の英語版。日本語のページ（works/yohen.ts）の訳。新しい事実は足していない。
// 題・窯・人名・館名の表記は、静嘉堂の英語ページ（Tea bowl, Yōhen Tenmoku／Jian ware／Known as “Inaba Tenmoku”／Iwasaki Koyata／Seikado Bunko Art Museum）による。

export const YOHEN_EN: ArtEn = {
  title: "Tea bowl, Yōhen Tenmoku (known as “Inaba Tenmoku”)",
  artist: "Maker unknown (Jian ware, China)",
  tagline:
    "Inside a jet-black tea bowl, spots like nebulae and a lapis-blue light. A miracle of ceramics, of which only three bowls exist in the world.",
  data: [
    ["Period", "China, Southern Song dynasty (12th–13th century)"],
    ["Format", "One tea bowl"],
    [
      "Materials",
      "Ceramic (black glaze). Fired at the Jian kilns in Fujian Province",
    ],
    ["Size", "Height 7.2 cm, mouth diameter 12.2 cm"],
    ["Collection", "Seikado Bunko Art Museum (Tokyo)"],
  ],
  imageAlt:
    "Inside a black tea bowl, spots shining blue are scattered like stars",
  points: [
    {
      title: "Spots like nebulae",
      body: "Inside the black bowl, large and small spots float, and around them it shines lapis blue. The colour changes with the angle of view.",
    },
    {
      title: "A pattern that cannot be made on purpose",
      body: "This pattern is described as a beautiful pattern born of chance in the firing.",
    },
    {
      title: "A bowl for drinking tea",
      body: "It is originally a tea bowl covered with black glaze, for drinking tea. If you look as though peering into the inside of the small bowl, the changes of light can be seen well.",
    },
  ],
  stories: [
    {
      title: "From the shogun’s house to the Inaba family",
      body: "It is said to have been handed down in the Tokugawa shogun’s house, and to have passed from the third shogun, Iemitsu, through Kasuga no Tsubone to the Inaba family, lords of the Yodo domain. That is why it is called “Inaba Tenmoku.”",
    },
    {
      title: "“A masterpiece of the realm is not for private use”",
      body: "In 1934 Iwasaki Koyata acquired it. Koyata is said to have spoken words to this effect and never once to have put his lips to this tea bowl in his life.",
    },
    {
      title: "Only three bowls in the world",
      body: "Only three Yōhen Tenmoku bowls survive in the world, and all are in Japan.",
    },
  ],
  values: [
    "Star-like iridescence appeared on black glaze",
    "A chance change in the glaze, born of the firing at the Jian kilns",
    "Only three bowls exist in the world",
    "Passed from the shogun’s house through Kasuga no Tsubone and the Inaba family to Iwasaki Koyata",
    "Long treasured in Japan as a masterpiece among tea utensils",
  ],
  quiz: [
    {
      q: "In which country was the Yōhen Tenmoku made?",
      a: "China (Southern Song dynasty; the Jian kilns in Fujian Province)",
      why: "Only three bowls exist in the world, and all are in Japan.",
    },
    {
      q: "Where does the name “Inaba Tenmoku” come from?",
      a: "From its having been handed down in the Inaba family, lords of the Yodo domain",
      why: "It is said to have passed from the shogun’s house through Kasuga no Tsubone.",
    },
    {
      q: "Who is said never to have used this tea bowl, saying in effect that a masterpiece of the realm is not for private use?",
      a: "Iwasaki Koyata",
      why: "He acquired it in 1934, and it later entered the Seikado collection.",
    },
  ],
};
