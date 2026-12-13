import type { NobelEn } from "./types";

// ハルトムート・ミヒェルの英語版。日本語のページ（laureates/hmichel.ts）の訳。新しい事実は足していない。

export const HMICHEL_EN: NobelEn = {
  tagline:
    "He crystallized a membrane protein, which had been thought very difficult, opening the way to understanding photosynthesis at the level of atoms.",
  data: [
    ["Born", "18 July 1948, Ludwigsburg, West Germany (now Germany)"],
    ["Prize", "Nobel Prize in Chemistry 1988 (one third each with Deisenhofer and Huber)"],
    ["Affiliation at the time", "Max Planck Institute of Biophysics (Frankfurt, Germany)"],
    ["Education", "From 1969 biochemistry at the University of Tübingen (diploma 1974); 1977: doctorate, University of Würzburg"],
    ["Career", "After the Max Planck Institute of Biochemistry in Martinsried and elsewhere, from 1987 department director at the Max Planck Institute of Biophysics"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Photosynthesis turns the energy of sunlight into chemical energy that living things can use, and is the source of almost all food. At its heart are proteins embedded in cell membranes, but membrane proteins are hard to crystallize, so their shape was unknown.",
    },
    {
      title: "How they thought about it",
      body: "In 1982 Michel succeeded in turning the reaction-centre protein of a purple bacterium into clean crystals. He then studied its shape with X-rays together with Deisenhofer and Huber.",
    },
    {
      title: "How it was confirmed",
      body: "In this way the position of every atom in the reaction-centre protein of photosynthesis was revealed. The Nobel Foundation’s announcement says the result gives clues to other membrane proteins, such as ion pumps and those involved in nerve signals.",
    },
  ],
  stories: [
    {
      title: "A child who played outdoors",
      body: "As a child he played outside with neighborhood children and explored the fields.",
    },
    {
      title: "Two to four books a week",
      body: "At 11 he joined the town library and read two to four books a week.",
    },
    {
      title: "Crystals of membrane proteins",
      body: "After 1977 he became convinced that membrane proteins could be crystallized, and in April 1979 he made the first real three-dimensional crystals.",
    },
  ],
  impact: {
    lead: "Knowing the shape of the photosynthetic reaction centre greatly advanced research on membrane proteins. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Crystals of the reaction centre",
        value: "1982",
        note: "He crystallized the photosynthetic reaction-centre protein of a purple bacterium.",
      },
      {
        label: "Crystallizing membrane proteins",
        value: "Toward other proteins",
        note: "The Nobel Foundation’s announcement says this crystallization method opened the way to research on other membrane proteins.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
