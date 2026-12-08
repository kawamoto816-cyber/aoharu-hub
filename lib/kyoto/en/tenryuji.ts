import type { KyotoEn } from "./types";

// 天龍寺の英語版。日本語のページ（spots/tenryuji.ts）の訳。新しい事実は足していない。
// 名前の表記は、天龍寺の公式サイトの英語ページ（Tenryu-ji、Sogen Pond Garden、Hatto、Muso Soseki、Cloud Dragon）による。

export const TENRYUJI_EN: KyotoEn = {
  name: "Tenryu-ji",
  tagline:
    "A Zen temple built by Ashikaga Takauji to pray for the repose of Emperor Go-Daigo. The garden made by Muso Soseki was the first in Japan to be designated a Historic Site and Special Place of Scenic Beauty.",
  data: [
    [
      "Beginning",
      "Ryakuō 2 (1339). Founded by Ashikaga Takauji; its founding abbot was Muso Soseki",
    ],
    ["Purpose", "To pray for the soul of Emperor Go-Daigo"],
    ["School", "Head temple of the Tenryu-ji school of Rinzai Zen"],
    [
      "Cultural property",
      "The Sogen Pond Garden was the first in Japan to be designated a Historic Site and Special Place of Scenic Beauty",
    ],
    ["World Heritage", "Historic Monuments of Ancient Kyoto (inscribed 1994)"],
    ["Location", "Ukyō Ward, Kyoto (Saga Arashiyama)"],
  ],
  imageAlt:
    "The Sogen Pond Garden: beyond a pond lined with rocks, hills covered in trees spread out",
  tour: [
    {
      alt: "The Hatto, with white walls and a large roof",
      caption: "The Hatto",
    },
    {
      alt: "A garden with moss and pines, and a building with a curved roof",
      caption: "The garden in front of the Hatto",
    },
    {
      alt: "A small island with trees and stones in the pond",
      caption: "An island in Sogen Pond",
    },
  ],
  points: [
    {
      title: "A garden that takes in Arashiyama",
      body: "The Sogen Pond Garden was made by Muso Kokushi about 700 years ago. It takes in Arashiyama and Kameyama, beyond the Ōi River, as the background of the garden (borrowed scenery). It was the first in Japan to be designated a Historic Site and Special Place of Scenic Beauty.",
      imageAlt:
        "The pond garden seen from the veranda of a building. Trees and hills are visible beyond the pond",
      imageCaption: "Sogen Pond seen from the large abbot’s quarters",
    },
    {
      title: "The dragon on the ceiling",
      body: "The Cloud Dragon painting on the ceiling of the Hatto was painted in 1997 (Heisei 9) by the nihonga painter Kayama Matazō. Before that there was a ceiling painting done in 1899 by Suzuki Shōnen.",
    },
    {
      title: "A temple complex of the Meiji era",
      body: "The present Hatto, large abbot’s quarters and kuri were completed in Meiji 32 (1899), and the complex took its present form around 1935. It is a temple rebuilt after burning many times.",
      imageAlt:
        "The large abbot’s quarters, with a big roof that is long from side to side",
      imageCaption: "The large abbot’s quarters",
    },
  ],
  stories: [
    {
      title: "A temple built with a trading ship",
      body: "To pay for building the temple, Ashikaga Tadayoshi and Muso Soseki thought of reopening trade with Yuan China, which had been cut off after the Mongol invasions, and using the profits. This ship is called the “Tenryu-ji ship.”",
    },
    {
      title: "First among the Five Mountains of Kyoto",
      body: "Its completion was celebrated in Kōei 4 (1345), and it was ranked first among the Five Mountains of Kyoto (Nanzen-ji was placed above them in a class of its own).",
    },
    {
      title: "Eight great fires",
      body: "From Enbun 3 to Genji 1 (1864) the temple suffered eight great fires. That is why many of the present buildings date from the Meiji era or later.",
    },
  ],
  values: [
    "Founded in 1339",
    "The Sogen Pond Garden was Japan’s first Historic Site and Special Place of Scenic Beauty",
    "Built by Ashikaga Takauji for Emperor Go-Daigo",
    "Muso Soseki’s garden, which takes in Arashiyama",
    "First among the Five Mountains of Kyoto",
  ],
  quiz: [
    {
      q: "What is the name of the hill you can see beyond the Sogen Pond Garden?",
      a: "Arashiyama (and Kameyama)",
      why: "Borrowed scenery: hills outside the garden are taken in as its background.",
    },
    {
      q: "What is painted on the ceiling of the Hatto?",
      a: "A dragon (the Cloud Dragon painting)",
      why: "Kayama Matazō painted it in 1997.",
    },
    {
      q: "What is the ship sent to pay for building the temple called?",
      a: "The Tenryu-ji ship",
      why: "The profits of trade with Yuan China were used for the building.",
    },
  ],
};
