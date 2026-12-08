import type { ArtEn } from "./types";

// 風神雷神図屏風の英語版。日本語のページ（works/fujin.ts）の訳。新しい事実は足していない。
// 題・作者・形・材料の表記は、京都国立博物館の英語ページ（Wind God and Thunder God Screens、Tawaraya Sotatsu、A pair of two-fold screens; ink and color on gold-foiled paper、Kennin-ji Temple）による。

export const FUJIN_EN: ArtEn = {
  title: "Wind God and Thunder God Screens",
  artist: "Tawaraya Sotatsu",
  tagline:
    "In an empty space of nothing but gold, only the god of wind and the god of thunder. The place where nothing is painted is the widest of all.",
  data: [
    ["Period", "Edo period, 17th century"],
    ["Format", "A pair of two-fold screens"],
    ["Materials", "Ink and color on gold-foiled paper"],
    ["Size", "Each screen H. 154.5 × W. 169.8 cm"],
    [
      "Collection",
      "Kennin-ji Temple, Kyoto. On deposit at the Kyoto National Museum",
    ],
  ],
  imageAlt:
    "A pair of two-fold screens with a gold ground. On the right the Thunder God, with a ring of drums on his back, and on the left the Wind God, carrying a bag of wind, face each other riding on clouds",
  imageNote: "An image with the left and right screens side by side",
  points: [
    {
      title: "The middle is empty",
      body: "The gods are pushed to the left and right edges, leaving a large gold blank in the centre. The “ma,” the interval between the two figures, creates the tension of the storm that is about to break.",
    },
    {
      title: "Spilling out of the picture",
      body: "The Thunder God’s ring of drums and the Wind God’s cloth are cut off at the edges of the picture. It is a device that makes the world seem to continue beyond the frame.",
    },
    {
      title: "Blurred clouds",
      body: "The clouds are painted with “tarashikomi,” in which another colour is dropped in and allowed to blur before the ink or paint has dried. It gives the soft clouds their weight.",
    },
  ],
  stories: [
    {
      title: "Copied on by three painters",
      body: "Sotatsu’s screens were later copied almost exactly by Ogata Kōrin, and then Sakai Hōitsu copied Kōrin’s screens. That the same subject was handed down through three painters is a clue for thinking about the current later called “Rinpa.”",
    },
    {
      title: "On the back of Kōrin’s copy",
      body: "On the back of the Wind God and Thunder God screens that Kōrin copied (Tokyo National Museum; Important Cultural Property), Hōitsu later added his “Summer and Autumn Grasses” screens. It is a pairing in which the gods on the front seem to be answered by the plants and flowers on the back.",
    },
    {
      title: "Handed down as a temple treasure",
      body: "Sotatsu’s original was handed down at Kennin-ji in Kyoto and is now on deposit at the Kyoto National Museum. A high-resolution reproduction is kept at the temple.",
    },
  ],
  values: [
    "A composition that places only two figures on a large gold ground and creates tension with empty space",
    "The blurring of tarashikomi gives the clouds volume and movement",
    "A representative work by Sotatsu and a National Treasure. Large works by the same artist are limited",
    "The story of three generations, copied on by Kōrin and Hōitsu",
    "Handed down as a Rinpa subject and still quoted in design today",
  ],
  quiz: [
    {
      q: "What is the technique used for the clouds in these screens, in which another colour is dropped into ink or paint before it dries and allowed to blur?",
      a: "Tarashikomi",
      why: "A technique Sotatsu excelled at. It gives the soft clouds their volume.",
    },
    {
      q: "Which painter of the mid-Edo period later copied Sotatsu’s Wind God and Thunder God screens almost exactly?",
      a: "Ogata Kōrin",
      why: "Sakai Hōitsu then copied Kōrin’s screens.",
    },
    {
      q: "What is painted in the centre of these screens?",
      a: "Nothing (a blank of gold)",
      why: "The two gods are pushed to the left and right edges, creating tension between them.",
    },
  ],
};
