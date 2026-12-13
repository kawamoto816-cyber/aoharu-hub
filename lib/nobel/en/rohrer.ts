import type { NobelEn } from "./types";

// ハインリッヒ・ローラーの英語版。日本語のページ（laureates/rohrer.ts）の訳。新しい事実は足していない。

export const ROHRER_EN: NobelEn = {
  tagline:
    "A Swiss physicist who, together with Binnig, built the scanning tunneling microscope that can show individual atoms.",
  data: [
    ["Born", "6 June 1933, Buchs, Switzerland"],
    ["Died", "16 May 2013, Wollerau, Switzerland"],
    ["Prize", "Nobel Prize in Physics 1986 (one quarter each with Binnig)"],
    ["Affiliation at the time", "IBM Zurich Research Laboratory (Rüschlikon, Switzerland)"],
    ["Education", "From 1951 physics at the Swiss Federal Institute of Technology (ETH); doctoral research from 1955"],
    ["Career", "Two years at Rutgers University, United States; from December 1963: IBM Zurich Research Laboratory"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "With a light microscope, things smaller than the wavelength of light (about 4,000 ångströms) cannot be seen clearly. How can we see smaller things, such as atoms and molecules?",
    },
    {
      title: "How they thought about it",
      body: "In 1981 Binnig and Rohrer built a microscope that moves an extremely sharp tip across a surface at a distance of about two atoms. A tiny current flows between the tip and the surface by the “tunnel effect,” and its strength changes greatly with the distance.",
    },
    {
      title: "How it was confirmed",
      body: "By tracing the surface while moving the tip up and down to keep the current constant, the bumps of individual atoms can be seen. The Nobel Foundation’s announcement compares this to reading braille and says it can be used in research on semiconductors, surface chemistry and DNA on surfaces.",
    },
  ],
  stories: [
    {
      title: "Growing up in the countryside",
      body: "He grew up in the countryside near Buchs, between school and farm work. In 1949 he moved to Zurich.",
    },
    {
      title: "Choosing physics at enrollment",
      body: "He was drawn to both classical languages and the natural sciences. He chose physics only when he entered university in 1951.",
    },
    {
      title: "Experiments after midnight",
      body: "For his doctoral research the measuring equipment was very sensitive to vibration, so he did experiments after midnight, when the town was quiet.",
    },
  ],
  impact: {
    lead: "The scanning tunneling microscope made it possible to see individual atoms. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "The scanning tunneling microscope",
        value: "1981",
        note: "He built a microscope that measures tunneling current with a sharp tip and shows individual atoms.",
      },
      {
        label: "Getting rid of vibration",
        value: "Floating a magnet with superconductivity",
        note: "The Nobel Foundation’s announcement says a heavy magnet floating over superconducting lead was used to remove vibration.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
