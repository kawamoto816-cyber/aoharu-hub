import type { NobelEn } from "./types";

// ジョセフ・ゴールドスタインの英語版。日本語のページ（laureates/goldstein.ts）の訳。新しい事実は足していない。

export const GOLDSTEIN_EN: NobelEn = {
  tagline:
    "A physician-scientist who, together with Brown, found the LDL receptor, a discovery that became the basis of medicines that lower cholesterol.",
  data: [
    ["Born", "18 April 1940, Sumter, South Carolina, United States"],
    ["Prize", "Nobel Prize in Physiology or Medicine 1985 (one half each with Brown)"],
    ["Affiliation at the time", "University of Texas Southwestern Medical Center (Dallas, United States)"],
    ["Education", "1962: Washington and Lee University (chemistry); 1966: medical degree, University of Texas Southwestern Medical School"],
    ["Career", "1968–70: US National Institutes of Health (under Nirenberg); 1970–72: University of Washington (Seattle); from 1972: University of Texas (professor 1976)"],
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
      title: "Bridge partners",
      body: "At the National Institutes of Health he and Brown became keen players of the card game bridge. He said their bridge partnership was also a test of their research partnership.",
    },
    {
      title: "A question born from patients",
      body: "In 1968–70, caring for patients with extremely high inherited cholesterol, he became curious about the condition.",
    },
    {
      title: "His teacher’s offer",
      body: "Encouraged by Seldin, a teacher at his medical school, he was told he would be given a faculty post if he studied genetics and came back to Dallas.",
    },
  ],
  impact: {
    lead: "The discovery of the LDL receptor opened the way to treatments that lower blood cholesterol. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Discovery of the LDL receptor",
        value: "1973",
        note: "With Brown he found the receptor through which cells take in cholesterol.",
      },
      {
        label: "The basis for statins",
        value: "Medicines that lower cholesterol",
        note: "The discovery became the basis for medicines that lower blood cholesterol (statins).",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
