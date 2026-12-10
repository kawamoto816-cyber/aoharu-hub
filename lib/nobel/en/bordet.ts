import type { NobelEn } from "./types";

// ジュール・ボルデの英語版。日本語のページ（laureates/bordet.ts）の訳。新しい事実は足していない。

export const BORDET_EN: NobelEn = {
  tagline:
    "He showed that for the blood to destroy bacteria, two things work together: “antibodies” and “complement,” which is present in the blood from the start. He also succeeded in growing the bacterium that causes whooping cough.",
  photoAlt: "Black-and-white portrait photograph of a man with a moustache",
  photoCaption: "Jules Bordet (about 1919)",
  data: [
    ["Born", "13 June 1870, Soignies, Belgium"],
    ["Died", "6 April 1961, Brussels, Belgium"],
    ["Prize", "Nobel Prize in Physiology or Medicine 1919 (sole laureate; actually awarded in 1920)"],
    ["Affiliation at the time", "University of Brussels"],
    ["Education", "Studied medicine in Brussels; 1892: doctor of medicine"],
    [
      "Career",
      "1894–1901: Pasteur Institute in Paris; 1901: founded and directed the Pasteur Institute in Brussels; 1907: professor of bacteriology at the University of Brussels",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Our blood has the power to destroy bacteria. But what in the blood destroys bacteria, and how, was not known.",
    },
    {
      title: "How he thought about it",
      body: "In 1896 Bordet investigated this using the cholera bacterium. He found that destroying bacteria needs two things working together. One is the “antibody,” made against that particular bacterium. The other is a protein called “complement,” which is present from the start even in blood that has not been immunized.",
    },
    {
      title: "How it was confirmed",
      body: "In 1898 he found a serum that destroys the red blood cells of another animal, and showed that it works by the same mechanism as in the destruction of bacteria. The binding of antibody and complement also came to be used in tests to detect diseases such as syphilis.",
    },
  ],
  stories: [
    {
      title: "The whooping cough bacterium",
      body: "In 1906, together with his colleague Gengou, he succeeded in growing the bacterium of whooping cough. He laid the foundation for the idea that this bacterium causes whooping cough.",
    },
    {
      title: "A Pasteur Institute in Belgium",
      body: "After working for seven years at the Pasteur Institute in Paris, he returned to Belgium in 1901 and founded a Pasteur Institute in Brussels.",
    },
    {
      title: "From father to son",
      body: "His son Paul also became a bacteriologist, and succeeded his father as director of the Pasteur Institute in Brussels and as professor of bacteriology.",
    },
  ],
  impact: {
    lead: "The mechanism of antibody and complement was also used in tests to detect disease. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Research on the cholera bacterium",
        value: "1896",
        note: "He showed that bacteria are destroyed by antibody and complement working together.",
      },
      {
        label: "The whooping cough bacterium",
        value: "1906",
        note: "With Gengou, he grew the bacterium of whooping cough.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of the research on immunity. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
