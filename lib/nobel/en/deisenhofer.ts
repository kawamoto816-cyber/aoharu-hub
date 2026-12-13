import type { NobelEn } from "./types";

// ヨハン・ダイゼンホーファーの英語版。日本語のページ（laureates/deisenhofer.ts）の訳。新しい事実は足していない。

export const DEISENHOFER_EN: NobelEn = {
  tagline:
    "Using X-rays and computers, he revealed the shape of the photosynthetic reaction-centre protein at the level of atoms.",
  data: [
    ["Born", "30 September 1943, Zusamaltheim, Germany"],
    ["Prize", "Nobel Prize in Chemistry 1988 (one third each with Michel and Huber)"],
    ["Affiliation at the time", "University of Texas Southwestern Medical Center (Dallas, United States)"],
    ["Education", "1963: school-leaving exam at the Holbein Gymnasium, Augsburg; from 1965 physics at the Technical University of Munich; 1974: doctorate"],
    ["Career", "From 1971: Max Planck Institute of Biochemistry (Huber’s group); from March 1988: professor at the University of Texas Southwestern Medical Center"],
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
      title: "Starting from an astronomy book",
      body: "A popular astronomy book by Fred Hoyle got him interested in astronomy, and in 1965 he chose to study physics.",
    },
    {
      title: "In love with computers",
      body: "At the institute in Martinsried he enjoyed writing computer programs for studying crystal structures.",
    },
    {
      title: "Sparked by a seminar",
      body: "In 1982, after hearing a seminar by Michel, he joined the reaction-centre project.",
    },
  ],
  impact: {
    lead: "Knowing the shape of the photosynthetic reaction centre greatly advanced research on membrane proteins. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "3D structure of the reaction centre",
        value: "1982–1985",
        note: "Using X-rays, he determined the positions of the atoms in the reaction-centre protein.",
      },
      {
        label: "Research in the US",
        value: "From 1988",
        note: "He became a professor at the University of Texas Southwestern Medical Center.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
