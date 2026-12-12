import type { NobelEn } from "./types";

// ジュリオ・ナッタの英語版。日本語のページ（laureates/natta.ts）の訳。新しい事実は足していない。

export const NATTA_EN: NobelEn = {
  tagline:
    "An Italian chemist who found catalysts that build the long molecular chains of plastics with their units all oriented the same way.",
  data: [
    ["Born", "26 February 1903, Imperia, Italy"],
    ["Died", "2 May 1979"],
    ["Prize", "Nobel Prize in Chemistry 1963 (with Ziegler; one half)"],
    ["Affiliation at the time", "Polytechnic Institute of Milan (Italy)"],
    [
      "Education",
      "Graduated in chemical engineering from the Polytechnic Institute of Milan, 1924",
    ],
    [
      "Career",
      "1933: Professor, University of Pavia; University of Rome; 1936: Polytechnic Institute of Turin; 1938: Professor, Polytechnic Institute of Milan",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Plastics are made of very large molecules in which small molecules are linked together like a long chain.",
    },
    {
      title: "How he thought about it",
      body: "Ziegler devised a method of making these chains with the help of catalysts. Natta developed the method further. According to the biographical page, he began this research in 1953 with the support of an Italian chemical company.",
    },
    {
      title: "How it was confirmed",
      body: "According to the “Facts” page, in 1955 he found catalysts that build the chain so that its units are oriented in a fixed direction. This made it possible to produce rubber-like and textile-like materials. According to the biographical page, production on an industrial scale began in 1957.",
    },
  ],
  stories: [
    {
      title: "Starting with the study of crystals",
      body: "As a young man he studied solid crystals using X-rays and electron beams.",
    },
    {
      title: "Research on synthetic rubber",
      body: "From 1938 he also worked on research into synthetic rubber.",
    },
    {
      title: "More than 700 papers",
      body: "He wrote more than 700 papers, about 500 of them on polymers whose units are oriented in a regular way.",
    },
  ],
  impact: {
    lead: "He opened the way to making polymers with regularly oriented units, leading to new plastics and fibres. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Catalysts that align the units",
        value: "1955",
        note: "It became possible to make rubber-like and textile-like materials.",
      },
      {
        label: "Industrial production",
        value: "1957",
        note: "Polypropylene with regularly oriented units began to be produced in large quantities in factories.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
