import type { NobelEn } from "./types";

// アーサー・ハーデンの英語版。日本語のページ（laureates/harden.ts）の訳。新しい事実は足していない。

export const HARDEN_EN: NobelEn = {
  tagline:
    "He studied how “fermentation” works, in which yeast turns sugar into alcohol. He showed that fermentation needs not only an enzyme but also a “coenzyme” and phosphate.",
  photoAlt: "Black-and-white portrait photograph of a bearded man",
  photoCaption: "Arthur Harden (1929)",
  data: [
    ["Born", "12 October 1865, Manchester, United Kingdom"],
    ["Died", "17 June 1940"],
    [
      "Prize",
      "Nobel Prize in Chemistry 1929 (one half each with von Euler-Chelpin)",
    ],
    ["Affiliation at the time", "University of London (Lister Institute)"],
    [
      "Education",
      "Owens College, Manchester (graduated 1885); Erlangen, Germany (1887–1888)",
    ],
    [
      "Career",
      "1897: British Institute of Preventive Medicine (later the Lister Institute); 1907–1930: head of its Biochemical Department",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Fermentation, which turns sugar into alcohol, is the basis of making bread, beer and wine. Buchner had found that fermentation is caused by chemical substances (enzymes) made by yeast, but how it works in detail was not known.",
    },
    {
      title: "How he thought about it",
      body: "At first it was thought that a single enzyme causes fermentation. Harden passed yeast juice through a very fine filter. It separated into two substances: the “enzyme proper” and a “coenzyme.” Both were essential for fermentation.",
    },
    {
      title: "How it was confirmed",
      body: "Harden further showed that phosphate also plays an important part in fermentation. This long research gave clues to the chemical changes (metabolism) that take place in the bodies of all living things.",
    },
  ],
  stories: [
    {
      title: "Twenty-five years of a biochemistry journal",
      body: "From 1913 to 1938 he was an editor of the Biochemical Journal, a specialist journal of biochemistry.",
    },
    {
      title: "Research on vitamins too",
      body: "He also studied the vitamins that prevent scurvy and nerve disease, and examined how much of them foods and drinks contain.",
    },
    {
      title: "Writing chemistry textbooks",
      body: "Besides “Alcoholic Fermentation,” he also wrote textbooks for students of chemistry. In 1926 he was knighted in the United Kingdom.",
    },
  ],
  impact: {
    lead: "Research on fermentation became a foundation for knowing the chemical changes (metabolism) inside living things. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Head of the Biochemical Department",
        value: "1907–1930",
        note: "He led the Biochemical Department of the Lister Institute.",
      },
      {
        label: "Editing the journal",
        value: "25 years",
        note: "He edited the Biochemical Journal from 1913 to 1938.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
