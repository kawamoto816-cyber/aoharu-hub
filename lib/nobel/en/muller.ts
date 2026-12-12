import type { NobelEn } from "./types";

// ハーマン・マラーの英語版。日本語のページ（laureates/muller.ts）の訳。新しい事実は足していない。

export const MULLER_EN: NobelEn = {
  tagline:
    "He found that when fruit flies are exposed to X-rays, many changes in the genes (mutations) occur. The larger the dose of X-rays, the more mutations there were.",
  photoAlt:
    "Black-and-white photograph of a man in glasses standing and speaking at a microphone",
  photoCaption: "Hermann Muller giving a lecture (1952)",
  data: [
    ["Born", "21 December 1890, New York, United States"],
    ["Died", "5 April 1967"],
    ["Prize", "Nobel Prize in Physiology or Medicine 1946 (sole laureate)"],
    ["Affiliation at the time", "Indiana University (United States)"],
    ["Education", "Columbia University (biology and genetics)"],
    [
      "Career",
      "University of Texas (Professor 1925); research in Berlin, Leningrad and Moscow, and Edinburgh; 1945: Professor, Indiana University",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "At the end of the 1880s the word “mutation” was born. It means a sudden change in the hereditary make-up of a living thing. Then what causes mutations?",
    },
    {
      title: "How he thought about it",
      body: "Muller was studying the inherited traits of fruit flies. He exposed flies to X-rays and examined what happened to mutations.",
    },
    {
      title: "How it was confirmed",
      body: "He obtained the evidence at the end of 1926 and published it in 1927. Many mutations occurred in flies exposed to X-rays, and the larger the dose of X-rays, the greater the number of mutations.",
    },
  ],
  stories: [
    {
      title: "A science club at high school",
      body: "At high school in New York he founded a science club with his classmates. After entering university he also founded a biology club.",
    },
    {
      title: "Working his way through university",
      body: "As a student he worked as a bank runner and as a hotel clerk. The hotel job meant working 14 hours a day for 25 dollars a month and meals.",
    },
    {
      title: "More than 300 papers",
      body: "He wrote more than 300 papers on biology. He did research not only in the United States but also in Germany, the Soviet Union and the United Kingdom.",
    },
  ],
  impact: {
    lead: "Learning that X-rays can cause mutations advanced research on how genes work and on the effects of radiation on living things. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Year the discovery was published",
        value: "1927",
        note: "He showed that mutations increase in fruit flies exposed to X-rays.",
      },
      {
        label: "Papers written",
        value: "More than 300",
        note: "Written on biology.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
