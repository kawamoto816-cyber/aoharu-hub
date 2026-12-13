import type { NobelEn } from "./types";

// ニールス・イェルネの英語版。日本語のページ（laureates/jerne.ts）の訳。新しい事実は足していない。

export const JERNE_EN: NobelEn = {
  tagline:
    "An immunologist who put forward three major theories about how antibodies are made and how immunity works.",
  data: [
    ["Born", "23 December 1911, London, United Kingdom"],
    ["Died", "7 October 1994, Castillon-du-Gard, France"],
    ["Prize", "Nobel Prize in Physiology or Medicine 1984 (one third each with Köhler and Milstein)"],
    ["Affiliation at the time", "Basel Institute for Immunology (Switzerland)"],
    ["Education", "1928: baccalaureate in Rotterdam; physics at Leiden University; medicine at the University of Copenhagen (thesis 1951)"],
    ["Career", "1943–56: Danish State Serum Institute; 1956–62: World Health Organization (WHO); 1969–80: Director of the Basel Institute for Immunology"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "The body has “antibodies” that stick to things that enter from outside (antigens) and stop them working. The body can make millions of kinds of antibodies, but each cell makes only one kind. How are antibodies made, and how does immunity work?",
    },
    {
      title: "How he thought about it",
      body: "In 1955 Jerne proposed that many kinds of antibodies are already made before birth, and that an incoming antigen selects the antibody that fits it best. In 1971 he proposed that lymphocytes learn to recognize the body’s own substances in the thymus.",
    },
    {
      title: "How it was confirmed",
      body: "In 1974 Jerne put forward the “network theory”: antibodies also stick to one another and are held in balance, and when an antigen enters, that balance is upset and an immune reaction starts.",
    },
  ],
  stories: [
    {
      title: "Studying in Rotterdam",
      body: "In 1928 he obtained his baccalaureate (the qualification for entering university) in Rotterdam, the Netherlands.",
    },
    {
      title: "From physics to medicine",
      body: "After studying physics for two years at Leiden University, he decided to study medicine at the University of Copenhagen.",
    },
    {
      title: "The 1955 paper",
      body: "His 1955 paper on the “natural selection theory” of how antibodies form was the first of the research that led to the prize.",
    },
  ],
  impact: {
    lead: "Theories of how immunity works and the method for making monoclonal antibodies greatly changed medical research and diagnosis. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Three theories",
        value: "1955, 1971, 1974",
        note: "He proposed theories of how antibodies form, how lymphocytes learn, and the network among antibodies.",
      },
      {
        label: "Basel Institute for Immunology",
        value: "1969–1980",
        note: "He served as director of the institute.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
