import type { ArtEn } from "./types";

// 紅白梅図屏風の英語版。日本語のページ（works/kohakubai.ts）の訳。新しい事実は足していない。
// 題・作者・形・館名の表記は、MOA美術館の英語ページ（Red and White Plum Blossoms、Ogata Kōrin、Pair of two-fold screens、MOA Museum of Art）による。

export const KOHAKUBAI_EN: ArtEn = {
  title: "Red and White Plum Blossoms",
  artist: "Ogata Kōrin",
  tagline:
    "Plum trees to left and right, a black stream in the middle. With gold and silver alone, he turned the stirrings of spring into pattern.",
  data: [
    ["Period", "Edo period, 18th century (a work of Kōrin’s last years)"],
    [
      "Format",
      "Pair of two-fold screens (red plum on the right, white plum on the left)",
    ],
    [
      "Materials",
      "Colour on a ground of gold leaf. The stream is thought to be silver leaf blackened by sulphidation",
    ],
    ["Size", "Each 156.0 × 172.2 cm"],
    ["Collection", "MOA Museum of Art (Atami, Shizuoka Prefecture)"],
  ],
  imageAlt:
    "A pair of two-fold screens with a gold ground. A red plum on the right, a white plum on the left, and a black stream swelling in great curves through the middle",
  points: [
    {
      title: "The stream in the middle",
      body: "Between the plum trees to left and right, a black stream swells in great curves and divides the picture clean in two. The ripples are drawn in fine lines, their shapes ordered like a pattern.",
    },
    {
      title: "Plum blossoms without outlines",
      body: "The plum blossoms are done in the manner called “Kōrin plum,” shown by shapes of colour alone without drawing outlines. The trunks are done in tarashikomi, giving the feel of rough bark.",
    },
    {
      title: "The chemistry of gold and silver",
      body: "Scientific study found that the ground is gold leaf and that silver leaf was used for the stream, and silver sulphide was found in the black areas. It is thought highly likely that the silver was blackened by fuming it with sulphur.",
    },
  ],
  stories: [
    {
      title: "Gold leaf, or gold paint?",
      body: "In the first study, in 2004–2005, hardly any silver was found in the stream, and a controversy arose over whether the gold ground might not be gold leaf either. About ten years later, a study with newer analytical equipment showed that it was gold leaf and silver leaf.",
    },
    {
      title: "Only in the plum season",
      body: "The MOA Museum of Art shows it every year in the plum season (from around the end of January to mid-March). It almost never leaves the museum.",
    },
    {
      title: "From a daimyo’s residence to a museum",
      body: "It is said to have originally been in the Edo residence of the Tsugaru domain, and in the 1950s it was acquired by Okada Mokichi, who founded the MOA Museum of Art.",
    },
    {
      title: "Many readings",
      body: "There is a theory that it is modelled on Sotatsu’s Wind God and Thunder God screens, a theory that sees the red plum as Kōrin himself and the white plum as a person who supported him, a theory that sees the stream as a woman, and others; the question is not settled.",
    },
  ],
  values: [
    "Made the stream in the middle into pattern and turned nature into bold design",
    "Ingenuity of materials, combining gold leaf, silver leaf and tarashikomi",
    "One of Kōrin’s two National Treasures, and a representative work of his last years",
    "The controversy over gold leaf and silver leaf, and the many readings",
    "Widely quoted in design as one of the works that represent Rinpa",
  ],
  quiz: [
    {
      q: "What substance was found in the black areas of the stream in Red and White Plum Blossoms?",
      a: "Silver sulphide",
      why: "It is thought highly likely that silver leaf was blackened by fuming it with sulphur.",
    },
    {
      q: "What is Kōrin’s way of painting plum blossoms called, shown by shapes of colour alone without drawing outlines?",
      a: "Kōrin plum (Kōrin-ume)",
      why: "Its feature is shapes ordered like a pattern.",
    },
    {
      q: "Which museum holds Red and White Plum Blossoms?",
      a: "MOA Museum of Art (Atami, Shizuoka Prefecture)",
      why: "It is shown every year in the plum season.",
    },
  ],
};
