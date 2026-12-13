import type { NobelEn } from "./types";

// アーノ・ペンジアスの英語版。日本語のページ（laureates/penzias.ts）の訳。新しい事実は足していない。

export const PENZIAS_EN: NobelEn = {
  tagline:
    "Together with Robert Wilson, he found microwaves arriving from every direction in space, thought to be a remnant of the Big Bang.",
  data: [
    ["Born", "26 April 1933, Munich, Germany"],
    ["Died", "22 January 2024"],
    ["Prize", "Nobel Prize in Physics 1978 (one quarter each with Wilson)"],
    [
      "Affiliation at the time",
      "Bell Laboratories (Holmdel, New Jersey, United States)",
    ],
    [
      "Education",
      "City College of New York; from 1956 graduate school at Columbia University (doctoral thesis under Townes)",
    ],
    ["Career", "From 1961: Bell Laboratories (1981: Vice President of Research)"],
    ["Lived in", "From 1940: New York, United States"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Radio waves arriving from space (cosmic radiation) were thought to become weaker as the wavelength became shorter.",
    },
    {
      title: "How they thought about it",
      body: "In 1964 Penzias and Wilson noticed that microwaves with a wavelength of about 7 cm were stronger than expected. At first they thought it was a measurement error.",
    },
    {
      title: "How it was confirmed",
      body: "But the strong microwaves were real. They are thought to be a remnant of the beginning of the universe (the Big Bang).",
    },
  ],
  stories: [
    {
      title: "Discovering physics at university",
      body: "When he entered university he first studied chemical engineering, but switched to physics during his first year.",
    },
    {
      title: "Meant to be short, it lasted 37 years",
      body: "In 1961 he joined Bell Laboratories intending to stay only a short while, but he ended up working there for about 37 years.",
    },
    {
      title: "Under Townes",
      body: "At Columbia University he wrote his doctoral thesis under Charles Townes, who later won a Nobel Prize.",
    },
  ],
  impact: {
    lead: "The discovery of the cosmic microwave background radiation became a major clue for thinking about the beginning of the universe. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Cosmic microwave background radiation",
        value: "1964",
        note: "He found that microwaves with a wavelength of about 7 cm were stronger than expected.",
      },
      {
        label: "Bell Laboratories",
        value: "From 1961",
        note: "He did research at Bell Laboratories and later came to oversee its research.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
