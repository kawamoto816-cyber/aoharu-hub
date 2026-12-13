import type { NobelEn } from "./types";

// ポール・フローリーの英語版。日本語のページ（laureates/flory.ts）の訳。新しい事実は足していない。

export const FLORY_EN: NobelEn = {
  tagline:
    "A chemist who clarified what shape the large, long chain-like molecules (polymers) that make up plastics and other materials take when dissolved in a liquid.",
  data: [
    ["Born", "19 June 1910, Sterling, Illinois, United States"],
    ["Died", "8 September 1985, Big Sur, California, United States"],
    ["Prize", "Nobel Prize in Chemistry 1974 (sole laureate)"],
    ["Affiliation at the time", "Stanford University (United States)"],
    [
      "Education",
      "1931: graduated from Manchester College (Indiana); 1934: doctorate, Ohio State University",
    ],
    [
      "Career",
      "1934: DuPont research laboratory; 1937: University of Cincinnati; 1943–48: Goodyear research laboratory; 1948: Professor, Cornell University; 1961: Professor, Stanford University",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Plastics are made of polymers: very large molecules, like long chains, in which many small molecules are linked together. When a polymer is dissolved in a liquid, what shape does the chain take?",
    },
    {
      title: "How he thought about it",
      body: "In the mid-1930s Flory found that a polymer dissolved in a liquid stretches out and spreads a little because of the forces acting between the polymer’s particles and the liquid. When the temperature is lowered, the polymer contracts.",
    },
    {
      title: "How it was confirmed",
      body: "Flory showed that there is a temperature at which those forces exactly balance. At that temperature the polymer’s length is about the same as when it is not dissolved. He also determined constants that summarise the properties of polymer solutions.",
    },
  ],
  stories: [
    {
      title: "The way into chemistry",
      body: "At Manchester College he met his chemistry teacher, Mr Hall, and became interested in chemistry. At Ohio State University he took his doctorate with research on light and chemistry.",
    },
    {
      title: "At the laboratory that produced nylon",
      body: "After his doctorate he began research on polymers at DuPont’s laboratory under Carothers, the inventor of nylon.",
    },
    {
      title: "From industry to university",
      body: "After many years of research in company laboratories, in 1948 he was invited to Cornell University by Debye, a future Nobel laureate. From 1961 he taught at Stanford University.",
    },
  ],
  impact: {
    lead: "Understanding how polymers behave in liquids became a foundation of the science of polymers such as plastics. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Research on polymers",
        value: "From the mid-1930s",
        note: "He showed that a dissolved polymer has about the same length as when undissolved at the temperature where the forces balance.",
      },
      {
        label: "Stanford University",
        value: "From 1961",
        note: "He continued his research and teaching as a professor of chemistry.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
