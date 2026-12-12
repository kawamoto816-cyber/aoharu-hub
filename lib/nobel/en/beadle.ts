import type { NobelEn } from "./types";

// ジョージ・ビードルの英語版。日本語のページ（laureates/beadle.ts）の訳。新しい事実は足していない。

export const BEADLE_EN: NobelEn = {
  tagline:
    "Through experiments with a mould, he showed together with Tatum that genes determine the make-up of “enzymes,” which drive the chemical reactions in the body.",
  data: [
    ["Born", "22 October 1903, Wahoo, Nebraska, United States"],
    ["Died", "9 June 1989"],
    [
      "Prize",
      "Nobel Prize in Physiology or Medicine 1958 (with Tatum; one quarter)",
    ],
    [
      "Affiliation at the time",
      "California Institute of Technology (United States)",
    ],
    [
      "Education",
      "1926: University of Nebraska; 1931: doctorate, Cornell University",
    ],
    [
      "Career",
      "1937: Professor, Stanford University; 1946: Chairman of the Division of Biology, California Institute of Technology; 1961: President of the University of Chicago",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "The chemical changes inside the cell (metabolism) are regulated by substances called enzymes. But how genes and enzymes are related was not yet clear.",
    },
    {
      title: "How he thought about it",
      body: "Beadle and Tatum exposed a mould, a kind of bread mould called Neurospora, to X-rays to cause changes (mutations) in its genes.",
    },
    {
      title: "How it was confirmed",
      body: "In 1941 they showed that a change in a gene leads to a change in the formation of a particular enzyme. The conclusion was that each enzyme corresponds to its own particular gene.",
    },
  ],
  stories: [
    {
      title: "A farmer’s son",
      body: "He was born on a farm in Nebraska and was expected to become a farmer himself, but on a teacher’s advice he took up science.",
    },
    {
      title: "From fruit flies to mould",
      body: "He first studied heredity in maize and the fruit fly. His research in Paris on the eye colour of fruit flies led to his later work on the mould.",
    },
    {
      title: "Rock climbing and skiing",
      body: "His hobbies were rock climbing, skiing and gardening.",
    },
  ],
  impact: {
    lead: "He showed that genes determine the body’s chemical reactions through enzymes, opening the way to thinking about heredity in chemical terms. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Genes and enzymes",
        value: "1941",
        note: "He showed that genes determine how enzymes are formed.",
      },
      {
        label: "Organism used in the experiments",
        value: "A mould (Neurospora)",
        note: "He caused changes in its genes with X-rays and studied them.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
