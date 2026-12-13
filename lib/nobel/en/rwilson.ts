import type { NobelEn } from "./types";

// ロバート・ウィルソンの英語版。日本語のページ（laureates/rwilson.ts）の訳。新しい事実は足していない。

export const RWILSON_EN: NobelEn = {
  tagline:
    "A boy who loved fixing radios and televisions, he found, together with Penzias, microwaves thought to be a remnant of the beginning of the universe.",
  data: [
    ["Born", "10 January 1936, Houston, Texas, United States"],
    ["Prize", "Nobel Prize in Physics 1978 (one quarter each with Penzias)"],
    [
      "Affiliation at the time",
      "Bell Laboratories (Holmdel, New Jersey, United States)",
    ],
    [
      "Education",
      "1957: graduated from Rice University (physics); 1962: doctorate, California Institute of Technology",
    ],
    [
      "Career",
      "1962–63: California Institute of Technology; from 1963: Bell Laboratories (head of the Radio Physics Research Department from 1976)",
    ],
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
      title: "The boy who fixed radios",
      body: "He took piano lessons and played trombone in his high school marching band. He loved fixing radios and, later, televisions, and he built his own audio equipment.",
    },
    {
      title: "Into radio astronomy",
      body: "At the California Institute of Technology he came across radio astronomy and took part in mapping radio waves from the Milky Way.",
    },
    {
      title: "Working with Penzias",
      body: "In 1963 he joined Bell Laboratories and began research together with Penzias.",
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
        value: "From 1963",
        note: "He did research at Bell Laboratories and headed the Radio Physics Research Department from 1976.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
