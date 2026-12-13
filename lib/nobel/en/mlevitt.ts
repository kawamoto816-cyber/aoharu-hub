import type { NobelEn } from "./types";

// マイケル・レヴィットの英語版。日本語のページ（laureates/mlevitt.ts）の訳。新しい事実は足していない。

export const MLEVITT_EN: NobelEn = {
  tagline:
    "A South African-born scientist who, with Warshel, computed large molecules such as proteins.",
  data: [
    ["Born", "9 May 1947, Pretoria, South Africa"],
    ["Prize", "Nobel Prize in Chemistry 2013 (one third each with Karplus and Warshel)"],
    ["Affiliation at the time", "Stanford University School of Medicine (United States)"],
    ["Education", "1964–67 King’s College London; 1971 doctorate, University of Cambridge"],
    ["Career", "Weizmann Institute; MRC Laboratory of Molecular Biology, Cambridge; Salk Institute; from 1987 Stanford University"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Chemists once built molecular models from plastic balls and sticks; now they use computers. But doing everything with quantum calculations only worked for small molecules.",
    },
    {
      title: "How he thought about it",
      body: "In the 1970s Karplus, Levitt and Warshel created methods that calculate the large, slow-moving parts of a molecule with Newton’s classical physics and only the key parts where bonds change with quantum physics.",
    },
    {
      title: "How it was confirmed",
      body: "The Nobel Foundation’s announcement says the methods are used to simulate how drugs bind their target proteins, catalysts that clean exhaust, and photosynthesis in green leaves.",
    },
  ],
  stories: [
    {
      title: "First snow",
      body: "In 1964 in London he watched the Winter Olympics on TV, never having seen TV or snow before.",
    },
    {
      title: "A machine that plays chess",
      body: "In 1960 he was impressed to hear computers could play chess.",
    },
    {
      title: "As if in a spacecraft",
      body: "A joke with Warshel that simulations would work best in a weightless spacecraft led to simulating molecules “as if they were in a spacecraft.”",
    },
  ],
  impact: {
    lead: "Computing molecules became as important a tool as experiments in chemistry. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Multiscale models",
        value: "1970s",
        note: "They created methods combining classical and quantum physics to compute molecules.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
