import type { NobelEn } from "./types";

// ピーター・ミッチェルの英語版。日本語のページ（laureates/pmitchell.ts）の訳。新しい事実は足していない。

export const PMITCHELL_EN: NobelEn = {
  tagline:
    "He explained how ATP, the source of energy, is made inside living cells by a flow of hydrogen ions across a membrane. He restored an old house himself and turned it into a laboratory.",
  data: [
    ["Born", "29 September 1920, Mitcham, United Kingdom"],
    ["Died", "10 April 1992, Bodmin, United Kingdom"],
    ["Prize", "Nobel Prize in Chemistry 1978 (sole laureate)"],
    ["Affiliation at the time", "Glynn Research Institute (Bodmin, United Kingdom)"],
    [
      "Education",
      "Jesus College, University of Cambridge; 1951: doctorate (research on how penicillin works)",
    ],
    [
      "Career",
      "1950–55: University of Cambridge; 1955: set up a chemical biology unit at the University of Edinburgh; from 1965: Glynn Research Institute",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "All living things need energy. Plants and animals alike store and carry energy in a molecule called ATP. When ATP gives up one phosphate and becomes ADP, energy is released. But the details of how ATP is made and broken down were not known.",
    },
    {
      title: "How he thought about it",
      body: "In 1961 Mitchell published a new idea: that the basis of this is a flow of electrons and hydrogen ions across the membrane of the mitochondria inside cells.",
    },
    {
      title: "How it was confirmed",
      body: "This flow is caused by the electrical difference between the two sides of the membrane, and the process is regulated by indirect interactions between enzymes. This is the “chemiosmotic theory.”",
    },
  ],
  stories: [
    {
      title: "Starting research at Cambridge",
      body: "He studied biochemistry at the University of Cambridge and began research in 1942. His doctoral thesis was a study of how penicillin works.",
    },
    {
      title: "An old house turned into a laboratory",
      body: "From 1963 to 1965 he restored an old house in Cornwall, England (Glynn House) and made it into a laboratory.",
    },
    {
      title: "With Jennifer Moyle",
      body: "Together with his long-time research colleague Jennifer Moyle, he founded the Glynn Research Institute and carried on chemiosmotic research from 1965.",
    },
  ],
  impact: {
    lead: "The chemiosmotic theory greatly advanced understanding of how living things pass energy along. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Chemiosmotic theory",
        value: "1961",
        note: "He explained ATP through the flow of electrons and hydrogen ions across the mitochondrial membrane.",
      },
      {
        label: "Glynn Research Institute",
        value: "From 1965",
        note: "He made a house he had restored himself into a laboratory and continued his research there.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
