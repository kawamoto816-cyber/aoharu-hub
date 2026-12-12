import type { NobelEn } from "./types";

// カール・コリの英語版。日本語のページ（laureates/ccori.ts）の訳。新しい事実は足していない。

export const CCORI_EN: NobelEn = {
  tagline:
    "Working side by side with his wife Gerty, he studied how the body uses and stores sugar as energy. The circulation of sugar between muscle and liver is called the “Cori cycle.”",
  photoAlt: "Black-and-white photograph of a white-haired man seated at a table",
  photoCaption: "Carl Cori (1972)",
  data: [
    ["Born", "5 December 1896, Prague (now Czech Republic)"],
    ["Died", "20 October 1984"],
    [
      "Prize",
      "Nobel Prize in Physiology or Medicine 1947 (one quarter each with his wife, Gerty Cori)",
    ],
    [
      "Affiliation at the time",
      "Washington University (St. Louis, United States)",
    ],
    ["Education", "German University of Prague (medicine; M.D. 1920)"],
    [
      "Career",
      "1922: a research institute in Buffalo, United States; 1931: Professor of Pharmacology, Washington University, later Professor of Biochemistry; finally Harvard University",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "The body uses the sugar it takes from food as energy, or stores it in the form of “glycogen.” By what course do these changes take place?",
    },
    {
      title: "How they thought about it",
      body: "In 1929 Carl and Gerty set out the “Cori cycle.” The lactic acid formed when muscles are used is turned into glycogen in the liver, and the glucose formed from it is taken up again by the muscle cells.",
    },
    {
      title: "How it was confirmed",
      body: "In 1936 they isolated the substance formed when glycogen is broken down (glucose-1-phosphate, the “Cori ester”). In 1938–1939 they identified the enzyme that starts the breakdown, and using that reaction they also succeeded in making glycogen in a test tube.",
    },
  ],
  stories: [
    {
      title: "He married a fellow student",
      body: "In 1920, the year he graduated, he married Gerty Radnitz, who had been his fellow student at the university in Prague. From their student days they did almost all their research together.",
    },
    {
      title: "Growing up at a marine station",
      body: "His father was director of the Marine Biological Station in Trieste, and he spent his childhood in Trieste. His grandfather was Professor of Physics at the University of Prague.",
    },
    {
      title: "To the United States",
      body: "In 1922 the couple moved to Buffalo in the United States, and in 1928 they became American citizens.",
    },
  ],
  impact: {
    lead: "Learning how sugar is used and stored in the body advanced the understanding of the body’s energy system. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Cori cycle",
        value: "1929",
        note: "They showed how lactic acid, glycogen and glucose circulate between muscle and liver.",
      },
      {
        label: "Making glycogen in a test tube",
        value: "1938–1939",
        note: "They identified the enzyme that starts the breakdown and made glycogen with that reaction.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
