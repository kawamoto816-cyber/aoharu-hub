import type { NobelEn } from "./types";

// 田中耕一の英語版。日本語のページ（laureates/tanaka.ts）の訳。新しい事実は足していない。

export const TANAKA_EN: NobelEn = {
  tagline:
    "A company engineer who made it possible to measure fragile proteins by their mass without breaking them. This Nobel Prize came not from a research institute but from product development at a maker of measuring instruments.",
  data: [
    ["Born", "3 August 1959, Toyama"],
    [
      "Prize",
      "Nobel Prize in Chemistry 2002 (half shared with Fenn; the other half to Wüthrich)",
    ],
    ["Affiliation at the time", "Shimadzu Corporation, Kyoto"],
    [
      "Discovery",
      "February 1985: a five-person team at Shimadzu succeeded in ionizing proteins without breaking them",
    ],
    [
      "Presentation",
      "Presented at a conference in 1987; paper published the following year, 1988",
    ],
    [
      "Instrument",
      "The LAMS-50K mass spectrometer (released 1988), later recognized as an IEEE Milestone",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Mass spectrometry measures the mass of a substance one molecule at a time: the molecules are turned into electrically charged particles (ions) and sent flying, and their mass is found from the time they take to arrive. But large molecules such as proteins broke apart when people tried to ionize them, so they could not be measured intact.",
    },
    {
      title: "How he thought about it",
      body: "Tanaka and his colleagues devised a way of mixing an additive into the sample and shining a laser on it. According to Shimadzu, they used a mixture of fine cobalt powder and glycerol. The additive takes up the laser’s energy, so the large molecules fly out as ions without breaking (soft laser desorption ionization).",
    },
    {
      title: "How it was confirmed",
      body: "In February 1985 they succeeded in ionizing proteins without breaking them. The work was presented at a conference in 1987 and published as a paper in 1988. The Nobel Foundation notes that this method became the basis of today’s analytical technique called MALDI, which is used in developing medicines, diagnosing malaria, detecting cancer early and testing food safety, among other things.",
    },
  ],
  stories: [
    {
      title: "A Nobel Prize for a company engineer",
      body: "The Nobel Foundation introduces Tanaka as a “young Japanese engineer” at Shimadzu. At the time of the prize his position in the company was assistant manager in the analytical instruments division. The discovery came not from a university laboratory but from the place where products are developed.",
    },
    {
      title: "A team of five",
      body: "According to Shimadzu, development of the instrument began in October 1984, with five people including Tanaka. The resulting mass spectrometer, the LAMS-50K, went on sale in 1988 and is regarded as the world’s first product to use soft laser desorption.",
    },
    {
      title: "A quarter of the prize",
      body: "Half of the 2002 Chemistry prize was for methods of measuring the mass of biological macromolecules (Tanaka and Fenn of the United States), and the other half for a method of determining the three-dimensional structure of molecules (Wüthrich of Switzerland). Fenn presented a different method (electrospray) in the same year, 1988.",
    },
  ],
  impact: {
    lead: "The method of Tanaka and his colleagues became the basis of today’s technique called MALDI. The Nobel Foundation explains that it is used in developing medicines, diagnosing disease and testing food safety. At Shimadzu, where the discovery was made, mass spectrometers are still treated as a priority product.",
    imageAlt:
      "A white four-storey building and gate with a sign reading “Shimadzu Corporation” in Japanese",
    imageCaption: "Shimadzu Corporation headquarters (Kyoto, 2006)",
    items: [
      {
        label: "Sales of the company where the discovery was made",
        value:
          "539.0 billion yen (fiscal year ended March 2025, whole company)",
        note: "Shimadzu’s consolidated net sales were 539,047 million yen. Its annual securities report positions mass spectrometry systems as a “priority model” in the analytical and measuring instruments business. Sales of mass spectrometers alone could not be found in what we were able to read.",
      },
    ],
    moneyNote:
      "This figure is the sales of the whole company, not an amount produced by the discovery alone. We did not find any official source showing the economic effect of the discovery itself. Because this laureate is living, no portrait or income is shown.",
  },
};
