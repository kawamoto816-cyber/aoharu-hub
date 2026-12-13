import type { NobelEn } from "./types";

// ラルス・オンサーガーの英語版。日本語のページ（laureates/onsager.ts）の訳。新しい事実は足していない。

export const ONSAGER_EN: NobelEn = {
  tagline:
    "A Norwegian-born chemist who found the “Onsager reciprocal relations,” which describe changes that run in only one direction (irreversible processes) in a single set of equations.",
  data: [
    ["Born", "27 November 1903, Kristiania (now Oslo), Norway"],
    ["Died", "5 October 1976"],
    ["Prize", "Nobel Prize in Chemistry 1968 (sole laureate)"],
    ["Affiliation at the time", "Yale University (United States)"],
    [
      "Education",
      "1925: graduated in chemical engineering from the Norwegian Institute of Technology; 1935: doctorate, Yale University",
    ],
    [
      "Career",
      "Instructor, Brown University; from 1934: Yale University; 1945–1972: Professor of Theoretical Chemistry",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Thermodynamics is the study of heat and of how heat is converted into other forms of energy, describing the motion of atoms and molecules statistically. Some changes run in only one direction and cannot be reversed (irreversible processes).",
    },
    {
      title: "How he thought about it",
      body: "Onsager studied the equations describing various irreversible processes.",
    },
    {
      title: "How it was confirmed",
      body: "In 1931 he found the connections between them and brought them together in equations later called the “reciprocal relations.” With these, irreversible processes could be fully described.",
    },
  ],
  stories: [
    {
      title: "Skipping a year",
      body: "At the Frogner School in Oslo he was soon advised to skip a year, and he graduated in 1920.",
    },
    {
      title: "Under Debye",
      body: "After university he spent about two years in Zurich, Switzerland, under Debye and Hückel.",
    },
    {
      title: "On Eigen’s suggestion",
      body: "In 1962, on Eigen’s suggestion, he joined a group of colleagues studying the brain and nerves.",
    },
  ],
  impact: {
    lead: "He opened a way of describing irreversible changes as a whole. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "The reciprocal relations",
        value: "1931",
        note: "He found the connections between the equations of irreversible processes.",
      },
      {
        label: "Professor at Yale University",
        value: "1945–1972",
        note: "He held the Gibbs professorship of theoretical chemistry.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
