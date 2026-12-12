import type { NobelEn } from "./types";

// ハロルド・ユーリーの英語版。日本語のページ（laureates/urey.ts）の訳。新しい事実は足していない。

export const UREY_EN: NobelEn = {
  tagline:
    "He discovered “deuterium,” hydrogen twice as heavy as ordinary hydrogen. Later he also studied the temperature of the ancient Earth and the origin of the planets.",
  photoAlt: "Black-and-white portrait photograph of a man",
  photoCaption: "Harold Urey (1934)",
  data: [
    ["Born", "29 April 1893, Walkerton, Indiana, United States"],
    ["Died", "5 January 1981"],
    ["Prize", "Nobel Prize in Chemistry 1934 (sole laureate)"],
    ["Affiliation at the time", "Columbia University"],
    [
      "Education",
      "University of Montana (degree in zoology 1917); University of California (doctorate in chemistry 1923)",
    ],
    [
      "Career",
      "1929: Associate Professor, Columbia University; 1934: Professor; 1945: Professor, University of Chicago",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Elements have relatives of different weight (atomic weight) called “isotopes.” Does hydrogen, the lightest element, also have a heavy relative?",
    },
    {
      title: "How he thought about it",
      body: "Urey calculated how much of the isotopes of hydrogen there should be. Then in 1931 he devised a method of concentrating heavy hydrogen by evaporating liquid hydrogen little by little and separating it (fractional distillation).",
    },
    {
      title: "How it was confirmed",
      body: "In 1932 hydrogen twice as heavy as ordinary hydrogen was obtained from liquid hydrogen. It was named “deuterium.” Water made with deuterium (heavy water) had chemical properties different from those of ordinary water.",
    },
  ],
  stories: [
    {
      title: "From teacher to researcher",
      body: "After leaving high school in 1911, he taught for three years in country schools. He then entered the University of Montana, where he first studied zoology.",
    },
    {
      title: "To Bohr’s institute",
      body: "In 1924 he spent a year doing research at Bohr’s Institute for Theoretical Physics in Copenhagen, Denmark.",
    },
    {
      title: "Research on the Earth and planets",
      body: "Later he worked on a method of measuring the temperature of the ancient Earth, and on using chemistry to study the origin of the planets and the Earth. In 1952 he wrote the book “The Planets.”",
    },
  ],
  impact: {
    lead: "The discovery of deuterium greatly advanced research on isotopes. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Weight of deuterium",
        value: "Twice that of ordinary hydrogen",
        note: "It was obtained from liquid hydrogen in 1932.",
      },
      {
        label: "Separation by electrolysis",
        value: "With Washburn",
        note: "He developed a method of separating the isotopes of hydrogen by electrolysis.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
