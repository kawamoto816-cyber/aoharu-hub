import type { NobelEn } from "./types";

// ヴァルター・ネルンストの英語版。日本語のページ（laureates/nernst.ts）の訳。新しい事実は足していない。

export const NERNST_EN: NobelEn = {
  tagline:
    "From the behaviour of heat at very low temperatures (near absolute zero), he made it possible to calculate how far a chemical reaction goes. This idea is called the “third law of thermodynamics.”",
  photoAlt: "Black-and-white portrait photograph of a man with glasses and a moustache",
  photoCaption: "Walther Nernst",
  data: [
    ["Born", "25 June 1864, Briesen, Prussia (now Poland)"],
    ["Died", "18 November 1941, Zibelle, Germany (now Poland)"],
    ["Prize", "Nobel Prize in Chemistry 1920 (sole laureate; actually awarded in 1921)"],
    ["Affiliation at the time", "University of Berlin"],
    [
      "Education",
      "Zurich, Berlin, Graz (under Boltzmann), Würzburg (1887: doctorate)",
    ],
    [
      "Career",
      "Research under Ostwald in Leipzig; University of Göttingen; 1905: professor at the University of Berlin",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "How far does a chemical reaction go before it stops (chemical equilibrium)? If this could be known by calculation, without doing experiments, it would be very useful when making things in factories. But the clues needed for this were lacking.",
    },
    {
      title: "How he thought about it",
      body: "Nernst focused on how substances behave at very low temperatures. He put forward the idea (the heat theorem) that, from the heat that goes in and out near absolute zero, the greatest work that can be obtained from a reaction can be calculated.",
    },
    {
      title: "How it was confirmed",
      body: "With his students in Berlin, he measured things such as the specific heats of solids at very low temperatures. The heat theorem made it possible to calculate the equilibria of many chemical reactions accurately, and it was also used in industry, for example in calculations for the synthesis of ammonia. This idea is called the third law of thermodynamics.",
    },
  ],
  stories: [
    {
      title: "The Nernst lamp",
      body: "He invented the “Nernst lamp,” a new electric light that made a ceramic-like material glow. But with the arrival of bulbs with tantalum and tungsten filaments, it did not spread.",
    },
    {
      title: "An electric piano",
      body: "He also made an electric piano that amplified the sound with a radio amplifier instead of a soundboard. But it was not accepted by musicians.",
    },
    {
      title: "Sons lost in the war",
      body: "His two sons died in the First World War. His hobbies were hunting and fishing.",
    },
  ],
  impact: {
    lead: "The heat theorem became a tool for calculating how far a chemical reaction goes. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Use in industry",
        value: "Synthesis of ammonia",
        note: "The heat theorem was also used in industry, for example in calculations for the synthesis of ammonia.",
      },
      {
        label: "Textbook “Theoretical Chemistry”",
        value: "10th edition (1921)",
        note: "Published in 1893, it went through many editions.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of the research in thermochemistry. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
