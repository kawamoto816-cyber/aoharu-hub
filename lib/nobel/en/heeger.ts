import type { NobelEn } from "./types";

// アラン・ヒーガーの英語版。日本語のページ（laureates/heeger.ts）の訳。新しい事実は足していない。

export const HEEGER_EN: NobelEn = {
  tagline:
    "A physicist who, with Hideki Shirakawa and MacDiarmid, created plastics that conduct electricity. A small mishearing started the collaboration.",
  data: [
    ["Born", "22 January 1936, Sioux City, Iowa, United States"],
    ["Prize", "Nobel Prize in Chemistry 2000 (one third each with Shirakawa and MacDiarmid)"],
    ["Affiliation at the time", "University of California, Santa Barbara (United States)"],
    ["Education", "University of Nebraska (physics and mathematics); doctorate, University of California, Berkeley"],
    ["Career", "More than twenty years at the University of Pennsylvania; then UC Santa Barbara"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Plastics are made of polymers, molecules in which the same structure repeats regularly to form a long chain. We have been taught that, unlike metals, they do not conduct electricity. In fact they are used as the insulation around the copper wires in electric cables.",
    },
    {
      title: "How he thought about it",
      body: "At the end of the 1970s Shirakawa, Heeger and MacDiarmid showed that polymers that conduct electricity can be made. There are two conditions. The bonds between the carbon atoms must alternate between single and double. And the polymer must be “doped,” which means removing electrons (oxidation) or adding them (reduction).",
    },
    {
      title: "How it was confirmed",
      body: "The “holes” or extra electrons created by doping can move along the molecular chain, and so the polymer conducts electricity. The Nobel Foundation stated that this discovery led to applications such as anti-static treatment for photographic film, shields that protect computer screens from electromagnetic radiation, “smart” windows that keep out sunlight, light-emitting diodes, solar cells and displays for mobile phones.",
    },
  ],
  stories: [
    {
      title: "Starting from a mishearing",
      body: "A chemist misheard the name of a material Heeger mentioned as tin, a metal. The mix-up started their collaboration.",
    },
    {
      title: "Choosing experiments",
      body: "He was advised that he was better suited to experiments than to theory, and he followed that advice.",
    },
  ],
  impact: {
    lead: "Conductive plastics became materials for new electronic parts. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Conductive polymers",
        value: "Late 1970s",
        note: "With Shirakawa and others, he showed that polymers that conduct electricity can be made.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
