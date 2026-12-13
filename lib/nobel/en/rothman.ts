import type { NobelEn } from "./types";

// ジェームズ・ロスマンの英語版。日本語のページ（laureates/rothman.ts）の訳。新しい事実は足していない。

export const ROTHMAN_EN: NobelEn = {
  tagline:
    "An American scientist who revealed how vesicles fuse precisely with their target membranes. As a child he launched model rockets.",
  data: [
    ["Born", "3 November 1950, Haverhill, Massachusetts, United States"],
    ["Prize", "Nobel Prize in Physiology or Medicine 2013 (one third each with Schekman and Südhof)"],
    ["Affiliation at the time", "Yale University (United States)"],
    ["Education", "1971 Yale University (physics); 1976 doctorate, Harvard University"],
    ["Career", "MIT; 1978–88 Stanford University; Princeton; Memorial Sloan-Kettering; Columbia; from 2008 Yale University"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Inside cells, substances such as hormones and nerve-signal chemicals are carried in tiny bubbles (vesicles). How vesicles reach the right place at the right time was a mystery.",
    },
    {
      title: "How he thought about it",
      body: "In the 1970s Schekman studied yeast with broken transport and found genes involved in vesicle traffic. In the 1980s and 1990s Rothman showed how vesicles fuse with their target membranes. In the 1990s Südhof showed how, in nerve cells, vesicles are held ready to release signals instantly.",
    },
    {
      title: "How it was confirmed",
      body: "Thus an important transport system inside cells was revealed. The Nobel Foundation presents these as key discoveries for understanding the cell’s transport system.",
    },
  ],
  stories: [
    {
      title: "Model rockets",
      body: "As a child he built electronics and launched model rockets.",
    },
    {
      title: "Teaching himself trigonometry",
      body: "At about 12 he taught himself trigonometry to measure how high his rockets went, and calculus two years later.",
    },
  ],
  impact: {
    lead: "Discovering how vesicle traffic works deepened understanding of how cells function. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Vesicle fusion",
        value: "1980s–90s",
        note: "He revealed how vesicles fuse with their target membranes.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
