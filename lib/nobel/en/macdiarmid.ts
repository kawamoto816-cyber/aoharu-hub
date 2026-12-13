import type { NobelEn } from "./types";

// アラン・マクダイアミッドの英語版。日本語のページ（laureates/macdiarmid.ts）の訳。新しい事実は足していない。

export const MACDIARMID_EN: NobelEn = {
  tagline:
    "A New Zealand-born chemist who, with Hideki Shirakawa and Heeger, created plastics that conduct electricity. As a teenager he delivered milk by bicycle.",
  data: [
    ["Born", "14 April 1927, Masterton, New Zealand"],
    ["Died", "7 February 2007, Drexel Hill, Pennsylvania, United States"],
    ["Prize", "Nobel Prize in Chemistry 2000 (one third each with Shirakawa and Heeger)"],
    ["Affiliation at the time", "University of Pennsylvania (United States)"],
    ["Education", "Victoria University College, Wellington (bachelor’s and master’s); from 1950 doctorate at the University of Wisconsin, US; University of Cambridge, UK"],
    ["Career", "University of St Andrews; then 45 years of research at the University of Pennsylvania"],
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
      title: "Milk in the morning, papers after school",
      body: "As a teenager he delivered milk by bicycle before school and newspapers after school.",
    },
    {
      title: "A 1000-fold mistake",
      body: "In Hideki Shirakawa’s lab a student made the catalyst 1000 times too strong, producing a silvery film of polyacetylene. This led to the research on conductive polymers.",
    },
    {
      title: "A chemistry book",
      body: "As a child he borrowed a children’s chemistry book for over a year and read it again and again.",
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
