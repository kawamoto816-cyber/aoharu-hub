import type { NobelEn } from "./types";

// ロベルト・フーバーの英語版。日本語のページ（laureates/huber.ts）の訳。新しい事実は足していない。

export const HUBER_EN: NobelEn = {
  tagline:
    "A master at studying protein shapes with crystals and X-rays. With Michel and Deisenhofer he revealed the shape of the photosynthetic reaction centre.",
  data: [
    ["Born", "20 February 1937, Munich, Germany"],
    ["Prize", "Nobel Prize in Chemistry 1988 (one third each with Michel and Deisenhofer)"],
    ["Affiliation at the time", "Max Planck Institute of Biochemistry (Martinsried, Germany)"],
    ["Education", "1956: school-leaving exam at the Karls-Gymnasium, Munich; chemistry at the Technical University of Munich (diploma 1960)"],
    ["Career", "From 1971: one of the directors of the Max Planck Institute of Biochemistry; from 1976: professor at the Technical University of Munich"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Photosynthesis turns the energy of sunlight into chemical energy that living things can use, and is the source of almost all food. At its heart are proteins embedded in cell membranes, but membrane proteins are hard to crystallize, so their shape was unknown.",
    },
    {
      title: "How they thought about it",
      body: "From 1982 to 1985, Michel, Deisenhofer and Huber shone X-rays on crystals of the reaction centre of a purple bacterium and determined the positions of the atoms in the protein one by one.",
    },
    {
      title: "How it was confirmed",
      body: "In this way the position of every atom in the reaction-centre protein of photosynthesis was revealed. The Nobel Foundation’s announcement says the result gives clues to other membrane proteins, such as ion pumps and those involved in nerve signals.",
    },
  ],
  stories: [
    {
      title: "Teaching himself chemistry",
      body: "At the gymnasium he taught himself chemistry from textbooks. He also enjoyed athletics and skiing.",
    },
    {
      title: "Amazed by crystals",
      body: "In university research he studied crystals of an insect hormone and, with a simple experiment, learned its weight and the features of its shape. This showed him the power of crystallography.",
    },
    {
      title: "Protein research",
      body: "From 1970 he studied a certain protein, which became a model for research on protein shapes.",
    },
  ],
  impact: {
    lead: "Knowing the shape of the photosynthetic reaction centre greatly advanced research on membrane proteins. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "3D structure of the reaction centre",
        value: "1982–1985",
        note: "With Michel and Deisenhofer he determined the shape of the reaction-centre protein.",
      },
      {
        label: "Max Planck Institute of Biochemistry",
        value: "From 1971",
        note: "As one of its directors, he led research on protein shapes.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
