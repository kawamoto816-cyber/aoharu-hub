import type { NobelEn } from "./types";

// 中村修二の英語版。日本語のページ（laureates/nakamura.ts）の訳。新しい事実は足していない。

export const NAKAMURA_EN: NobelEn = {
  tagline:
    "He took on the blue LED at a company in Tokushima. While other researchers chose a different material, he chose the difficult gallium nitride and made the crystals and the p-type layer by his own methods.",
  data: [
    ["Born", "22 May 1954, Ikata, Japan"],
    [
      "Prize",
      "Nobel Prize in Physics 2014 (shared with Isamu Akasaki and Hiroshi Amano, one third each)",
    ],
    ["Affiliation at the time", "University of California, Santa Barbara, USA"],
    [
      "University",
      "Studied electrical engineering at the University of Tokushima. Doctorate from the University of Tokushima, 1994",
    ],
    [
      "Where he worked",
      "Nichia Chemicals, a chemical and electronics company in Tokushima. Left the company in 1999 to become a professor at the University of California, Santa Barbara",
    ],
    [
      "Developing the blue LED",
      "Started in 1988; high-quality crystals in 1990; a p-type layer in 1992",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Red, green and blue light together make white light. The red LED was invented at the end of the 1950s, and red and green LEDs had existed for nearly half a century. But the blue LED alone could not be made for 30 years. Without blue, LEDs cannot produce white light.",
    },
    {
      title: "How he thought about it",
      body: "An LED is a stack of an “n-type” layer, which has extra electrons, and a “p-type” layer, which lacks them. Gallium nitride was suited to producing blue light, but growing good crystals of it, and making a p-type layer, were thought to be almost impossible. Others chose zinc selenide, which was considered more promising. Nakamura began developing a blue LED at Nichia Chemicals in Tokushima in 1988 and deliberately chose gallium nitride. Two years later he succeeded in making high-quality crystals by his own method: first growing a thin layer at low temperature, then growing further layers at high temperature.",
    },
    {
      title: "How it was confirmed",
      body: "For the p-type layer, Akasaki and Amano had found that an electron beam made it work better. Nakamura explained why: the electron beam was removing the hydrogen that had been getting in the way of the p-type layer. In that case, heating should work too. In 1992 Nakamura succeeded in making a working p-type layer by heating the material. That is how the blue LED was born, giving white lamps that are far brighter and last far longer than light bulbs for the same electricity.",
    },
  ],
  stories: [
    {
      title: "Choosing a different material from everyone else",
      body: "According to the Nobel Foundation, Nakamura chose gallium nitride instead of zinc selenide, which others considered more promising.",
    },
    {
      title: "A Nobel Prize born in a company",
      body: "The Nobel Foundation writes that Nakamura did the research that led to the prize at Nichia Chemicals, a company in Tokushima. He received his doctorate in 1994, after the blue LED.",
      imageAlt:
        "Small LEDs glowing blue inside a looped tube, against a dark blue background",
      imageCaption:
        "Blue LEDs (made with semiconductors such as gallium nitride)",
    },
    {
      title: "Blue light on discs, too",
      body: "The three also invented the blue laser. According to the Nobel Foundation, blue light can store four times as much information in the same area as infrared light. This is the technology of the Blu-ray Disc.",
    },
  ],
  impact: {
    lead: "The blue LED changed the world’s lighting. The Nobel Foundation gives figures on how electricity is used.",
    items: [
      {
        label: "Luminous efficiency",
        value: "16 for a light bulb, over 300 for an LED (lumens per watt)",
        note: "The most recent record for LEDs is just over 300 lumens per watt. An ordinary light bulb gives 16, and a fluorescent lamp close to 70.",
      },
      {
        label: "Lifetime",
        value: "1,000 hours for a bulb, 100,000 hours for an LED",
        note: "An incandescent bulb lasts about 1,000 hours and a fluorescent lamp about 10,000 hours, while an LED can last 100,000 hours.",
      },
      {
        label: "The world’s electricity",
        value: "About a quarter is used for lighting",
        note: "About a quarter of the world’s electricity is used for lighting, and efficient LEDs help to save it. They are also said to bring light that runs on little electricity to the more than 1.5 billion people who are not reached by electricity grids.",
      },
    ],
    moneyNote:
      "We did not find any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only the published figures on efficiency and hours.",
  },
};
