import type { NobelEn } from "./types";

// アルフレッド・カストレルの英語版。日本語のページ（laureates/kastler.ts）の訳。新しい事実は足していない。

export const KASTLER_EN: NobelEn = {
  tagline:
    "A French physicist who devised a way of using light to “pump” the electrons in atoms up to higher energy levels (optical pumping).",
  data: [
    [
      "Born",
      "3 May 1902, Guebwiller (Alsace; then Germany, now France)",
    ],
    ["Died", "7 January 1984"],
    ["Prize", "Nobel Prize in Physics 1966 (sole laureate)"],
    [
      "Affiliation at the time",
      "École Normale Supérieure (Paris)",
    ],
    ["Education", "1921: entered the École Normale Supérieure"],
    [
      "Career",
      "Secondary-school teacher; 1938: Professor, University of Bordeaux; from 1941: École Normale Supérieure, Paris",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "The electrons in atoms and molecules are at fixed energy levels. When they move from one level to another, they emit or absorb light of a fixed frequency.",
    },
    {
      title: "How he thought about it",
      body: "In 1950 Kastler proposed that electromagnetic waves such as light could be used to “pump” electrons up to particular higher levels and return them to particular lower levels. This method is called “optical pumping.”",
    },
    {
      title: "How it was confirmed",
      body: "From 1951 he refined the method in Paris together with Brossel. It made it possible to measure energy levels precisely, and it also became very important for the development of the laser.",
    },
  ],
  stories: [
    {
      title: "Thanks to his mathematics teachers",
      body: "His mathematics teachers at the lycée in Colmar first awakened his interest in science.",
    },
    {
      title: "His wife’s support",
      body: "His wife, Élise, whom he married in 1924, worked as a history teacher so that her husband could devote all his free time to research.",
    },
    {
      title: "Light knows no borders",
      body: "In 1962 he received the first Mees Medal, engraved with the words that light crosses all boundaries.",
    },
  ],
  impact: {
    lead: "He opened a way of examining the energy levels of atoms precisely with light. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "The idea of optical pumping",
        value: "1950",
        note: "He proposed pumping electrons up to particular higher levels with light and similar means.",
      },
      {
        label: "Development of the laser",
        value: "Very important",
        note: "It made precise measurement of energy levels possible and was very important for the development of the laser.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
