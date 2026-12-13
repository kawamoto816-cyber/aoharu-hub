import type { NobelEn } from "./types";

// サルバドール・ルリアの英語版。日本語のページ（laureates/luria.ts）の訳。新しい事実は足していない。

export const LURIA_EN: NobelEn = {
  tagline:
    "An Italian-born scientist who, with Delbrück in 1943, showed by statistical analysis that bacteria, too, change through mutation.",
  data: [
    ["Born", "13 August 1912, Turin, Italy"],
    ["Died", "6 February 1991"],
    ["Prize", "Nobel Prize in Physiology or Medicine 1969 (one third)"],
    [
      "Affiliation at the time",
      "Massachusetts Institute of Technology (United States)",
    ],
    [
      "Education",
      "1935: completed medical studies at the University of Turin (summa cum laude)",
    ],
    [
      "Career",
      "1938–1940: Radium Institute, Paris; 1943–1950: Indiana University; 1950: University of Illinois; from 1959: Massachusetts Institute of Technology",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "A bacteriophage (phage) is a virus that attaches to a bacterium and inserts its own genetic material into it. New phages are then produced in large numbers inside the bacterium.",
    },
    {
      title: "How he thought about it",
      body: "Luria, Delbrück and Hershey brought the ideas of genetics and statistical methods into the study of phages, shedding new light on unanswered questions of heredity.",
    },
    {
      title: "How it was confirmed",
      body: "In 1943 Luria and Delbrück showed, by statistical analysis, that bacteria, like more complex organisms, change through mutation.",
    },
  ],
  stories: [
    {
      title: "From medicine to research",
      body: "He began studying medicine at the University of Turin in 1929 and completed it with the highest honours in 1935.",
    },
    {
      title: "Paris, twice",
      body: "He did research at the Radium Institute in Paris in 1938–1940, and again at the Pasteur Institute in Paris in 1963–1964.",
    },
    {
      title: "President of a society",
      body: "In 1967–1968 he served as President of the American Society for Microbiology. He had been a United States citizen since 1947.",
    },
  ],
  impact: {
    lead: "He opened the way to studying the heredity of bacteria by statistical methods. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Mutation in bacteria",
        value: "1943",
        note: "With Delbrück, he showed statistically that bacteria also change through mutation.",
      },
      {
        label: "Massachusetts Institute of Technology",
        value: "From 1959",
        note: "He served as Professor of Microbiology and later of Biology.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
