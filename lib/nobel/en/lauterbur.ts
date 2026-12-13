import type { NobelEn } from "./types";

// ポール・ラウターバーの英語版。日本語のページ（laureates/lauterbur.ts）の訳。新しい事実は足していない。

export const LAUTERBUR_EN: NobelEn = {
  tagline:
    "A chemist who showed how to make images from nuclear magnetic resonance signals by varying field strength by position. As a teenager he raised caterpillars into butterflies and moths.",
  data: [
    ["Born", "6 May 1929, Sidney, Ohio, United States"],
    ["Died", "27 March 2007, Urbana, Illinois, United States"],
    ["Prize", "Nobel Prize in Physiology or Medicine 2003 (one half each with Mansfield)"],
    ["Affiliation at the time", "University of Illinois (Urbana, United States)"],
    ["Education", "Case Institute of Technology (chemistry); graduate study at the University of Pittsburgh"],
    ["Career", "Mellon Institute; State University of New York at Stony Brook; from 1985 University of Illinois"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Hydrogen nuclei behave like tiny compass needles in a strong magnet. When knocked over by radio waves, they give off weak signals as they return (nuclear magnetic resonance, shown in 1946).",
    },
    {
      title: "How he thought about it",
      body: "In the early 1970s Lauterbur showed that giving the magnetic field a variation in strength by position (a gradient) makes it possible to build two-dimensional images from the signals. Mansfield developed ways to analyze these signals quickly and turn them into images.",
    },
    {
      title: "How it was confirmed",
      body: "About ten years later, MRI (magnetic resonance imaging) began to be used in hospitals. The Nobel Foundation’s announcement says it is used to examine the brain and spinal cord, assess how far cancer has spread and plan surgery, with about 60 million exams performed in 2002.",
    },
  ],
  stories: [
    {
      title: "Beating the chess champions",
      body: "He took up chess in his first year of high school and beat the local champions, who were seniors.",
    },
    {
      title: "Raising caterpillars",
      body: "As a teenager he collected snakes, turtles and caterpillars, raising the caterpillars into butterflies and moths.",
    },
    {
      title: "Science club experiments",
      body: "A teacher let him and his science-club friends do experiments in the school lab.",
    },
  ],
  impact: {
    lead: "MRI became an important way to see inside the body without surgery. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Images from gradients",
        value: "Early 1970s",
        note: "He showed that varying the field strength makes two-dimensional images possible.",
      },
      {
        label: "MRI exams",
        value: "2002",
        note: "About 60 million MRI exams were performed in a year.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
