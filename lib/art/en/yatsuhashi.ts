import type { ArtEn } from "./types";

// 八橋蒔絵螺鈿硯箱の英語版。日本語のページ（works/yatsuhashi.ts）の訳。新しい事実は足していない。
// 題・作者・時代の表記は、東京国立博物館の英語ページ（Writing Box with the Eight-Plank Bridge、Ogata Kōrin、Edo period, 18th century、Lacquered wood with "maki-e", lead, and mother-of-pearl）による。

export const YATSUHASHI_EN: ArtEn = {
  title: "Writing Box with the Eight-Plank Bridge",
  artist: "Ogata Kōrin",
  tagline:
    "A bridge with no one on it, and irises in riotous bloom. Kōrin moved the world of his own screens into a box that sits in the hand.",
  data: [
    ["Period", "Edo period, 18th century"],
    ["Format", "One writing box (in two tiers)"],
    [
      "Materials",
      "Lacquered wood. Maki-e and mother-of-pearl, lead and silver",
    ],
    ["Size", "27.3 × 19.7 × 14.2 cm"],
    ["Collection", "Tokyo National Museum"],
    ["Designated a National Treasure", "1967"],
  ],
  imageAlt:
    "A writing box of black lacquer with gold irises and a black bridge of lead crossing at an angle",
  points: [
    {
      title: "Drawing with four materials",
      body: "On a ground of black lacquer, the planks of the bridge are lead, the posts of the bridge are silver, the flowers are mother-of-pearl (shell), and the stems and leaves are flat maki-e in gold. Different materials are combined to make one scene.",
    },
    {
      title: "Depicting a tale without depicting people",
      body: "It is the Yatsuhashi scene from The Tales of Ise, yet not a single figure is shown. It is the traditional mode of expression in craft called “rusu moyō” (absent-figure design), which calls a tale to mind with the bridge and irises alone.",
    },
    {
      title: "A bridge that crosses the faces of the box",
      body: "The bridge runs across four of the six faces of the box. Try looking at it as though following the bridge while turning the box. On the inside, powerful “Kōrin waves” are drawn in gold maki-e.",
    },
  ],
  stories: [
    {
      title: "Inkstone above, paper below",
      body: "It is a box in two tiers: the inkstone goes in the upper tier and writing paper in the lower. It is a tool for writing, lavishly decorated.",
    },
    {
      title: "From screens to a box",
      body: "Kōrin (1658–1716) brought the iris design at which he excelled together in a maki-e writing box. The world of the Irises screens and the Irises at Yatsuhashi screens became a box that sits in the hand.",
    },
    {
      title: "A National Treasure in 1967",
      body: "It was designated an Important Cultural Property in 1949 and a National Treasure in 1967. It is now in the collection of the Tokyo National Museum.",
    },
  ],
  values: [
    "A bold composition in differing materials: lead, silver, shell and gold",
    "The precision of combining thick mother-of-pearl with flat maki-e",
    "A representative craft work by Kōrin, and a National Treasure",
    "Yatsuhashi in The Tales of Ise, and the link with the Irises screens",
    "It continues to be introduced as representative of Rinpa craft",
  ],
  quiz: [
    {
      q: "In the Writing Box with the Eight-Plank Bridge, what are the iris flowers made of?",
      a: "Mother-of-pearl (shell)",
      why: "The planks of the bridge are lead, the posts silver, and the leaves and stems flat maki-e in gold.",
    },
    {
      q: "What is the mode of expression in craft called, in which a tale is shown with objects and scenery alone, without figures?",
      a: "Rusu moyō (absent-figure design)",
      why: "It shows the scene from The Tales of Ise with the eight-plank bridge and irises alone.",
    },
    {
      q: "This writing box has two tiers. What goes in the lower tier?",
      a: "Writing paper",
      why: "The inkstone goes in the upper tier.",
    },
  ],
};
