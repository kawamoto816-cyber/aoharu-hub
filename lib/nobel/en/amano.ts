import type { NobelEn } from "./types";

// 天野浩の英語版。日本語のページ（laureates/amano.ts）の訳。新しい事実は足していない。

export const AMANO_EN: NobelEn = {
  tagline:
    "At Nagoya University he took on the blue LED together with his teacher Isamu Akasaki. They got past two barriers, growing high-quality crystals and making a p-type layer, and presented a diode that shone blue in 1992.",
  data: [
    ["Born", "11 September 1960, Hamamatsu"],
    [
      "Prize",
      "Nobel Prize in Physics 2014 (shared with Isamu Akasaki and Shuji Nakamura, one third each)",
    ],
    ["Affiliation at the time", "Nagoya University"],
    [
      "University",
      "Studied electrical engineering at Nagoya University. Doctorate from Nagoya University, 1989",
    ],
    [
      "Where he worked",
      "Professor at Meijo University (2002), later Nagoya University",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Red, green and blue light together make white light. The red LED was invented at the end of the 1950s, and red and green LEDs had existed for nearly half a century. But the blue LED alone could not be made for 30 years. Without blue, LEDs cannot produce white light.",
    },
    {
      title: "How he thought about it",
      body: "An LED is a stack of an “n-type” layer, which has extra electrons, and a “p-type” layer, which lacks them. When electrons meet the holes left by missing electrons in the middle, light is emitted. Gallium nitride was suited to producing blue light, but growing good crystals of it, and making a p-type layer, were thought to be almost impossible. At Nagoya University, Amano took on this material together with his teacher Isamu Akasaki. In 1986 they succeeded in making high-quality crystals by first laying a layer of aluminium nitride on a sapphire substrate and then growing gallium nitride on top of it.",
    },
    {
      title: "How it was confirmed",
      body: "At the end of the 1980s the two also made a breakthrough with the p-type layer. By chance they noticed that the material glowed more strongly while they were looking at it in an electron microscope, and realized that the electron beam was making the p-type layer work better. In 1992 they presented the first diode that shone bright blue. White LEDs came from blue LEDs, giving lamps that are far brighter and last far longer than light bulbs for the same electricity.",
    },
  ],
  stories: [
    {
      title: "A result that came before his doctorate",
      body: "The high-quality crystals were achieved in 1986. Amano received his doctorate from Nagoya University three years later, in 1989.",
    },
    {
      title: "A glow noticed by chance",
      body: "The clue to the p-type layer came by accident: when they looked at the material in an electron microscope, it was glowing more strongly than usual. Shuji Nakamura later explained that the electron beam had been removing the hydrogen that was getting in the way.",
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
