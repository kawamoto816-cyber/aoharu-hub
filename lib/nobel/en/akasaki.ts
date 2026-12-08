import type { NobelEn } from "./types";

// 赤崎勇の英語版。日本語のページ（laureates/akasaki.ts）の訳。新しい事実は足していない。

export const AKASAKI_EN: NobelEn = {
  tagline:
    "For 30 years no one could make a blue LED. He stuck with gallium nitride, a material considered too difficult, and together with his student Hiroshi Amano succeeded in making it shine blue.",
  photoAlt: "Portrait of Isamu Akasaki wearing glasses, a suit and a tie",
  photoCaption: "Isamu Akasaki (November 2011)",
  data: [
    ["Born", "30 January 1929, Chiran, Japan"],
    ["Died", "1 April 2021, Nagoya"],
    [
      "Prize",
      "Nobel Prize in Physics 2014 (shared with Hiroshi Amano and Shuji Nakamura, one third each)",
    ],
    ["Affiliation at the time", "Meijo University and Nagoya University"],
    [
      "University",
      "Studied electrical engineering at Kyoto University. Doctorate from Nagoya University, 1964",
    ],
    [
      "Where he worked",
      "Many years at Kobe Kogyo and Matsushita. Professor at Nagoya University (1981), later professor at Meijo University",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Red, green and blue light together make white light. The red LED was invented at the end of the 1950s, and red and green LEDs had existed for nearly half a century. But the blue LED alone could not be made for 30 years. Without blue, LEDs cannot produce white light.",
    },
    {
      title: "How he thought about it",
      body: "An LED is a stack of an “n-type” layer, which has extra electrons, and a “p-type” layer, which lacks them. When electrons meet the holes left by missing electrons in the middle, light is emitted. The colour of the light depends on the semiconductor material. Gallium nitride was suited to producing blue light, but growing good crystals of it, and making a p-type layer, were thought to be almost impossible. At Nagoya University, Akasaki took on this material together with his student Hiroshi Amano. In 1986 they succeeded in making high-quality crystals by first laying a layer of aluminium nitride on a sapphire substrate and then growing gallium nitride on top of it.",
    },
    {
      title: "How it was confirmed",
      body: "At the end of the 1980s the two also made a breakthrough with the p-type layer. By chance they noticed that the material glowed more strongly while they were looking at it in an electron microscope, and realized that the electron beam was making the p-type layer work better. In 1992 they presented the first diode that shone bright blue. Around the same time Shuji Nakamura, at a company in Tokushima, also succeeded in making high-quality crystals and a p-type layer by different methods. White LEDs came from blue LEDs, giving lamps that are far brighter and last far longer than light bulbs for the same electricity.",
    },
  ],
  stories: [
    {
      title: "A material people called impossible",
      body: "According to the Nobel Foundation, making a base on which good gallium nitride crystals could be grown was seen as a hopeless endeavour, and making a p-type layer was considered practically impossible. Akasaki and his colleagues kept choosing this material all the same.",
      imageAlt:
        "Small LEDs glowing blue inside a looped tube, against a dark blue background",
      imageCaption:
        "Blue LEDs (made with semiconductors such as gallium nitride)",
    },
    {
      title: "A glow noticed by chance",
      body: "The clue to the p-type layer came by accident: when they looked at the material in an electron microscope, it was glowing more strongly than usual. Shuji Nakamura later explained that the electron beam had been removing the hydrogen that was getting in the way.",
    },
    {
      title: "From companies to the university",
      body: "After studying electrical engineering at Kyoto University, Akasaki worked for many years at Kobe Kogyo and Matsushita. He received his doctorate from Nagoya University in 1964 and became a professor there in 1981.",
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
