import type { NobelEn } from "./types";

// ロバート・カールの英語版。日本語のページ（laureates/rcurl.ts）の訳。新しい事実は足していない。

export const RCURL_EN: NobelEn = {
  tagline:
    "One of the three who found “fullerene,” a carbon molecule shaped like a soccer ball. Given a chemistry set at 9, he decided to become a chemist.",
  data: [
    ["Born", "23 August 1933, Alice, Texas, United States"],
    ["Died", "3 July 2022, Houston, Texas, United States"],
    ["Prize", "Nobel Prize in Chemistry 1996 (one third each with Kroto and Smalley)"],
    ["Affiliation at the time", "Rice University (Houston, United States)"],
    ["Education", "Rice University; 1957: doctorate in chemistry, University of California, Berkeley"],
    ["Career", "Research at Harvard University; from 1958: Rice University (professor 1967)"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Substances made only of carbon include diamond and graphite (pencil lead). Are there other forms?",
    },
    {
      title: "How they thought about it",
      body: "In 1985 Curl, Kroto and Smalley carried out 11 days of experiments at Rice University. They turned graphite into carbon gas with a laser and found that as it condensed, many structures with 60 or 70 carbon atoms formed.",
    },
    {
      title: "How it was confirmed",
      body: "The most common, with 60 carbon atoms, was a hollow ball like a soccer ball, made of 12 pentagons and 20 hexagons. It was named “fullerene” after the architect Buckminster Fuller. The Nobel Foundation’s announcement says research on new materials, catalysts and more is under way.",
    },
  ],
  stories: [
    {
      title: "A chemistry set at nine",
      body: "At nine he was given a chemistry set, and within a week decided to become a chemist.",
    },
    {
      title: "A special high school project",
      body: "His high school teacher let him build a device that cleans the air as a special project.",
    },
    {
      title: "Research at Rice",
      body: "From 1958 he continued research and teaching at Rice University in his home state of Texas.",
    },
  ],
  impact: {
    lead: "The discovery of fullerenes opened the chemistry of a new form of carbon. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Fullerene",
        value: "1985",
        note: "He found a soccer-ball-shaped molecule made of 60 carbon atoms.",
      },
      {
        label: "Eleven days of experiments",
        value: "1985",
        note: "The Nobel Foundation’s announcement says the experiments took 11 days at Rice University.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
