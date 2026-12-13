import type { NobelEn } from "./types";

// バーナード・カッツの英語版。日本語のページ（laureates/katz.ts）の訳。新しい事実は足していない。

export const KATZ_EN: NobelEn = {
  tagline:
    "A British scientist who showed that, where signals pass from nerve to muscle, the signal substance acetylcholine is released in fixed amounts.",
  data: [
    ["Born", "26 March 1911, Leipzig, Germany"],
    ["Died", "20 April 2003"],
    ["Prize", "Nobel Prize in Physiology or Medicine 1970 (one third)"],
    [
      "Affiliation at the time",
      "University College London (United Kingdom)",
    ],
    [
      "Education",
      "1929–1934: medicine at the University of Leipzig; 1938: doctorate, University of London",
    ],
    [
      "Career",
      "From 1935: research under Hill in London; 1939: Sydney, Australia; 1952: Professor of Biophysics, University College London",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "The nerves of humans and animals are made up of many long, extended nerve cells. Signals pass from cell to cell by small electric currents and special substances called “signal substances.” The junctions are called synapses.",
    },
    {
      title: "How he thought about it",
      body: "In the 1950s Katz studied how signals in motor nerves make muscles move, by measuring tiny electrical changes.",
    },
    {
      title: "How it was confirmed",
      body: "For example, he showed that at the synapse the signal substance acetylcholine is released in fixed amounts.",
    },
  ],
  stories: [
    {
      title: "Medicine in Leipzig",
      body: "After studying at the Albert Gymnasium in Leipzig, he studied medicine at the University of Leipzig, and in 1933 won a prize for research in physiology.",
    },
    {
      title: "To Hill in London",
      body: "In February 1935 he left Germany and became a doctoral student under Hill at University College, London.",
    },
    {
      title: "With Eccles in Sydney",
      body: "In 1939 he joined Eccles’s laboratory in Sydney, Australia, and did research on nerve and muscle with Eccles and Kuffler.",
    },
  ],
  impact: {
    lead: "He clarified how signals pass from nerve to muscle. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Acetylcholine",
        value: "In fixed amounts",
        note: "He showed that at the synapse the signal substance acetylcholine is released in fixed amounts.",
      },
      {
        label: "The junction of nerve and muscle",
        value: "Physical and chemical mechanisms",
        note: "He mainly studied the physical and chemical mechanisms by which signals pass from nerve to muscle.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
