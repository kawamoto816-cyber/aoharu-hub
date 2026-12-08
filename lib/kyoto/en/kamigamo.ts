import type { KyotoEn } from "./types";

// 上賀茂神社の英語版。日本語のページ（spots/kamigamo.ts）の訳。新しい事実は足していない。
// 名前の表記は、上賀茂神社の公式サイトの英語ページ（Kamo Wakeikazuchi Jinja Shrine (Kamigamo Jinja)、Hosodono Hall、Mt. Koyama、Honden and Gonden Sanctuaries）による。

export const KAMIGAMO_EN: KyotoEn = {
  name: "Kamigamo Jinja",
  formal: "Kamo Wakeikazuchi Jinja Shrine",
  tagline:
    "A shrine to the deity of thunder. Its main sanctuary faces Mt. Koyama to the north, where the deity is said to have descended, and in front of the second torii stand mounds of sand in the shape of the mountain.",
  data: [
    ["Formal name", "Kamo Wakeikazuchi Jinja"],
    ["Enshrined deity", "Kamo Wakeikazuchi no Ōkami"],
    [
      "Cultural properties",
      "The Honden and Gonden sanctuaries are National Treasures (two buildings); 41 buildings are Important Cultural Properties",
    ],
    [
      "Periodic renewal",
      "Every 21 years (fixed in Chōgen 9, that is, 1036). The 42nd was in 2015",
    ],
    ["World Heritage", "Historic Monuments of Ancient Kyoto (inscribed 1994)"],
    ["Location", "Kita Ward, Kyoto"],
  ],
  imageAlt:
    "The grounds of Kamigamo Jinja. Two cone-shaped mounds of sand (tatesuna) stand side by side on white sand, with the Hosodono Hall behind them",
  tour: [
    {
      alt: "A vermilion torii standing between pine trees, and the approach running straight ahead",
      caption: "The first torii",
    },
    {
      alt: "A building roofed with cypress bark and two mounds of sand in front of it",
      caption: "The Hosodono Hall and the tatesuna",
    },
    {
      alt: "A vermilion two-storey gate with a vermilion bridge in front of it",
      caption: "The vermilion gate and bridge",
    },
  ],
  points: [
    {
      title: "Sand in the shape of a mountain",
      body: "The tatesuna in front of the second torii represent the shape of Mt. Koyama. The pine needles set on top, three needles and two needles, form a pair of yin and yang.",
      imageAlt:
        "Two mounds of sand heaped in the shape of cones, side by side in front of a building",
      imageCaption: "The tatesuna in front of the Hosodono Hall",
    },
    {
      title: "A main sanctuary that faces Mt. Koyama",
      body: "The Honden and the Gonden were rebuilt in the nagare-zukuri style in Bunkyū 3 (1863), and both are National Treasures. The Honden faces Mt. Koyama (301.5 metres high), about 2 kilometres away to the north-north-west. The great rock on its summit is held to be the rock on which the deity descended.",
    },
    {
      title: "Grounds where two streams meet",
      body: "In the grounds two streams, the Omonoi-gawa and the Mitarashi-gawa, meet. The grounds cover 230,000 tsubo. Many of the other shrine buildings were rebuilt in Kan’ei 5 (1628) and are Important Cultural Properties.",
    },
  ],
  stories: [
    {
      title: "The myth of the red arrow",
      body: "In the myth handed down at the shrine, Kamo Tamayorihime no Mikoto was purifying herself in the Semi-no-ogawa stream when an arrow painted red (ninuri-ya) came floating down. She took it home and conceived a child, and the child that was born is Kamo Wakeikazuchi no Ōkami.",
    },
    {
      title: "The deity who rose to heaven",
      body: "When the child came of age, his grandfather, Kamo Taketsunumi no Mikoto, held a feast. Saying “My father is a deity of heaven,” the child threw his cup towards the sky and rose to heaven with thunder. Later he taught in a dream how he should be worshipped, and his descent on Mt. Koyama is held to be the beginning of the shrine’s rites.",
    },
    {
      title: "The link with Shimogamo Shrine",
      body: "The mother, Tamayorihime no Mikoto, and the grandfather, Kamo Taketsunumi no Mikoto, who appear in the myth are the deities enshrined at Shimogamo Shrine (which writes the mother’s name with different characters). The two shrines are linked by deities who are parent, child and grandchild.",
    },
  ],
  values: [
    "Said to continue from the age of myth",
    "The Honden and Gonden are National Treasures; 41 buildings are Important Cultural Properties",
    "Worships Mt. Koyama, where the deity is said to have descended",
    "Protects its shrine buildings by a periodic renewal every 21 years",
    "The setting of the myth of the Kamo deities",
  ],
  quiz: [
    {
      q: "What do the cone-shaped mounds of sand in front of the second torii represent?",
      a: "Mt. Koyama",
      why: "The mountain to the north where the deity is said to have descended.",
    },
    {
      q: "What is the deity enshrined at the shrine a deity of? Think about it from the name, too.",
      a: "The deity of thunder (Kamo Wakeikazuchi no Ōkami)",
      why: "In the myth he rose to heaven with thunder.",
    },
    {
      q: "In the myth, what came floating down to Tamayorihime no Mikoto?",
      a: "An arrow painted red (ninuri-ya)",
      why: "It came floating down while she was purifying herself in the Semi-no-ogawa stream.",
    },
  ],
};
