import type { NobelEn } from "./types";

// マイケル・ブラウンの英語版。日本語のページ（laureates/mbrown.ts）の訳。新しい事実は足していない。

export const MBROWN_EN: NobelEn = {
  tagline:
    "A physician-scientist who, together with Goldstein, found the doorway (the LDL receptor) through which cells take in cholesterol.",
  data: [
    ["Born", "13 April 1941, Brooklyn, New York, United States"],
    ["Prize", "Nobel Prize in Physiology or Medicine 1985 (one half each with Goldstein)"],
    ["Affiliation at the time", "University of Texas Southwestern Medical Center (Dallas, United States)"],
    ["Education", "1962: University of Pennsylvania (chemistry); 1966: medical degree from the same university"],
    ["Career", "1966–68: Massachusetts General Hospital; 1968–71: US National Institutes of Health; from 1971: University of Texas (professor 1976)"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Cholesterol is needed by the body, but too much in the blood can narrow blood vessels. In the blood, cholesterol is carried on particles called LDL. How do cells take in LDL and keep the amount of cholesterol in balance?",
    },
    {
      title: "How they thought about it",
      body: "In 1973 Brown and Goldstein found “receptors” on the surface of cells that catch LDL and take it in. When there is plenty of cholesterol, cells make fewer receptors and also make less cholesterol themselves.",
    },
    {
      title: "How it was confirmed",
      body: "They found that an inherited condition in which cholesterol in the blood becomes high (familial hypercholesterolemia) is caused by a lack of working receptors. This discovery became the basis for medicines that lower blood cholesterol (statins).",
    },
  ],
  stories: [
    {
      title: "Amateur radio at 13",
      body: "At 13 he got an amateur radio license, which began a lifelong interest in science.",
    },
    {
      title: "Editing the student newspaper",
      body: "At the University of Pennsylvania he spent much of his time on the student newspaper and also served as its editor-in-chief.",
    },
    {
      title: "A friend met at the hospital",
      body: "While working at a hospital in 1966–68 he met Goldstein, a fellow intern, and their friendship led to a long collaboration.",
    },
  ],
  impact: {
    lead: "The discovery of the LDL receptor opened the way to treatments that lower blood cholesterol. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Discovery of the LDL receptor",
        value: "1973",
        note: "With Goldstein he found the receptor on the cell surface that takes in LDL.",
      },
      {
        label: "Collaboration with Goldstein",
        value: "From 1972",
        note: "In Dallas he formally began his collaboration with Goldstein.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
