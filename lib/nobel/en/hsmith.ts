import type { NobelEn } from "./types";

// ハミルトン・スミスの英語版。日本語のページ（laureates/hsmith.ts）の訳。新しい事実は足していない。

export const HSMITH_EN: NobelEn = {
  tagline:
    "He showed that a restriction enzyme taken from bacteria cuts DNA in the middle of a symmetrical sequence. He loved the piano and music.",
  data: [
    ["Born", "23 August 1931, New York, United States"],
    ["Died", "25 October 2025"],
    [
      "Prize",
      "Nobel Prize in Physiology or Medicine 1978 (one third each with Arber and Nathans)",
    ],
    [
      "Affiliation at the time",
      "Johns Hopkins University School of Medicine (United States)",
    ],
    [
      "Education",
      "University of Illinois (mathematics); 1950: University of California, Berkeley; 1956: medical degree, Johns Hopkins University",
    ],
    [
      "Career",
      "From 1962: research at the University of Michigan; from 1967: Johns Hopkins University (microbiology)",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Where, and how, do the restriction enzymes found by Arber cut DNA?",
    },
    {
      title: "How he thought about it",
      body: "Smith purified a restriction enzyme taken from a certain bacterium and studied it.",
    },
    {
      title: "How it was confirmed",
      body: "In 1970 Smith showed that the enzyme cuts DNA in the middle of a symmetrical sequence.",
    },
  ],
  stories: [
    {
      title: "Piano and music",
      body: "He began piano lessons at eight. At about 13, after hearing a record of Rubinstein playing, he fell in love with music.",
    },
    {
      title: "A basement laboratory",
      body: "As a child, besides football and basketball, he was absorbed in chemistry, electricity and electronics, and built a laboratory in the basement.",
    },
    {
      title: "High school in three years",
      body: "He finished high school in his university town in three years. In the summer holidays he also studied chemistry and physics.",
    },
  ],
  impact: {
    lead: "As tools that cut DNA at specific places, restriction enzymes greatly advanced research on genes. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "How DNA is cut",
        value: "1970",
        note: "He showed that a restriction enzyme cuts DNA in the middle of a symmetrical sequence.",
      },
      {
        label: "Johns Hopkins University",
        value: "From 1967",
        note: "He continued research in microbiology.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
