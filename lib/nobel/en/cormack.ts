import type { NobelEn } from "./types";

// アラン・コーマックの英語版。日本語のページ（laureates/cormack.ts）の訳。新しい事実は足していない。

export const CORMACK_EN: NobelEn = {
  tagline:
    "A physicist who devised a way to compute an image of a cross-section of the body from X-rays that had passed through it from many directions.",
  data: [
    ["Born", "23 February 1924, Johannesburg, South Africa"],
    ["Died", "7 May 1998, Winchester, Massachusetts, United States"],
    [
      "Prize",
      "Nobel Prize in Physiology or Medicine 1979 (one half each with Hounsfield)",
    ],
    ["Affiliation at the time", "Tufts University (United States)"],
    [
      "Education",
      "University of Cape Town (from electrical engineering to physics); research at the Cavendish Laboratory, University of Cambridge",
    ],
    [
      "Career",
      "1950: lecturer at the University of Cape Town; later Tufts University in the United States (chair of the Department of Physics, 1968–76)",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "An X-ray of the body shows the shadows of bones and so on. But a cross-section of the body, as if it were sliced, cannot be seen in an X-ray photograph taken from one direction.",
    },
    {
      title: "How he thought about it",
      body: "Around 1957 Cormack devised a method of computing a cross-section of the body from records of X-rays that had passed through it from many directions.",
    },
    {
      title: "How it was confirmed",
      body: "If the strength of X-rays passing through the body from many directions is recorded and calculated by computer, an image of a cross-section of the body is produced. This is “CT (computed tomography),” which also became the basis for making three-dimensional images.",
    },
  ],
  stories: [
    {
      title: "A love of astronomy",
      body: "As a child he was absorbed in books on astronomy, and from there became interested in mathematics and physics too.",
    },
    {
      title: "Debating and tennis",
      body: "In high school he threw himself into debating and tennis, and also acted a little in plays.",
    },
    {
      title: "Mountain climbing and music",
      body: "At university he went mountain climbing, on Table Mountain and elsewhere, and spent time listening to music.",
    },
  ],
  impact: {
    lead: "CT made it possible to see cross-sections inside the body without cutting it open, and greatly changed medicine. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "The computational method for CT",
        value: "Around 1957",
        note: "He devised a method of computing a cross-section from records of X-rays taken from many directions.",
      },
      {
        label: "Publication of the research",
        value: "1963 and 1964",
        note: "He published his research on the calculations for CT.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
