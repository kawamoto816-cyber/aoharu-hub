import type { NobelEn } from "./types";

// ロバート・ロビンソンの英語版。日本語のページ（laureates/robinson.ts）の訳。新しい事実は足していない。

export const ROBINSON_EN: NobelEn = {
  tagline:
    "A chemist who studied the family of substances called “alkaloids,” which plants make. He began with research on plant pigments, and built up difficult substances from simple ones.",
  photoAlt: "Black-and-white portrait photograph of a man in profile",
  photoCaption: "Robert Robinson",
  data: [
    ["Born", "13 September 1886, Rufford, near Chesterfield, United Kingdom"],
    ["Died", "8 February 1975"],
    ["Prize", "Nobel Prize in Chemistry 1947 (sole laureate)"],
    ["Affiliation at the time", "University of Oxford (United Kingdom)"],
    [
      "Education",
      "University of Manchester (graduated 1906; D.Sc. 1910)",
    ],
    [
      "Career",
      "1912: Professor, University of Sydney; 1915: University of Liverpool; 1922: University of Manchester; 1930–1955: Professor, University of Oxford",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Plants make a family of nitrogen-containing substances called “alkaloids.” Many of them act strongly on the human body; quinine is one. How do plants make alkaloids?",
    },
    {
      title: "How he thought about it",
      body: "While studying the structure of plant pigments (anthocyanins), Robinson became interested in alkaloids. He showed that amino acids play an important part in the making of alkaloids in plants.",
    },
    {
      title: "How it was confirmed",
      body: "In 1917 he succeeded in synthesising an alkaloid from three simple molecules. Until then, complicated reactions in many steps had been needed. This achievement was of great significance for chemistry, biology and medicine.",
    },
  ],
  stories: [
    {
      title: "A love of mountaineering",
      body: "As a young man he was a keen mountaineer and climbed in the Alps, the Pyrenees, Norway and New Zealand.",
    },
    {
      title: "A fine chess player",
      body: "He was also a keen chess player, and from 1950 to 1953 was President of the British Chess Federation. Photography and music were hobbies too.",
    },
    {
      title: "A father who invented machines",
      body: "His father ran a firm making surgical dressings and other products, and himself invented machines for making bandages and cardboard boxes.",
    },
  ],
  impact: {
    lead: "Making clear the structure of plant substances and showing how to build them up also led on to research on medicines. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Synthesis of an alkaloid",
        value: "1917",
        note: "He synthesised an alkaloid from three simple molecules.",
      },
      {
        label: "Honorary doctorates",
        value: "More than 20 universities",
        note: "He received honorary doctorates from British and foreign universities.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
