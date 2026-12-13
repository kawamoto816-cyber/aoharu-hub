import type { NobelEn } from "./types";

// ケファー・ハートラインの英語版。日本語のページ（laureates/hartline.ts）の訳。新しい事実は足していない。

export const HARTLINE_EN: NobelEn = {
  tagline:
    "An American physiologist who showed that when a cell in the eye responds strongly to light, signals from neighbouring cells are suppressed, clarifying how we see differences in brightness (contrast).",
  data: [
    ["Born", "22 December 1903, Bloomsburg, United States"],
    ["Died", "17 March 1983"],
    ["Prize", "Nobel Prize in Physiology or Medicine 1967 (one third)"],
    ["Affiliation at the time", "Rockefeller University (United States)"],
    [
      "Education",
      "1923: graduated from Lafayette College; 1927: medical degree, Johns Hopkins University",
    ],
    [
      "Career",
      "From 1931: University of Pennsylvania; 1949: Professor, Johns Hopkins University; 1953: Professor, Rockefeller Institute",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "The retina at the back of the eye contains many light-sensing cells. Chemical and electrical signals are passed along and become the sensation of seeing.",
    },
    {
      title: "How he thought about it",
      body: "From 1931 Hartline began studying the electrical responses of single optic nerve fibres in the eye of the horseshoe crab. Around 1950 he studied how the signals from the eye’s cells are processed within the network of nerve cells.",
    },
    {
      title: "How it was confirmed",
      body: "He showed that when one cell responds strongly to light, the signals from the cells around it are suppressed. This made it easier to understand how we see differences in brightness (contrast).",
    },
  ],
  stories: [
    {
      title: "His father’s influence",
      body: "His father was a professor of biology who was also interested in astronomy and geology. Thanks to his father, he became interested in the natural sciences.",
    },
    {
      title: "His first paper",
      body: "He began research on the advice of his college biology teacher, and his first paper was on the response to light of small land creatures (a kind of woodlouse).",
    },
    {
      title: "Studying in Germany too",
      body: "On a period of study abroad from 1929, he attended Heisenberg’s seminar at the University of Leipzig and Sommerfeld’s lectures at the University of Munich in Germany.",
    },
  ],
  impact: {
    lead: "He showed how cells in the eye suppress one another’s signals so that differences in brightness are seen clearly. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Single nerve fibres",
        value: "From 1931",
        note: "He recorded the electrical responses of single optic nerve fibres.",
      },
      {
        label: "How contrast works",
        value: "Around 1950",
        note: "He showed that when one cell responds, the signals of the cells around it are suppressed.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
