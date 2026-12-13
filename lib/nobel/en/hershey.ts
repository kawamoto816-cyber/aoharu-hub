import type { NobelEn } from "./types";

// アルフレッド・ハーシーの英語版。日本語のページ（laureates/hershey.ts）の訳。新しい事実は足していない。

export const HERSHEY_EN: NobelEn = {
  tagline:
    "An American scientist who, with Martha Chase in 1952, showed that DNA passes from a phage into a bacterium, confirming that DNA carries hereditary information.",
  data: [
    ["Born", "4 December 1908, Owosso, Michigan, United States"],
    ["Died", "22 May 1997"],
    ["Prize", "Nobel Prize in Physiology or Medicine 1969 (one third)"],
    [
      "Affiliation at the time",
      "Carnegie Institution (Long Island, New York, United States)",
    ],
    [
      "Education",
      "Michigan State College: graduated 1930; doctorate 1934",
    ],
    [
      "Career",
      "1934–1950: Washington University School of Medicine; 1950: Department of Genetics, Carnegie Institution; 1962: Director of the Genetics Research Unit",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "A bacteriophage (phage) is a virus that attaches to a bacterium and inserts its own genetic material into it. New phages are then produced in large numbers inside the bacterium.",
    },
    {
      title: "How he thought about it",
      body: "Delbrück, Luria and Hershey brought the ideas of genetics and statistical methods into the study of phages, shedding new light on unanswered questions of heredity.",
    },
    {
      title: "How it was confirmed",
      body: "In 1952 Hershey and Martha Chase showed that DNA passes from the phage into the bacterium. This confirmed that DNA is what carries hereditary information.",
    },
  ],
  stories: [
    {
      title: "Studying in Michigan",
      body: "He was born in Owosso, Michigan, studied at Michigan State College and took his doctorate in 1934.",
    },
    {
      title: "To Cold Spring Harbor",
      body: "From 1950 he did research in the Department of Genetics of the Carnegie Institution at Cold Spring Harbor, New York.",
    },
    {
      title: "An award in 1965",
      body: "In 1965 he received the Kimber Genetics Award of the US National Academy of Sciences.",
    },
  ],
  impact: {
    lead: "He confirmed that DNA is what carries hereditary information. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "DNA passes across",
        value: "1952",
        note: "With Martha Chase, he showed that DNA passes from the phage into the bacterium.",
      },
      {
        label: "What carries hereditary information",
        value: "DNA",
        note: "This discovery confirmed that DNA carries hereditary information.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
