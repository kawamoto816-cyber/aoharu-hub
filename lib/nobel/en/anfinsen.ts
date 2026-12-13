import type { NobelEn } from "./types";

// クリスチャン・アンフィンセンの英語版。日本語のページ（laureates/anfinsen.ts）の訳。新しい事実は足していない。

export const ANFINSEN_EN: NobelEn = {
  tagline:
    "A biochemist who showed, using the enzyme ribonuclease, that how a protein chain folds is determined by its sequence of amino acids alone.",
  data: [
    ["Born", "26 March 1916, Monessen, Pennsylvania, United States"],
    ["Died", "14 May 1995, Randallstown, Maryland, United States"],
    [
      "Prize",
      "Nobel Prize in Chemistry 1972 (one half; the other half to Stanford Moore and William Stein)",
    ],
    [
      "Affiliation at the time",
      "National Institutes of Health (NIH, Bethesda)",
    ],
    [
      "Education",
      "1937: Swarthmore College; 1939: master’s degree, University of Pennsylvania (organic chemistry); 1943: doctorate, Harvard Medical School (biochemistry)",
    ],
    [
      "Career",
      "About seven years at Harvard Medical School; from 1950: Laboratory Chief at the NIH’s National Heart Institute; 1962–63: Professor, Harvard Medical School; then back to the NIH",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "A protein is a long chain of amino acids, folded into a particular shape. What, then, determines how it folds?",
    },
    {
      title: "How he thought about it",
      body: "Anfinsen studied the enzyme ribonuclease, which breaks RNA down into small pieces. Enzymes are a kind of protein that regulates chemical changes in cells.",
    },
    {
      title: "How it was confirmed",
      body: "In 1961 Anfinsen showed that how the chain folds is determined by its sequence of amino acids alone. No other genetic information is needed for folding.",
    },
  ],
  stories: [
    {
      title: "From organic chemistry to biochemistry",
      body: "After Swarthmore College he took a master’s degree in organic chemistry at the University of Pennsylvania. In 1939–40 he did research at the Carlsberg Laboratory in Copenhagen, and in 1943 he took a doctorate in biochemistry at Harvard Medical School.",
    },
    {
      title: "Under Theorell",
      body: "In 1947–48, as a fellow of the American Cancer Society, he did research under Hugo Theorell, who later received the 1955 Nobel Prize in Physiology or Medicine.",
    },
    {
      title: "Towards structure and function",
      body: "According to the Nobel Foundation’s biographical page, from the mid-1950s he moved on to research into the relation between the structure and function of proteins. He carried out the research on ribonuclease together with Sela and White.",
    },
    {
      title: "A book and a society",
      body: "In 1959 he wrote the book The Molecular Basis of Evolution. In 1971–72 he was elected President of the American Society of Biological Chemists.",
    },
  ],
  impact: {
    lead: "The idea that the shape of a protein is determined by its amino acid sequence became a foundation for understanding proteins. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "The rule of folding",
        value: "1961",
        note: "He showed that how the chain folds is determined by its amino acid sequence alone.",
      },
      {
        label: "Share of the prize",
        value: "One half",
        note: "One half of the 1972 Chemistry Prize; the other half went to Moore and Stein, one quarter each.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
