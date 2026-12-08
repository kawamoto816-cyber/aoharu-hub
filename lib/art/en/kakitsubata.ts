import type { ArtEn } from "./types";

// 燕子花図屏風の英語版。日本語のページ（works/kakitsubata.ts）の訳。新しい事実は足していない。
// 題・作者・形・材料の表記は、根津美術館の英語ページ（Irises、Ogata Kōrin、Pair of six-panel screens; ink and color on gold-foiled paper、The Nezu Museum）による。

export const KAKITSUBATA_EN: ArtEn = {
  title: "Irises",
  artist: "Ogata Kōrin",
  tagline:
    "It calls to mind a famous scene from a tale with flowers alone, painting neither people nor bridge.",
  data: [
    ["Period", "Edo period, 18th century"],
    ["Format", "Pair of six-panel screens"],
    ["Materials", "Ink and color on gold-foiled paper"],
    ["Collection", "The Nezu Museum (Tokyo)"],
    ["Designated a National Treasure", "1951"],
  ],
  imageAlt:
    "On a six-panel screen with a gold ground, clumps of blue irises are lined up again and again with gaps between them",
  imageNote: "The right screen",
  points: [
    {
      title: "Telling a tale with flowers alone",
      body: "It is based on the scene at Yatsuhashi in Mikawa, from the journey east (episode 9) of The Tales of Ise. Neither travellers nor bridge are painted; with the clumps of irises alone, the scene comes to mind for those who know the tale.",
    },
    {
      title: "The same shape repeated",
      body: "Clumps of flowers of similar shape are lined up again and again with gaps between them. The eye moves from clump to clump, like a rhythm in music.",
    },
    {
      title: "Colours narrowed down to three",
      body: "The ultramarine blue (gunjō) of the flowers, the malachite green (rokushō) of the leaves, the gold of the ground. Narrowing down the number of colours gives it a pattern-like strength.",
    },
  ],
  stories: [
    {
      title: "It can be seen only in spring",
      body: "At the Nezu Museum the work is often shown in the spring exhibition each year, timed to when the irises bloom. Sometimes it can be compared with the irises in the garden.",
    },
    {
      title: "A scene of poetry, in flowers",
      body: "In episode 9 of The Tales of Ise, the hero and his companions on their journey see irises in full bloom and compose a poem. Neither people nor poem are painted on the screens, but those who knew the tale could recall the scene on seeing the flowers.",
    },
    {
      title: "The eye of a kimono merchant",
      body: "Kōrin was born in 1658 as the second son of Kariganeya, a large kimono-fabric merchant house in Kyoto. The picture of the same flower lined up again and again is described as an idea characteristic of Kōrin, who grew up in a kimono merchant’s house. He deeply admired Sotatsu and learned from his style.",
    },
  ],
  values: [
    "Expressed a tale with the repetition of flowers alone, without painting figures",
    "Ultramarine and malachite green are laid on thickly and stand out sharply on the gold ground",
    "A representative work by Kōrin and a National Treasure",
    "The Tales of Ise, and being shown only in spring",
    "Widely quoted in design as the representative decorative picture of Rinpa",
  ],
  quiz: [
    {
      q: "What tale is the Irises screens based on?",
      a: "The Tales of Ise (the journey east; the Yatsuhashi episode)",
      why: "It calls the scene to mind with flowers alone, painting neither people nor bridge.",
    },
    {
      q: "What is the pigment, made from a mineral, that was used for the blue of the iris flowers?",
      a: "Gunjō (ultramarine blue)",
      why: "The green of the leaves is rokushō (malachite green). The ground is gold.",
    },
    {
      q: "Which museum holds the Irises screens?",
      a: "The Nezu Museum",
      why: "It is in Minami-Aoyama, Tokyo.",
    },
  ],
};
