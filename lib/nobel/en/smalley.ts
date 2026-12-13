import type { NobelEn } from "./types";

// リチャード・スモーリーの英語版。日本語のページ（laureates/smalley.ts）の訳。新しい事実は足していない。

export const SMALLEY_EN: NobelEn = {
  tagline:
    "One of the three who found a soccer-ball-shaped carbon molecule. As a child he took machines apart and fixed them in a basement workshop.",
  data: [
    ["Born", "6 June 1943, Akron, Ohio, United States"],
    ["Died", "28 October 2005, Houston, Texas, United States"],
    ["Prize", "Nobel Prize in Chemistry 1996 (one third each with Curl and Kroto)"],
    ["Affiliation at the time", "Rice University (Houston, United States)"],
    ["Education", "Hope College; 1965: University of Michigan; 1973: doctorate in chemistry, Princeton University"],
    ["Career", "From 1965 a chemical company; 1973: University of Chicago; from 1976: Rice University (professor of chemistry 1981)"],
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
      title: "A basement workshop",
      body: "As a child he made things in the basement workshop at home and learned to take machines apart and fix them.",
    },
    {
      title: "Drafting classes",
      body: "He learned mechanical drawing and kept taking drafting classes through high school.",
    },
    {
      title: "Chemistry in the attic",
      body: "In autumn 1959 he began seriously studying chemistry alone in the attic of his home. He called it the turning point of his life.",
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
        label: "Rice University",
        value: "From 1976",
        note: "He did research at Rice University and served as professor of chemistry and of physics.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
