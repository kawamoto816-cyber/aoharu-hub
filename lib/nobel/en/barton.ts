import type { NobelEn } from "./types";

// デレク・バートンの英語版。日本語のページ（laureates/barton.ts）の訳。新しい事実は足していない。

export const BARTON_EN: NobelEn = {
  tagline:
    "A British chemist who studied the “shapes” (conformations) that molecules can freely take, in substances related to the body such as cholesterol, and used them to predict reactions.",
  data: [
    ["Born", "8 September 1918, Gravesend, United Kingdom"],
    ["Died", "16 March 1998"],
    ["Prize", "Nobel Prize in Chemistry 1969 (one half)"],
    ["Affiliation at the time", "Imperial College (London, United Kingdom)"],
    [
      "Education",
      "1940: graduated from Imperial College; 1942: doctorate (organic chemistry)",
    ],
    [
      "Career",
      "1953: Professor, Birkbeck College; 1955: Professor, University of Glasgow; 1957: Professor, Imperial College",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "The structure of a carbon compound is determined by how its atoms are bonded together. But that structure is not completely rigid; it is to some extent flexible.",
    },
    {
      title: "How he thought about it",
      body: "As a result, a molecule can take several different “shapes” (conformations), and how it reacts with other substances changes depending on its shape.",
    },
    {
      title: "How it was confirmed",
      body: "In 1950 Barton showed that molecules such as steroids have shapes they tend to adopt. In the 1950s he studied the shapes of substances related to the body, such as bile acids, sex hormones, cortisone and cholesterol. This was the start of “conformational analysis.”",
    },
  ],
  stories: [
    {
      title: "From a short paper",
      body: "In 1950 he published a short paper on the conformation of the steroid nucleus in the journal Experientia. Conformational analysis began from it.",
    },
    {
      title: "Building on Hassel’s results",
      body: "He drew on results gathered by physical chemists, especially those of Hassel, with whom he shared the prize.",
    },
    {
      title: "Teaching at Harvard",
      body: "In 1949–1950 he was a visiting lecturer in the chemistry of natural products at Harvard University in the United States.",
    },
  ],
  impact: {
    lead: "He opened the way to predicting reactions from the shapes of molecules. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Substances related to the body",
        value: "1950s",
        note: "He studied the shapes of bile acids, sex hormones, cortisone, cholesterol and others.",
      },
      {
        label: "Uses of conformational analysis",
        value: "Planning syntheses, and more",
        note: "It helps in determining the structure of molecules, planning organic syntheses and studying how reactions proceed.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
