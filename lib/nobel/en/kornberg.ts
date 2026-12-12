import type { NobelEn } from "./types";

// アーサー・コーンバーグの英語版。日本語のページ（laureates/kornberg.ts）の訳。新しい事実は足していない。

export const KORNBERG_EN: NobelEn = {
  tagline:
    "He isolated from bacteria “DNA polymerase,” the enzyme that makes DNA. This enzyme uses an existing DNA as a template and makes a copy of it.",
  photoAlt:
    "Black-and-white portrait photograph of a man in a white coat and tie, with laboratory equipment visible behind him",
  photoCaption: "Arthur Kornberg (around 1950)",
  data: [
    ["Born", "3 March 1918, New York (Brooklyn), United States"],
    ["Died", "26 October 2007"],
    [
      "Prize",
      "Nobel Prize in Physiology or Medicine 1959 (with Ochoa; one half)",
    ],
    ["Affiliation at the time", "Stanford University (United States)"],
    [
      "Education",
      "1937: City College of New York; 1941: medical degree, University of Rochester",
    ],
    [
      "Career",
      "1942–1953: National Institutes of Health (NIH); 1953: Washington University (St. Louis); 1959: established the Department of Biochemistry at Stanford University",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "DNA and RNA are the substances that carry the hereditary information of living things and determine how the body works. Kornberg was interested in how they are made and which enzymes carry this out.",
    },
    {
      title: "How he thought about it",
      body: "Studying bacteria, in 1956 he succeeded in isolating “DNA polymerase,” the enzyme that acts when DNA is made.",
    },
    {
      title: "How it was confirmed",
      body: "Using an existing DNA molecule as a template, this enzyme links together nucleotides, the building blocks of DNA, to make a copy of that DNA.",
    },
  ],
  stories: [
    {
      title: "Learning under Ochoa",
      body: "In 1946, at New York University, he learned enzyme research under Ochoa, with whom he would later share the Nobel Prize. In 1947 he also studied under Carl Cori in St. Louis.",
    },
    {
      title: "A basis for biotechnology",
      body: "According to the biographical page, such enzymes became the basis for the discovery of recombinant DNA technology and helped set off the great expansion of biotechnology.",
    },
    {
      title: "Tennis and music",
      body: "He enjoyed tennis, travel, music and time with his family. He had three sons.",
    },
  ],
  impact: {
    lead: "Starting from an enzyme, he clarified how DNA is copied from a template. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "DNA polymerase",
        value: "1956",
        note: "He isolated from bacteria the enzyme that makes DNA.",
      },
      {
        label: "Later developments",
        value: "Recombinant DNA",
        note: "Such enzymes became the basis for the discovery of recombinant DNA technology.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
