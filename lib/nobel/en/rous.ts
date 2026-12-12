import type { NobelEn } from "./types";

// ペイトン・ラウスの英語版。日本語のページ（laureates/rous.ts）の訳。新しい事実は足していない。

export const ROUS_EN: NobelEn = {
  tagline:
    "An American pathologist who found in 1910 that a chicken tumour contains a virus that transmits cancer.",
  data: [
    ["Born", "5 October 1879, Baltimore, United States"],
    ["Died", "16 February 1970"],
    [
      "Prize",
      "Nobel Prize in Physiology or Medicine 1966 (with Huggins; one half)",
    ],
    ["Affiliation at the time", "Rockefeller University (United States)"],
    [
      "Education",
      "1900: graduated from Johns Hopkins University; 1905: graduated from its medical school",
    ],
    [
      "Career",
      "Instructor in pathology, University of Michigan; from 1909: cancer laboratory of the Rockefeller Institute",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "In cancer, cells multiply beyond the usual rules. How does cancer arise?",
    },
    {
      title: "How he thought about it",
      body: "In 1910 Rous studied a chicken tumour and concluded that inside the tumour cells there was something that transmits cancer, namely a virus.",
    },
    {
      title: "How it was confirmed",
      body: "Because the same results were not obtained in mammals, this discovery received little attention for a long time. Later it was found that viruses act on the genes of normal cells, and Rous’s discovery attracted attention again.",
    },
  ],
  stories: [
    {
      title: "His mother’s wish",
      body: "His mother was determined that her children should receive the best education possible.",
    },
    {
      title: "On a Texas ranch",
      body: "As a medical student he worked on a ranch in Texas, rounding up cattle on horseback. He learned that people without schooling could be as broad-minded and lovable as the learned.",
    },
    {
      title: "Back to tumour research",
      body: "He left tumour research in 1915, but in 1934, invited by Shope, he returned to research on viruses and tumours.",
    },
  ],
  impact: {
    lead: "He showed that there are viruses that cause cancer, and after many years the discovery received attention. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "A tumour virus",
        value: "1910",
        note: "He concluded that a chicken tumour contains a virus that transmits cancer.",
      },
      {
        label: "Renewed attention",
        value: "From research on genes",
        note: "When it was found that viruses act on the genes of cells, the discovery attracted attention again.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
