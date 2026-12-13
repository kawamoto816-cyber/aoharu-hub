import type { NobelEn } from "./types";

// ジョン・ポラニーの英語版。日本語のページ（laureates/polanyi.ts）の訳。新しい事実は足していない。

export const POLANYI_EN: NobelEn = {
  tagline:
    "A chemist who studied the instant of a reaction by measuring the very faint infrared light given off by newly formed molecules.",
  data: [
    ["Born", "23 January 1929, Berlin, Germany"],
    ["Prize", "Nobel Prize in Chemistry 1986 (one third each with Herschbach and Lee)"],
    ["Affiliation at the time", "University of Toronto (Canada)"],
    ["Education", "Educated in England. 1949: graduated from the University of Manchester; 1952: doctorate from the same university"],
    ["Career", "1952–54: National Research Council laboratories, Ottawa, Canada; 1954–56: Princeton University; from 1956: University of Toronto (professor 1962)"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "In a chemical reaction, molecules collide and new molecules form. But exactly what happens at the moment of collision was not known in detail.",
    },
    {
      title: "How he thought about it",
      body: "In the late 1950s Polanyi focused on the fact that newly formed molecules give off extra energy as very faint infrared light. Measuring this light shows what energy states the molecules are in, so the course of the reaction can be studied.",
    },
    {
      title: "How it was confirmed",
      body: "A new field called “reaction dynamics,” which studies the instant when a reaction happens, was born. The Nobel Foundation’s announcement says it helps in understanding the chemistry of burning and of the atmosphere.",
    },
  ],
  stories: [
    {
      title: "Educated in England",
      body: "From 1933 he was educated in England, graduating from the University of Manchester in 1949 and earning a doctorate in 1952.",
    },
    {
      title: "Research in Canada and the US",
      body: "He did research at the National Research Council laboratories in Ottawa (1952–54) and at Princeton University in the United States (1954–56).",
    },
    {
      title: "A film about reactions",
      body: "In 1970 he made a film explaining how reactions work.",
    },
  ],
  impact: {
    lead: "Methods for studying the instant of reaction greatly advanced understanding of chemical reactions. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Measuring infrared light",
        value: "Late 1950s",
        note: "He studied reactions by measuring the faint infrared light given off by the molecules formed.",
      },
      {
        label: "University of Toronto",
        value: "From 1956",
        note: "He did research at the University of Toronto and received the title of University Professor in 1974.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
