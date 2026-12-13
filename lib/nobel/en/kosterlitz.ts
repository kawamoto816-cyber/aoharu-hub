import type { NobelEn } from "./types";

// マイケル・コスターリッツの英語版。日本語のページ（laureates/kosterlitz.ts）の訳。新しい事実は足していない。

export const KOSTERLITZ_EN: NobelEn = {
  tagline:
    "A British-born physicist who, with Thouless, showed a new kind of phase transition in thin layers. At university he fell in love with rock climbing.",
  data: [
    ["Born", "22 June 1943, Aberdeen, United Kingdom"],
    ["Prize", "Nobel Prize in Physics 2016 (one quarter each with Haldane)"],
    ["Affiliation at the time", "Brown University (United States)"],
    ["Education", "1961–65 University of Cambridge (natural sciences); 1969 doctorate, University of Oxford"],
    ["Career", "Turin, Italy; from 1970 University of Birmingham; 1973–74 Cornell; from 1982 Brown University"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Superconductivity and superfluidity were thought impossible in very thin layers. Also, some strange behaviors of matter changed not gradually but in “steps.”",
    },
    {
      title: "How he thought about it",
      body: "In the early 1970s Kosterlitz and Thouless showed that superconductivity can occur in thin layers at low temperature, and how it disappears as temperature rises. In the 1980s Thouless explained why conductance changes in whole-number steps, and Haldane explained chains of tiny magnets, using the mathematics of “topology.”",
    },
    {
      title: "How it was confirmed",
      body: "Topology is mathematics for properties that change only in steps, not gradually. The Nobel Foundation’s announcement says the work raises hopes for new electronics, superconductors and future quantum computers.",
    },
  ],
  stories: [
    {
      title: "Colors that look the same",
      body: "In school chemistry, test tubes that looked different to classmates looked the same to him, and he learned he was red-green colour blind.",
    },
    {
      title: "Rock climbing",
      body: "At university he discovered rock climbing and went to the mountains with a club on weekends.",
    },
  ],
  impact: {
    lead: "Thinking about matter with topology greatly expanded research on new materials. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Phase transitions in thin layers",
        value: "Early 1970s",
        note: "He showed superconductivity can occur in thin layers at low temperature.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
