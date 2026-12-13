import type { NobelEn } from "./types";

// ロアルド・ホフマンの英語版。日本語のページ（laureates/hoffmann.ts）の訳。新しい事実は足していない。

export const HOFFMANN_EN: NobelEn = {
  tagline:
    "A chemist who developed a theory explaining how chemical reactions proceed from the symmetry of electron orbitals. He has also published books as a poet.",
  data: [
    ["Born", "18 July 1937, Złoczów, Poland (now Ukraine)"],
    ["Prize", "Nobel Prize in Chemistry 1981 (one half each with Kenichi Fukui)"],
    ["Affiliation at the time", "Cornell University (Ithaca, United States)"],
    [
      "Education",
      "Stuyvesant High School, New York; Columbia University; 1962: doctorate, Harvard University",
    ],
    [
      "Career",
      "1962–65: Junior Fellow, Harvard University; from 1965: Cornell University (teaching first-year chemistry almost every year since 1966)",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "When molecules react, the electrons around the atomic nuclei play an important role. But there was no easy yardstick for predicting in advance how a reaction would proceed.",
    },
    {
      title: "How he thought about it",
      body: "Kenichi Fukui had shown that the outermost, most loosely bound electron orbitals decide how a reaction proceeds. From the mid-1960s Hoffmann developed this idea further.",
    },
    {
      title: "How it was confirmed",
      body: "Fukui and Hoffmann showed independently that the course of reactions can be explained using the symmetry of electron orbitals.",
    },
  ],
  stories: [
    {
      title: "An explorer’s name",
      body: "His first name, Roald, was given after the explorer Roald Amundsen.",
    },
    {
      title: "Discovering the joy of research",
      body: "As a student at Columbia University, he did research during summer vacations at the US National Bureau of Standards and discovered the joy of research.",
    },
    {
      title: "Chemist and poet",
      body: "He came across poetry at university and later began to write poems. He published his first collection of poems in 1987.",
    },
  ],
  impact: {
    lead: "The theory of predicting reactions from orbital symmetry greatly advanced understanding of chemical reactions. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "A theory of how reactions proceed",
        value: "From the mid-1960s",
        note: "He explained the course of chemical reactions using the symmetry of electron orbitals.",
      },
      {
        label: "Cornell University",
        value: "From 1965",
        note: "Along with his research, he taught first-year chemistry almost every year from 1966.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
