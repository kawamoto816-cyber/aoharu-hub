import type { NobelEn } from "./types";

// チャールズ・ハギンズの英語版。日本語のページ（laureates/huggins.ts）の訳。新しい事実は足していない。

export const HUGGINS_EN: NobelEn = {
  tagline:
    "A Canadian-born American physician and researcher who showed that the course of prostate cancer is changed by hormones.",
  data: [
    ["Born", "22 September 1901, Halifax, Canada"],
    ["Died", "12 January 1997"],
    [
      "Prize",
      "Nobel Prize in Physiology or Medicine 1966 (with Rous; one half)",
    ],
    [
      "Affiliation at the time",
      "Ben May Laboratory for Cancer Research, University of Chicago (United States)",
    ],
    [
      "Education",
      "1920: graduated from Acadia University; 1924: medical degree, Harvard University",
    ],
    [
      "Career",
      "From 1927: University of Chicago; 1936: Professor of Surgery; from 1951: Director of the Ben May Laboratory for Cancer Research",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "In cancer, cells multiply beyond the usual rules. Prostate cancer is one of the common cancers.",
    },
    {
      title: "How he thought about it",
      body: "Around 1940 Huggins showed that the course of this disease is changed by hormones.",
    },
    {
      title: "How it was confirmed",
      body: "Suppressing the production of male hormones, or adding female hormones, made it possible to hold back the progress of the cancer. Treatment using hormones spread quickly.",
    },
  ],
  stories: [
    {
      title: "A pharmacist’s son",
      body: "His father was a pharmacist.",
    },
    {
      title: "Devoted to the University of Chicago",
      body: "From 1927 he taught and did research at the University of Chicago throughout his career.",
    },
    {
      title: "Research on breast cancer too",
      body: "Besides prostate cancer, he also developed hormone treatment for breast cancer.",
    },
  ],
  impact: {
    lead: "He showed that the course of cancer can be changed by hormones, leading to treatment using hormones. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Hormones and cancer",
        value: "Around 1940",
        note: "He showed that the course of prostate cancer is changed by hormones.",
      },
      {
        label: "Treatment using hormones",
        value: "Spread quickly",
        note: "Hormone treatment of prostate cancer spread quickly.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
