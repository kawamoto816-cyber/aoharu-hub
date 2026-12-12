import type { NobelEn } from "./types";

// パーヴェル・チェレンコフの英語版。日本語のページ（laureates/cherenkov.ts）の訳。新しい事実は足していない。

export const CHERENKOV_EN: NobelEn = {
  tagline:
    "He found that blue light appears around a radioactive substance in water. It is light given off when particles travel faster than light does in water, and is called the “Cherenkov effect.”",
  photoAlt: "Black-and-white portrait photograph of a man wearing a tie",
  photoCaption: "Pavel Cherenkov (1958)",
  data: [
    [
      "Born",
      "28 July 1904, Russia (Novaya Chigla according to the “Facts” page; Voronezh region according to the biographical page)",
    ],
    ["Died", "6 January 1990"],
    ["Prize", "Nobel Prize in Physics 1958 (with Frank and Tamm; one third)"],
    ["Affiliation at the time", "Lebedev Physical Institute (Moscow)"],
    [
      "Education",
      "Graduated from the Physico-Mathematical Faculty of Voronezh University, 1928",
    ],
    [
      "Career",
      "1930: Lebedev Physical Institute; 1940: doctorate; 1953: Professor of Experimental Physics",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Light travels more slowly in water and other media than in a vacuum. This means that in water there can be particles that travel faster than light does.",
    },
    {
      title: "How he thought about it",
      body: "In 1934 Cherenkov, working under Vavilov, noticed a bluish light around a radioactive substance placed in water.",
    },
    {
      title: "How it was confirmed",
      body: "In 1937 Tamm and Frank explained this light. When an electrically charged particle moves through water, it disturbs the electrons around it. Normally this does not produce visible light, but when the particle is faster than light in water, light appears like the wake behind a moving ship.",
    },
  ],
  stories: [
    {
      title: "From a farmer’s son to professor",
      body: "His parents were peasants. He graduated from the university in Voronezh, became a researcher, and in 1953 became Professor of Experimental Physics.",
    },
    {
      title: "Carried on a satellite too",
      body: "The “Cherenkov detector,” which uses this effect, came to be widely used as a tool for finding out whether fast particles are present and how fast they are, and was also carried on the satellite Sputnik III.",
    },
    {
      title: "In cosmic-ray research too",
      body: "The Cherenkov effect became very important for later experiments on atomic nuclei and for research on cosmic rays.",
    },
  ],
  impact: {
    lead: "It became the basis of a tool for detecting fast particles and determining their speed. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Discovery of the blue light",
        value: "1934",
        note: "He found a bluish light around a radioactive substance in water.",
      },
      {
        label: "The Cherenkov detector",
        value: "Also on Sputnik III",
        note: "It became a standard tool in atomic research for detecting fast particles and determining their speed.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
