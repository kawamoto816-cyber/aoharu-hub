import type { NobelEn } from "./types";

// 白川英樹の英語版。日本語のページ（laureates/shirakawa.ts）の訳。新しい事実は足していない。

export const SHIRAKAWA_EN: NobelEn = {
  tagline:
    "He overturned the common belief that plastics do not conduct electricity, showing that plastics that conduct electricity can be made.",
  photoAlt: "Portrait of Hideki Shirakawa wearing glasses",
  photoCaption: "Hideki Shirakawa (photo: The Japan Academy)",
  data: [
    ["Born", "20 August 1936, Tokyo"],
    ["Died", "24 August 2026 (aged 90)"],
    [
      "Prize",
      "Nobel Prize in Chemistry 2000 (shared with Heeger and MacDiarmid of the United States)",
    ],
    ["Affiliation at the time", "University of Tsukuba"],
    [
      "Discovery",
      "At the end of the 1970s, showed that polymers that conduct electricity can be made",
    ],
    ["Prize money", "SEK 9 million, divided equally among the three"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Plastics are made of polymers, molecules in which the same structure repeats regularly to form a long chain. We have been taught that, unlike metals, they do not conduct electricity. In fact they are used as the insulation around the copper wires in electric cables.",
    },
    {
      title: "How they thought about it",
      body: "At the end of the 1970s Shirakawa, Heeger and MacDiarmid showed that polymers that conduct electricity can be made. There are two conditions. The bonds between the carbon atoms must alternate between single and double. And the polymer must be “doped,” which means removing electrons (oxidation) or adding them (reduction).",
    },
    {
      title: "How it was confirmed",
      body: "The “holes” or extra electrons created by doping can move along the molecular chain, and so the polymer conducts electricity. The Nobel Foundation stated that this discovery led to applications such as anti-static treatment for photographic film, shields that protect computer screens from electromagnetic radiation, “smart” windows that keep out sunlight, light-emitting diodes, solar cells and displays for mobile phones.",
    },
  ],
  stories: [
    {
      title: "Overturning what the textbooks said",
      body: "The Nobel Foundation’s announcement includes the sentence that we have been taught that plastics, unlike metals, do not conduct electricity. Overturning that belief was the reason for the prize.",
    },
    {
      title: "Three people, three equal shares",
      body: "The 2000 Chemistry prize went to Shirakawa and to Alan Heeger and Alan MacDiarmid of the United States. The prize money of SEK 9 million was divided equally among them.",
    },
    {
      title: "Towards molecular electronics",
      body: "The Nobel Foundation said the field would extend into “molecular electronics,” in which individual molecules serve as electronic components.",
    },
  ],
  impact: {
    lead: "Polymers that conduct electricity are used as materials for light, flexible electronic components. The uses listed in the Nobel Foundation’s announcement are still around us today.",
    items: [
      {
        label: "Uses listed by the Nobel Foundation",
        value:
          "Anti-static treatment, electromagnetic shielding, smart windows, light-emitting diodes, solar cells, displays",
        note: "The 2000 announcement explains that anti-static treatment for photographic film and shielding for computer screens were already in use at that time, and that light-emitting diodes and mobile-phone displays were under development.",
      },
    ],
    moneyNote:
      "We did not find any official source that puts a monetary figure on the economic effect of conductive polymers. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
