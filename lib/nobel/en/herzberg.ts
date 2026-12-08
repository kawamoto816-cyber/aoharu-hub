import type { NobelEn } from "./types";

// ヘルツベルクの英語版。日本語のページ（laureates/herzberg.ts）の訳。新しい事実は足していない。

export const HERZBERG_EN: NobelEn = {
  tagline:
    "By studying the light that molecules absorb (their spectra), he revealed the structures of many “free radicals,” fragments that react with other molecules almost at once.",
  data: [
    ["Born", "25 December 1904, Hamburg, Germany"],
    ["Died", "3 March 1999"],
    ["Prize", "Nobel Prize in Chemistry 1971 (sole laureate)"],
    ["Affiliation at the time", "National Research Council of Canada, Ottawa"],
    [
      "Education",
      "Doctorate in physics from the Darmstadt Institute of Technology, 1928",
    ],
    [
      "Career",
      "University of Saskatchewan, Canada (1935); Yerkes Observatory, University of Chicago (1945–1948); National Research Council of Canada (from 1948)",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "The world is made of molecules, which are groups of atoms. In a chemical reaction, molecules break into smaller fragments called free radicals, which quickly join other fragments to form new molecules.",
    },
    {
      title: "How he thought about it",
      body: "Molecules absorb light of fixed wavelengths. Combining these spectra with quantum-mechanical calculations reveals what shape a molecule has.",
    },
    {
      title: "How it was confirmed",
      body: "Herzberg developed this method, and in the 1950s and 1960s he determined the structures of a very large number of free radicals, including methyl and methylene, which are hard to study in other ways.",
    },
  ],
  stories: [
    {
      title: "Born on Christmas Day",
      body: "He was born in Hamburg, Germany, on 25 December 1904, Christmas Day.",
    },
    {
      title: "Under Franck and Born",
      body: "From 1928 to 1930 he did research at the University of Göttingen under Franck and Born. In 1935 he left Germany and moved to the University of Saskatchewan in Canada.",
    },
    {
      title: "Finding molecules in space, too",
      body: "Using spectroscopy, he also identified molecules in planetary atmospheres, in comets and in interstellar space.",
    },
  ],
  impact: {
    lead: "He used light to study the shapes of molecules and revealed what free radicals look like. Only what the sources say is listed here.",
    items: [
      {
        label: "Free radicals",
        value: "1950s–1960s",
        note: "Determined the structures of a very large number of free radicals.",
      },
      {
        label: "Molecules in space",
        value: "Planets, comets, interstellar space",
        note: "Identified molecules in space through spectroscopy.",
      },
    ],
    moneyNote:
      "We did not find any official source that puts a monetary figure on the economic effect of molecular spectroscopy. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
