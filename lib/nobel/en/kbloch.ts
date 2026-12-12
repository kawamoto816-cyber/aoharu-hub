import type { NobelEn } from "./types";

// コンラート・ブロッホの英語版。日本語のページ（laureates/kbloch.ts）の訳。新しい事実は足していない。

export const KBLOCH_EN: NobelEn = {
  tagline:
    "A German-born biochemist who spent nearly twenty years investigating how cholesterol is made in the body.",
  data: [
    ["Born", "21 January 1912, Neisse (then Germany, now Nysa, Poland)"],
    ["Died", "15 October 2000"],
    [
      "Prize",
      "Nobel Prize in Physiology or Medicine 1964 (with Lynen; one half)",
    ],
    ["Affiliation at the time", "Harvard University (United States)"],
    [
      "Education",
      "1934: degree in chemistry, Technical University of Munich; 1938: completed his doctoral research at Columbia University",
    ],
    [
      "Career",
      "1946: University of Chicago; 1950: Professor at the same university; 1954: Professor of Biochemistry, Harvard University",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Cholesterol is an important component of the body’s cells and is involved in various processes in the body. How, then, is it made in the body?",
    },
    {
      title: "How he thought about it",
      body: "In 1942 Bloch, together with Rittenberg, began research on how cholesterol is made in living organisms. This research continued for nearly twenty years.",
    },
    {
      title: "How it was confirmed",
      body: "Bloch and Lynen, each with their colleagues, showed that acetic acid is an important building material of cholesterol and that cholesterol is made through a great many reaction steps.",
    },
  ],
  stories: [
    {
      title: "Fischer’s lectures",
      body: "He studied chemistry in Munich and said that he owed his interest in organic chemistry largely to the lectures of Hans Fischer.",
    },
    {
      title: "To America",
      body: "He finished his studies in Munich in 1934, crossed to the United States in 1936 and began research at Columbia University.",
    },
    {
      title: "A year in Zurich",
      body: "In 1953 he spent a very fruitful year at the Federal Institute of Technology in Zurich, Switzerland.",
    },
  ],
  impact: {
    lead: "Knowing how cholesterol is made helps in understanding disease. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Understanding heart disease and other illnesses",
        value: "How cholesterol is made",
        note: "It became important knowledge for understanding illnesses such as heart disease, in which changes in the making of cholesterol play a part.",
      },
      {
        label: "Research on cholesterol",
        value: "About 20 years from 1942",
        note: "He began it with Rittenberg and continued for nearly twenty years.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
