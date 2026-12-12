import type { NobelEn } from "./types";

// エドワード・ドイジーの英語版。日本語のページ（laureates/doisy.ts）の訳。新しい事実は足していない。

export const DOISY_EN: NobelEn = {
  tagline:
    "He isolated in pure form the vitamin K that Dam had discovered, made clear its structure and made it possible to produce it artificially. He is also known for research on hormones.",
  photoAlt: "Black-and-white photograph of a man wearing glasses",
  photoCaption: "Edward Doisy (1935)",
  data: [
    ["Born", "13 November 1893, Hume, Illinois, United States"],
    ["Died", "23 October 1986"],
    [
      "Prize",
      "Nobel Prize in Physiology or Medicine 1943 (one half each with Dam; awarded in 1944)",
    ],
    ["Affiliation at the time", "Saint Louis University (United States)"],
    [
      "Education",
      "University of Illinois (1914 and 1916); Harvard University (doctorate 1920)",
    ],
    [
      "Career",
      "1923: Professor of Biochemistry, Saint Louis University; from 1924: head of the Department of Biochemistry",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Dam had discovered vitamin K, the substance needed for blood to clot. Then what chemical substance is vitamin K, and how can it be obtained?",
    },
    {
      title: "How he thought about it",
      body: "In 1939 Doisy succeeded in isolating two kinds of vitamin K in pure form. In 1940 he distinguished K1, obtained from alfalfa, from K2, obtained from fish meal. The two act in the same way but differ slightly in structure.",
    },
    {
      title: "How it was confirmed",
      body: "With pure vitamin K in hand, its structure could be determined and it could be made artificially. In 1939 several research groups, including Doisy’s, synthesised vitamin K.",
    },
  ],
  stories: [
    {
      title: "Research on hormones too",
      body: "His main interest was research on hormones. In 1929–1930 he isolated oestrone (one of the female hormones). At almost the same time, Butenandt in Germany independently isolated it too.",
    },
    {
      title: "A department named after him",
      body: "In 1955 the Department of Biochemistry of Saint Louis University was renamed the “Edward A. Doisy Department.”",
    },
    {
      title: "Four sons",
      body: "He married in 1918 and had four sons.",
    },
  ],
  impact: {
    lead: "Knowing the structure of vitamin K and being able to make it artificially helped in the treatment of bleeding. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Year he isolated pure vitamin K",
        value: "1939",
        note: "He isolated two kinds of vitamin K in pure form and determined their structure.",
      },
      {
        label: "Where it became especially important",
        value: "Bleeding in small children",
        note: "Being able to make vitamin K artificially helped.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
