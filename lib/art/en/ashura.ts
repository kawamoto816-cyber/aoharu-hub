import type { ArtEn } from "./types";

// 阿修羅像の英語版。日本語のページ（works/ashura.ts）の訳。新しい事実は足していない。
// 寺と国宝館の表記は、興福寺の公式サイトの英語ページ（Kohfukuji、Kohfukuji National Treasure Hall）による。像の英語の題は公式の英語ページで確かめられなかったので、ローマ字の Ashura にしている。

export const ASHURA_EN: ArtEn = {
  title: "Ashura",
  artist: "Sculptor Shōgun Manpuku and painter Hata no Ushikai",
  tagline:
    "Originally a god of battle. Yet he wears neither armour nor weapons, and quietly joins his hands in front of his chest.",
  data: [
    ["Period", "Nara period, around 734 (Tenpyō 6)"],
    ["Format", "Standing figure (one of the eight figures of the Hachibushū)"],
    ["Materials", "Hollow dry lacquer (dakkatsu kanshitsu), coloured"],
    ["Size", "Height 153.4 cm"],
    [
      "Collection",
      "Kohfukuji (Nara; always on view in the Kohfukuji National Treasure Hall)",
    ],
    [
      "Name of the National Treasure designation",
      "Standing figures of the Hachibushū in dry lacquer",
    ],
  ],
  imageAlt:
    "A close-up of the front face of the three-faced statue of Ashura (black-and-white photograph)",
  imageNote: "The front face",
  points: [
    {
      title: "Three faces, six arms",
      body: "Three faces and six arms. The two foremost hands are joined in front of the chest; the upper hands are thought to have held the sun and the moon, and the middle hands a bow and an arrow.",
    },
    {
      title: "Hollow inside: dakkatsu kanshitsu",
      body: "The form is made in clay, many layers of hemp cloth soaked in lacquer are laid over it, and afterwards the clay inside is scraped out to finish it. The statue weighs only about 15 kg, and this lightness is said to have helped it to be carried out at each fire.",
    },
    {
      title: "The only unarmed one of the eight",
      body: "The Hachibushū are gods who protect the Buddhist law, so the other seven wear armour. Ashura alone has a bare upper body, draped with a sash (jōhaku) and a heavenly scarf (tenne).",
    },
  ],
  stories: [
    {
      title: "For a hall to mourn a mother",
      body: "In the Saikondō, the hall that Empress Kōmyō built in 734 as a memorial for her late mother, the figures of the Hachibushū and the Ten Great Disciples were enshrined around the principal image, a statue of Shaka Nyorai. They represented the scene of Shaka preaching.",
    },
    {
      title: "The makers’ names survive",
      body: "The record of the building of the Saikondō handed down in the Shōsōin says that the figures of the Hachibushū and the Ten Great Disciples were made by the sculptor Shōgun Manpuku and the painter Hata no Ushikai. It is rare for the makers of a Nara-period Buddhist statue to be known.",
    },
    {
      title: "Through the fires",
      body: "The Saikondō burned and was rebuilt many times, and each time the statues were carried out. After the fire of 1717 the Saikondō was not rebuilt. Today the statue can be seen in the Kohfukuji National Treasure Hall.",
    },
    {
      title: "1.65 million people came to see it",
      body: "In 2009 the exhibition “The National Treasure Ashura,” held at the Tokyo National Museum and the Kyushu National Museum, drew more than 1.65 million visitors in all.",
    },
  ],
  values: [
    "Showed a god of battle with joined hands and no armour",
    "Hollow dry lacquer produces the slender arms and the delicate expression",
    "A Nara-period dry-lacquer statue whose makers are recorded, and a National Treasure",
    "Empress Kōmyō and the Saikondō, the many fires, the exhibition of 1.65 million",
    "Introduced again and again in textbooks and exhibitions as a representative Japanese Buddhist statue",
  ],
  quiz: [
    {
      q: "What do you call a figure like the Ashura, with three faces and six arms?",
      a: "Sanmen roppi (three faces, six arms)",
      why: "The two foremost hands are joined in front of the chest.",
    },
    {
      q: "What is the technique in which lacquer and hemp cloth are layered over a clay form and the clay inside is taken out afterwards?",
      a: "Dakkatsu kanshitsu (hollow dry lacquer)",
      why: "Because it is hollow it is light; the Ashura weighs about 15 kg.",
    },
    {
      q: "In which building was the Ashura originally enshrined?",
      a: "The Saikondō of Kohfukuji",
      why: "Built by Empress Kōmyō in 734. It was not rebuilt after it burned in 1717.",
    },
  ],
};
