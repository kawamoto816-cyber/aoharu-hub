import type { NobelEn } from "./types";

// トーマス・スードフの英語版。日本語のページ（laureates/sudhof.ts）の訳。新しい事実は足していない。

export const SUDHOF_EN: NobelEn = {
  tagline:
    "A German-born scientist who revealed how vesicles in nerve cells wait, ready to release signals instantly. He studied the bassoon.",
  data: [
    ["Born", "22 December 1955, Göttingen, Germany"],
    ["Prize", "Nobel Prize in Physiology or Medicine 2013 (one third each with Rothman and Schekman)"],
    ["Affiliation at the time", "Stanford University and Howard Hughes Medical Institute (United States)"],
    ["Education", "Studied in Aachen, Harvard and Göttingen; 1982 doctorate, Max Planck Institute for Biophysical Chemistry"],
    ["Career", "From 1983 UT Southwestern Medical Center; Max Planck Institute, Germany; from 2008 Stanford University"],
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
      title: "From violin to bassoon",
      body: "He gave up the violin, then learned bassoon from the opera house’s solo bassoonist. He says music taught him discipline and creativity.",
    },
    {
      title: "Loving exercise",
      body: "As a teenager he disliked school sports, but later became hooked on regular exercise.",
    },
  ],
  impact: {
    lead: "Discovering how vesicle traffic works deepened understanding of how cells function. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Vesicles on standby",
        value: "1990s",
        note: "He showed how vesicles in nerve cells wait ready to release signals.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
