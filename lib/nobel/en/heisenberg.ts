import type { NobelEn } from "./types";

// ヴェルナー・ハイゼンベルクの英語版。日本語のページ（laureates/heisenberg.ts）の訳。新しい事実は足していない。

export const HEISENBERG_EN: NobelEn = {
  tagline:
    "At the age of 23 he created “quantum mechanics,” a new physics that describes the world of atoms. He is also known for the “uncertainty relation”: the position and speed of a particle cannot both be determined with unlimited accuracy at the same time.",
  photoAlt: "Black-and-white portrait photograph of a man",
  photoCaption: "Werner Heisenberg (1933)",
  data: [
    ["Born", "5 December 1901, Würzburg, Germany"],
    ["Died", "1 February 1976"],
    [
      "Prize",
      "Nobel Prize in Physics 1932 (sole laureate; actually presented in 1933)",
    ],
    ["Affiliation at the time", "Leipzig University"],
    [
      "Education",
      "University of Munich (doctorate 1923); University of Göttingen",
    ],
    [
      "Career",
      "1927: Professor, Leipzig University (aged 26); 1958: Professor, University of Munich",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Bohr’s model of the atom explained the light of hydrogen well. But it could not be extended to more complicated atoms and molecules. Do electrons really move in fixed orbits like planets?",
    },
    {
      title: "How he thought about it",
      body: "Heisenberg decided to build a theory not on things that cannot be seen, such as the orbits of electrons, but only on quantities that can actually be observed, such as the light that atoms give off. In 1925 he created a quantum mechanics that represents position, speed and other quantities by “matrices.”",
    },
    {
      title: "How it was confirmed",
      body: "In 1927 he published the “uncertainty relation.” The position and momentum of a moving particle cannot both be determined with unlimited accuracy at the same time. In the world at human scale this does not matter, but in the world of atoms it is very important.",
    },
  ],
  stories: [
    {
      title: "Working under Bohr",
      body: "After serving as assistant to Max Born in Göttingen, he did research under Bohr in Copenhagen.",
    },
    {
      title: "He visited Japan too",
      body: "In 1929 he went on a lecture tour of the United States, Japan and India.",
    },
    {
      title: "A fine pianist",
      body: "His hobby was classical music, and he was an accomplished pianist. He had seven children.",
    },
  ],
  impact: {
    lead: "Quantum mechanics became the foundation of modern physics for understanding the behaviour of atoms, molecules and electrons. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Matrix quantum mechanics",
        value: "1925",
        note: "He described the world of atoms using only quantities that can be observed.",
      },
      {
        label: "Uncertainty relation",
        value: "1927",
        note: "He showed the limit to determining position and speed accurately at the same time.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
