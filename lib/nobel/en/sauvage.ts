import type { NobelEn } from "./types";

// ジャン＝ピエール・ソヴァージュの英語版。日本語のページ（laureates/sauvage.ts）の訳。新しい事実は足していない。

export const SAUVAGE_EN: NobelEn = {
  tagline:
    "A French chemist who linked two ring-shaped molecules like a chain, taking the first step toward molecular machines.",
  data: [
    ["Born", "21 October 1944, Paris, France"],
    ["Prize", "Nobel Prize in Chemistry 2016 (one third each with Stoddart and Feringa)"],
    ["Affiliation at the time", "University of Strasbourg (France)"],
    ["Education", "1967 Strasbourg chemical engineering school; 1971 doctorate, University of Strasbourg (under Lehn)"],
    ["Career", "University of Oxford; CNRS (founded his own group in 1980); professor, University of Strasbourg"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Machines are made of parts that rotate and slide. Can parts that move like that be made at the scale of molecules?",
    },
    {
      title: "How he thought about it",
      body: "In 1983 Sauvage linked two ring-shaped molecules like a chain (a catenane). In 1991 Stoddart threaded a ring onto a thin axle and showed it could move along it (a rotaxane). In 1999 Feringa made the first molecular motor, with a molecular blade spinning continually in one direction.",
    },
    {
      title: "How it was confirmed",
      body: "Feringa’s group used molecular motors to rotate a glass cylinder 10,000 times larger and designed a nanocar. The Nobel Foundation’s announcement says molecular machines will most likely be used in new materials, sensors and energy storage.",
    },
  ],
  stories: [
    {
      title: "Sharing a classroom",
      body: "In Tunisia, where he lived as a child, French and Tunisian children studied in the same classes.",
    },
    {
      title: "Months in America",
      body: "In 1951 he spent several months in the US, going to the movies and playing with neighborhood children.",
    },
    {
      title: "Leaf pigments",
      body: "As a teenager he liked studying the green pigment chlorophyll extracted from plants.",
    },
  ],
  impact: {
    lead: "Molecular machines opened a new world in chemistry. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Catenane",
        value: "1983",
        note: "He linked two ring-shaped molecules like a chain.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
