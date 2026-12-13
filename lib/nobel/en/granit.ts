import type { NobelEn } from "./types";

// ラグナー・グラニトの英語版。日本語のページ（laureates/granit.ts）の訳。新しい事実は足していない。

export const GRANIT_EN: NobelEn = {
  tagline:
    "A Finnish-born physiologist who studied the electrical signals from cells in the retina of the eye and showed that there are three kinds of colour-sensing cells (cones).",
  data: [
    [
      "Born",
      "30 October 1900, Finland (Helsinki according to the “Facts” page; Helsinge parish according to the biographical page)",
    ],
    ["Died", "12 March 1991"],
    ["Prize", "Nobel Prize in Physiology or Medicine 1967 (one third)"],
    [
      "Affiliation at the time",
      "Karolinska Institute (Stockholm, Sweden)",
    ],
    [
      "Education",
      "1919: entered the University of Helsinki; 1927: medical degree",
    ],
    [
      "Career",
      "1935: Professor of Physiology, University of Helsinki; from 1940: Karolinska Institute",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "The retina at the back of the eye contains many light-sensing cells. Light is turned into chemical and electrical signals, which pass along nerves and become the sensation of seeing.",
    },
    {
      title: "How he thought about it",
      body: "Granit used very fine electrodes to study the electrical signals given off by the cells of the retina.",
    },
    {
      title: "How it was confirmed",
      body: "In research from the 1930s to the 1950s he showed that there are several kinds of colour-sensing cells (cones) and that they respond to light of three different wavelengths.",
    },
  ],
  stories: [
    {
      title: "From psychology to physiology",
      body: "In the summer of 1919 he decided to study experimental psychology. On his uncle’s advice he also took a medical degree.",
    },
    {
      title: "Under Sherrington",
      body: "In 1928 he spent half a year in Sherrington’s laboratory in Oxford, United Kingdom.",
    },
    {
      title: "Summers on the island",
      body: "He was born the eldest son of a forester, and even as an adult he spent his summers on the family’s island.",
    },
  ],
  impact: {
    lead: "He clarified how the eye senses colour from the electrical signals of retinal cells. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Three kinds of cone",
        value: "1930s–1950s",
        note: "He showed that colour-sensing cells respond to light of three different wavelengths.",
      },
      {
        label: "Research on how we see",
        value: "About 1920–1947",
        note: "He started from psychology and from the early 1930s studied the eye by electrophysiology.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
