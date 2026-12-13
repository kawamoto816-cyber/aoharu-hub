import type { NobelEn } from "./types";

// フランソワーズ・バレシヌシの英語版。日本語のページ（laureates/barresinoussi.ts）の訳。新しい事実は足していない。

export const BARRESINOUSSI_EN: NobelEn = {
  tagline:
    "A French scientist who, with Montagnier, found HIV, the virus that causes AIDS. As a child she could watch tiny insects for hours.",
  data: [
    ["Born", "30 July 1947, Paris, France"],
    ["Prize", "Nobel Prize in Physiology or Medicine 2008 (one quarter each with Montagnier)"],
    ["Affiliation at the time", "Institut Pasteur (Paris, France)"],
    ["Education", "1966 baccalauréat; University of Paris (natural sciences); doctorate, University of Paris"],
    ["Career", "Institut Pasteur; US National Institutes of Health; from 1992 head of a retrovirus unit at the Institut Pasteur"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "In the early 1980s a new disease in which the immune system stops working (AIDS) became a concern. Some patients had swollen lymph glands, but the cause was unknown.",
    },
    {
      title: "How she thought about it",
      body: "In 1983 Barré-Sinoussi and Montagnier found a new retrovirus in patients. Retroviruses can build their genes into a cell’s DNA. The virus was later named HIV (human immunodeficiency virus).",
    },
    {
      title: "How it was confirmed",
      body: "HIV was found to attack lymphocytes, immune cells, and to cause AIDS. The Nobel Foundation says the discovery was crucial in greatly improving treatment for people with AIDS.",
    },
  ],
  stories: [
    {
      title: "Tiny insects",
      body: "On holidays in the countryside she watched animals and plants; even the smallest insects could hold her attention for hours.",
    },
    {
      title: "A lab volunteer",
      body: "As a student, after many labs turned her down, she volunteered in one and became absorbed in research.",
    },
    {
      title: "Adding cells",
      body: "When cells in an experiment were dying, she added new cells to keep the culture going, which let the virus be grown.",
    },
  ],
  impact: {
    lead: "The discovery of HIV was a key step toward better AIDS treatment. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Discovery of HIV",
        value: "1983",
        note: "She found a new retrovirus in patients.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
