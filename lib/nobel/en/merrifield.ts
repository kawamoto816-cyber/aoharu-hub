import type { NobelEn } from "./types";

// ブルース・メリフィールドの英語版。日本語のページ（laureates/merrifield.ts）の訳。新しい事実は足していない。

export const MERRIFIELD_EN: NobelEn = {
  tagline:
    "By attaching amino acids to solid beads, adding them one at a time and washing, he made it easy to build peptides and proteins.",
  data: [
    ["Born", "15 July 1921, Fort Worth, Texas, United States"],
    ["Died", "14 May 2006, Cresskill, New Jersey, United States"],
    ["Prize", "Nobel Prize in Chemistry 1984 (sole laureate)"],
    ["Affiliation at the time", "Rockefeller University (New York, United States)"],
    ["Education", "1939: graduated from Montebello High School; Pasadena Junior College; University of California, Los Angeles (chemistry; completed graduate school in 1949)"],
    ["Career", "From 1949: Rockefeller Institute for Medical Research (later Rockefeller University); 1984: professor at the same university"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Proteins and peptides are made of amino acids linked like a chain. People can link them one at a time by hand, but removing impurities after each step was hard. If each step succeeds 90% of the time, after 100 steps only 0.003% is left.",
    },
    {
      title: "How he thought about it",
      body: "Having had the idea in 1959, at the start of the 1960s Merrifield devised a way to keep the growing chain attached to solid beads. That way, impurities can be washed away after each link is added.",
    },
    {
      title: "How it was confirmed",
      body: "The method came to be done automatically by machine and greatly changed the chemistry of peptides and proteins. The Nobel Foundation’s announcement says it has helped research on new medicines and gene technology, and is also used to make the building blocks of DNA.",
    },
  ],
  stories: [
    {
      title: "Building his own telescope",
      body: "He became interested in chemistry in high school. He joined the astronomy club, ground a mirror and built a small reflecting telescope.",
    },
    {
      title: "A lesson from a science contest",
      body: "In his last year of high school he came second in a science contest, and said he learned something important about the scientific method.",
    },
    {
      title: "An idea born of need",
      body: "At the Rockefeller Institute, his research on peptides created a need for a way to make them. In 1959 he came up with the idea of making them on a solid.",
    },
  ],
  impact: {
    lead: "The solid-phase method changed the chemistry of peptides and proteins. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Synthesis on a solid",
        value: "Early 1960s",
        note: "He attached the growing chain to a solid so impurities could be washed away after each step.",
      },
      {
        label: "Automatic machines",
        value: "On sale by the time of the prize",
        note: "The Nobel Foundation’s announcement says machines that make peptides automatically had come on the market.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
