import type { NobelEn } from "./types";

// ゲルティー・コリの英語版。日本語のページ（laureates/gcori.ts）の訳。新しい事実は足していない。

export const GCORI_EN: NobelEn = {
  tagline:
    "Working side by side with her husband Carl, she studied how the body uses and stores sugar as energy. From their student days they did almost all their research together.",
  photoAlt: "Black-and-white portrait photograph of a smiling woman",
  photoCaption: "Gerty Cori (1947)",
  data: [
    ["Born", "15 August 1896, Prague (now Czech Republic)"],
    ["Died", "26 October 1957"],
    [
      "Prize",
      "Nobel Prize in Physiology or Medicine 1947 (one quarter each with her husband, Carl Cori)",
    ],
    [
      "Affiliation at the time",
      "Washington University (St. Louis, United States)",
    ],
    [
      "Education",
      "Medical School of the German University of Prague (M.D. 1920)",
    ],
    [
      "Career",
      "A children’s hospital in Prague; 1922: Buffalo, United States; 1931: research associate, Washington University; 1947: Professor of Biochemistry",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "The body uses the sugar it takes from food as energy, or stores it in the form of “glycogen.” By what course do these changes take place?",
    },
    {
      title: "How they thought about it",
      body: "In 1929 Gerty and Carl set out the “Cori cycle.” The lactic acid formed when muscles are used is turned into glycogen in the liver, and the glucose formed from it is taken up again by the muscle cells.",
    },
    {
      title: "How it was confirmed",
      body: "In 1936 they isolated the substance formed when glycogen is broken down (the “Cori ester”). In 1938–1939 they identified the enzyme that starts the breakdown, and also succeeded in making glycogen in a test tube.",
    },
  ],
  stories: [
    {
      title: "Preparing for the university entrance examination",
      body: "After graduating from a school for girls in 1912, she studied for the examination needed to enter university and passed it in 1914.",
    },
    {
      title: "Research despite unequal conditions",
      body: "Because she was a woman, she was employed on far less favourable terms than her husband. Even so she continued her research, and in 1947 she became Professor of Biochemistry.",
    },
    {
      title: "With her fellow-student husband",
      body: "In 1920 she married Carl Cori, who had been her fellow student at the university in Prague. From their student days the two did almost all their research together.",
    },
  ],
  impact: {
    lead: "Learning how sugar is used and stored in the body advanced the understanding of the body’s energy system. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Cori cycle",
        value: "1929",
        note: "They showed how lactic acid, glycogen and glucose circulate between muscle and liver.",
      },
      {
        label: "Honorary doctorates",
        value: "Five universities",
        note: "Boston University, Smith College, Yale University, Columbia University and the University of Rochester.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
