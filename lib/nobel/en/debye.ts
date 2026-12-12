import type { NobelEn } from "./types";

// ピーター・デバイの英語版。日本語のページ（laureates/debye.ts）の訳。新しい事実は足していない。

export const DEBYE_EN: NobelEn = {
  tagline:
    "He created a method for finding how electric charge is unevenly distributed in a molecule, and a method for studying the shape of gas molecules with X-rays and electron beams. They became important tools for knowing the shape of molecules.",
  photoAlt: "Black-and-white portrait photograph of a man wearing glasses",
  photoCaption: "Peter Debye (1936)",
  data: [
    ["Born", "24 March 1884, Maastricht, the Netherlands"],
    ["Died", "2 November 1966"],
    ["Prize", "Nobel Prize in Chemistry 1936 (sole laureate)"],
    [
      "Affiliation at the time",
      "Berlin University; Kaiser Wilhelm Institute for Physics (Berlin)",
    ],
    [
      "Education",
      "Aachen Institute of Technology (degree in electrical engineering 1905); University of Munich (doctorate in physics 1908)",
    ],
    [
      "Career",
      "1912: Professor, Utrecht University; 1914: University of Göttingen; 1940: Professor of Chemistry, Cornell University, United States",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Knowing what shape molecules have and how their atoms are arranged is one of the most important tasks of chemistry. But how can the shape of invisible molecules be studied?",
    },
    {
      title: "How he thought about it",
      body: "In 1912 Debye created a method for finding how electric charge (positive and negative) is unevenly distributed in a molecule. The size of this unevenness is called the “dipole moment.” It became an important clue to the shape of molecules.",
    },
    {
      title: "How it was confirmed",
      body: "At that time X-rays were becoming a tool for studying the structure of crystals. Debye also developed a method of directing X-rays or electron beams at gas molecules and working out the shape of the molecules from the way the beams spread (diffraction).",
    },
  ],
  stories: [
    {
      title: "From electrical engineering to physics",
      body: "He first studied electrical engineering at the Aachen Institute of Technology and took his degree in 1905. He then studied physics at the University of Munich and received his doctorate in 1908.",
    },
    {
      title: "At universities in many countries",
      body: "He did research and taught at universities in many countries: Zurich in Switzerland, Utrecht in the Netherlands, Göttingen, Leipzig and Berlin in Germany, and Cornell University in the United States.",
    },
    {
      title: "Editing a journal too",
      body: "From 1915 to 1940 he was editor of the physics journal Physikalische Zeitschrift.",
    },
  ],
  impact: {
    lead: "Debye’s methods became important tools in chemical research for revealing the shape of molecules. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Method for finding the uneven charge in a molecule",
        value: "1912",
        note: "It became important in studying the shape of molecules.",
      },
      {
        label: "Research in the United States",
        value: "From 1940",
        note: "He was Professor of Chemistry at Cornell University.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
