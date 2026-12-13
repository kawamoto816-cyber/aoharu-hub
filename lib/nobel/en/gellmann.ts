import type { NobelEn } from "./types";

// マレー・ゲルマンの英語版。日本語のページ（laureates/gellmann.ts）の訳。新しい事実は足していない。

export const GELLMANN_EN: NobelEn = {
  tagline:
    "An American physicist who sorted the many elementary particles that had been found into families and proposed that they are made of still smaller “quarks.”",
  data: [
    ["Born", "15 September 1929, New York, United States"],
    ["Died", "24 May 2019"],
    ["Prize", "Nobel Prize in Physics 1969 (sole laureate)"],
    [
      "Affiliation at the time",
      "California Institute of Technology (United States)",
    ],
    [
      "Education",
      "1948: graduated from Yale University; 1951: doctorate, Massachusetts Institute of Technology",
    ],
    [
      "Career",
      "1952: Institute for Advanced Study (United States); 1952–1953: University of Chicago; 1956: Professor",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "In the 1950s and 1960s, new accelerators and instruments led to the discovery of one new elementary particle after another. The problem was how to make sense of so many particles.",
    },
    {
      title: "How he thought about it",
      body: "Gell-Mann classified the particles and the interactions between them. In this period he developed the theory of “strangeness” and the “eightfold way.”",
    },
    {
      title: "How it was confirmed",
      body: "Gell-Mann proposed that the known particles are in fact made up of smaller building blocks, “quarks.” This idea implied that there must be particles not yet found. These were later found by experiment, and the theory was accepted.",
    },
  ],
  stories: [
    {
      title: "An award in 1959",
      body: "In 1959 he received the Dannie Heineman Prize of the American Physical Society.",
    },
    {
      title: "Beyond physics",
      body: "According to an addendum of 2007, he was also interested in the history of languages, archaeology, natural history and the psychology of creative thinking.",
    },
    {
      title: "The Quark and the Jaguar",
      body: "According to an addendum of 2007, in 1994 he published The Quark and the Jaguar, a book about simplicity and complexity.",
    },
  ],
  impact: {
    lead: "He brought order to the many elementary particles and put forward the idea that there are still smaller building blocks. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Quarks",
        value: "Building blocks of particles",
        note: "He proposed that the known particles are made of small building blocks called quarks.",
      },
      {
        label: "Predicted particles",
        value: "Later found by experiment",
        note: "Particles predicted by the theory were found by experiment, and the theory was accepted.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
