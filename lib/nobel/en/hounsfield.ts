import type { NobelEn } from "./types";

// ゴッドフリー・ハウンスフィールドの英語版。日本語のページ（laureates/hounsfield.ts）の訳。新しい事実は足していない。

export const HOUNSFIELD_EN: NobelEn = {
  tagline:
    "An engineer who built a machine (the CT scanner) that sends X-rays through the body from many directions, records them and makes an image of a cross-section of the body by computer.",
  data: [
    ["Born", "28 August 1919, Newark, United Kingdom"],
    ["Died", "12 August 2004, Kingston upon Thames, United Kingdom"],
    [
      "Prize",
      "Nobel Prize in Physiology or Medicine 1979 (one half each with Cormack)",
    ],
    ["Affiliation at the time", "EMI Central Research Laboratories (London, United Kingdom)"],
    [
      "Education",
      "Magnus Grammar School, Newark; Faraday House Electrical Engineering College, London",
    ],
    [
      "Career",
      "From 1951: EMI. Around 1958 he led the team that built Britain’s first all-transistor computer. In 1967 he had the idea for the CT scanner",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "An X-ray of the body shows the shadows of bones and so on. But a cross-section of the body, as if it were sliced, cannot be seen in an X-ray photograph taken from one direction.",
    },
    {
      title: "How he thought about it",
      body: "In the 1960s Hounsfield built a machine that sends X-rays through the body from many directions and records the X-rays that pass through.",
    },
    {
      title: "How it was confirmed",
      body: "If the strength of X-rays passing through the body from many directions is recorded and calculated by computer, an image of a cross-section of the body is produced. This is “CT (computed tomography),” which also became the basis for making three-dimensional images.",
    },
  ],
  stories: [
    {
      title: "In love with farm machinery",
      body: "He grew up on a farm and was drawn to its machinery and electrical equipment. Between the ages of about 11 and 18 he built his own machines for recording sound electrically.",
    },
    {
      title: "Piano, self-taught",
      body: "He loved music and taught himself to play the piano. Later he also enjoyed walking in the countryside.",
    },
    {
      title: "From building computers to CT",
      body: "At the company he led the building of Britain’s first computer made entirely of transistors. After that, in 1967, he came up with the idea for the CT scanner.",
    },
  ],
  impact: {
    lead: "CT made it possible to see cross-sections inside the body without cutting it open, and greatly changed medicine. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "The CT scanner",
        value: "1960s (the idea in 1967)",
        note: "He built a machine that sends X-rays from many directions, records them and makes a cross-section image by calculation.",
      },
      {
        label: "A transistor computer",
        value: "From around 1958",
        note: "He led the team that built Britain’s first all-transistor computer.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
