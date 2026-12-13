import type { NobelEn } from "./types";

// ランディ・シェクマンの英語版。日本語のページ（laureates/schekman.ts）の訳。新しい事実は足していない。

export const SCHEKMAN_EN: NobelEn = {
  tagline:
    "An American scientist who used yeast to find genes for vesicle traffic. As a child a microscope showed him the tiny creatures in pond water.",
  data: [
    ["Born", "30 December 1948, St. Paul, Minnesota, United States"],
    ["Prize", "Nobel Prize in Physiology or Medicine 2013 (one third each with Rothman and Südhof)"],
    ["Affiliation at the time", "University of California, Berkeley and Howard Hughes Medical Institute (United States)"],
    ["Education", "UCLA; a year at the University of Edinburgh; 1975 doctorate, Stanford University"],
    ["Career", "UC San Diego; from 1976 UC Berkeley"],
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
      title: "Life in pond water",
      body: "Looking at creek pond water through a toy microscope, he was amazed at the many tiny creatures in a single drop.",
    },
    {
      title: "A science fair",
      body: "He watched paramecia and rotifers for hours and presented his observations at a science fair.",
    },
    {
      title: "Baseball on the radio",
      body: "He listened to Dodgers games on the radio every day, and after a science fair was interviewed on TV by their famous announcer.",
    },
  ],
  impact: {
    lead: "Discovering how vesicle traffic works deepened understanding of how cells function. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Transport genes",
        value: "1970s",
        note: "He studied yeast with broken transport and found genes for vesicle traffic.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
