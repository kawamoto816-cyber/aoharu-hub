import type { NobelEn } from "./types";

// オットー・ディールスの英語版。日本語のページ（laureates/diels.ts）の訳。新しい事実は足していない。

export const DIELS_EN: NobelEn = {
  tagline:
    "Together with Alder, he found a reaction that makes substances with a ring of six carbon atoms from substances with two double bonds (dienes). The reaction also proved useful in making plastics and synthetic rubber.",
  photoAlt: "Black-and-white portrait photograph of a man wearing round glasses",
  photoCaption: "Otto Diels (1948)",
  data: [
    ["Born", "23 January 1876, Hamburg, Germany"],
    ["Died", "7 March 1954"],
    ["Prize", "Nobel Prize in Chemistry 1950 (with Alder; one half)"],
    ["Affiliation at the time", "Kiel University (Germany)"],
    [
      "Education",
      "University of Berlin (chemistry under Emil Fischer; graduated 1899)",
    ],
    [
      "Career",
      "1906: Professor, University of Berlin; 1916: Director of the Institute of Chemistry, Kiel University (until 1945)",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "“Dienes” are substances made of carbon and hydrogen that have two double bonds. Is there an easy way to make, from such substances, compounds with complicated structures like those found in nature?",
    },
    {
      title: "How he thought about it",
      body: "In 1928 Diels, together with Alder, found that when a diene reacts with another substance, a substance with a ring of six carbon atoms is formed. The reaction went forward without harsh conditions.",
    },
    {
      title: "How it was confirmed",
      body: "It turned out that this “diene synthesis” can make many of the complicated substances found in nature and modified versions of them. It also became very important in the chemical industry, where it was used as one of the steps in making plastics and synthetic rubber.",
    },
  ],
  stories: [
    {
      title: "A textbook that ran to 15 editions",
      body: "The introductory textbook of organic chemistry he wrote in 1907 went up to a 15th edition.",
    },
    {
      title: "Studying cholesterol with selenium",
      body: "In 1927 he devised a method of removing hydrogen by using the substance selenium. With this method he studied cholesterol and other compounds and obtained a substance that forms the skeleton of the steroids.",
    },
    {
      title: "A lover of mountaineering",
      body: "His pleasures were reading, music and travel, and as a young man he loved mountaineering.",
    },
  ],
  impact: {
    lead: "He found a reaction that makes rings of carbon easily, and it came to be used in the chemical industry too. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Discovery of the diene synthesis",
        value: "1928",
        note: "With Alder, he found a reaction that makes substances with a ring of six carbons from dienes.",
      },
      {
        label: "Where it was used",
        value: "Plastics and synthetic rubber",
        note: "In the chemical industry it became one of the steps in making plastics and synthetic rubber.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
