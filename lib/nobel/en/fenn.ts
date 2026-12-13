import type { NobelEn } from "./types";

// ジョン・フェンの英語版。日本語のページ（laureates/fenn.ts）の訳。新しい事実は足していない。

export const FENN_EN: NobelEn = {
  tagline:
    "A chemist whose “electrospray,” which sprays a liquid as a fine mist, made it possible to weigh proteins without breaking them. He shared the prize year with Koichi Tanaka.",
  data: [
    ["Born", "15 June 1917, New York, United States"],
    ["Died", "10 December 2010, Richmond, Virginia, United States"],
    ["Prize", "Nobel Prize in Chemistry 2002 (one quarter each with Koichi Tanaka)"],
    ["Affiliation at the time", "Virginia Commonwealth University (United States)"],
    ["Education", "1937: Berea College; doctorate, Yale University"],
    ["Career", "Chemical companies; research at Princeton University and elsewhere; at the time of the prize, Virginia Commonwealth University"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "In mass spectrometry, which weighs molecules one by one, molecules are turned into electrically charged particles (ions) and sent flying. But large molecules such as proteins broke apart when people tried to ionize them.",
    },
    {
      title: "How he thought about it",
      body: "In 1988 Fenn showed that spraying a liquid containing the sample as a mist in an electric field forms tiny charged droplets, and the ions stay in gas form after the water evaporates (electrospray).",
    },
    {
      title: "How it was confirmed",
      body: "This made it possible to weigh large biological molecules without breaking them. Half of the 2002 chemistry prize was shared by Fenn and Koichi Tanaka, and the other half went to Wüthrich, who developed a method to determine molecules’ 3D shape.",
    },
  ],
  stories: [
    {
      title: "A 20-volume encyclopedia",
      body: "From about age eight he read a 20-volume children’s encyclopedia, which became a “well worn magic carpet.”",
    },
    {
      title: "A professor’s joke",
      body: "His graduate professor was said to “run for cover” if asked to hold a light or a tool, leaving experiments to the students.",
    },
  ],
  impact: {
    lead: "Weighing molecules without breaking them became an important tool for protein research. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Electrospray",
        value: "1988",
        note: "He showed how to ionize large molecules by spraying a liquid as a fine mist.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
