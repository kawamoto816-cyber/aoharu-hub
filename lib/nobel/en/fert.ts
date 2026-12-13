import type { NobelEn } from "./types";

// アルベール・フェールの英語版。日本語のページ（laureates/fert.ts）の訳。新しい事実は足していない。

export const FERT_EN: NobelEn = {
  tagline:
    "A French physicist who discovered “giant magnetoresistance,” where stacked thin magnetic layers change resistance greatly with tiny magnetic changes. He played rugby from age 14.",
  data: [
    ["Born", "7 March 1938, Carcassonne, France"],
    ["Prize", "Nobel Prize in Physics 2007 (one half each with Grünberg)"],
    ["Affiliation at the time", "Université Paris-Sud and CNRS/Thales joint unit (Orsay, France)"],
    ["Education", "From 1957 École Normale Supérieure, Paris; 1970 doctorate"],
    ["Career", "University of Leeds, UK; Université Paris-Sud (professor from 1976); from 1995 CNRS/Thales joint unit"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Hard disks store information as the directions of tiny magnets. To fit lots of information on a small disk, very weak magnetic changes had to be read.",
    },
    {
      title: "How he thought about it",
      body: "In 1988 Fert and Grünberg each independently discovered that when magnetic and metal layers only a few atoms thick are stacked, a tiny magnetic change produces a big change in electrical resistance (giant magnetoresistance, GMR).",
    },
    {
      title: "How it was confirmed",
      body: "In 1997 read-out heads using GMR appeared, and hard disks became much smaller. The Nobel Foundation’s announcement says they are used in laptops and music players, and calls GMR one of the first applications of nanotechnology.",
    },
  ],
  stories: [
    {
      title: "Rugby",
      body: "He began rugby at 14 and was proud to make his school team.",
    },
    {
      title: "Making a film",
      body: "As a student he wrote a film script and made a short film.",
    },
    {
      title: "Talk as long as you like",
      body: "At a 1988 conference, interest in his results was so great that the chair told him to keep talking as long as he liked.",
    },
  ],
  impact: {
    lead: "The discovery of giant magnetoresistance greatly advanced technology for storing information compactly. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Giant magnetoresistance (GMR)",
        value: "1988",
        note: "Stacked thin layers showed big resistance changes from tiny magnetic changes.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
