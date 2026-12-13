import type { NobelEn } from "./types";

// ベンジャミン・リストの英語版。日本語のページ（laureates/blist.ts）の訳。新しい事実は足していない。

export const BLIST_EN: NobelEn = {
  tagline:
    "A German chemist who developed “organocatalysis,” using small organic molecules as catalysts. At eleven he decided to become a chemist.",
  data: [
    ["Born", "11 January 1968, Frankfurt, Germany"],
    ["Prize", "Nobel Prize in Chemistry 2021 (one half each with MacMillan)"],
    ["Affiliation at the time", "Max Planck Institute for Coal Research (Germany)"],
    ["Education", "1993 Free University of Berlin (chemistry); 1997 doctorate, Goethe University Frankfurt"],
    ["Career", "From 1997 Scripps Research, US; from 2003 Max Planck Institute for Coal Research (director two years later)"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "A catalyst speeds up a chemical reaction without being used up. Until then chemists thought there were only two kinds of catalysts: metals and enzymes.",
    },
    {
      title: "How he thought about it",
      body: "In 2000 List and MacMillan independently developed a third kind: catalysts made of small organic molecules (organocatalysis). These catalysts can make just one of two mirror-image forms.",
    },
    {
      title: "How it was confirmed",
      body: "The Nobel Foundation’s announcement says organocatalysts are cheap and environmentally friendly, and are used in drug research and in making light-capturing molecules for solar cells.",
    },
  ],
  stories: [
    {
      title: "A decision at eleven",
      body: "At eleven he decided to become a chemist, believing chemists could explain everything because they study the smallest parts of matter.",
    },
    {
      title: "Not everything can be explained",
      body: "Later he concluded that not everything can be explained, even by science.",
    },
    {
      title: "A 1999 discovery",
      body: "In 1999 he found reactions in which the amino acid proline acts as a catalyst.",
    },
  ],
  impact: {
    lead: "Organocatalysis added a new tool to chemistry. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Organocatalysis",
        value: "2000",
        note: "He developed a way to use small organic molecules as catalysts.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
