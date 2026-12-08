import type { NobelEn } from "./types";

// サザーランドの英語版。日本語のページ（laureates/sutherland.ts）の訳。新しい事実は足していない。

export const SUTHERLAND_EN: NobelEn = {
  tagline:
    "He studied how a hormone’s message travels inside a cell and found the substance (cAMP) that acts there as a “second messenger.”",
  data: [
    ["Born", "19 November 1915, Burlingame, Kansas, USA"],
    ["Died", "9 March 1974"],
    ["Prize", "Nobel Prize in Physiology or Medicine 1971 (sole laureate)"],
    ["Affiliation at the time", "Vanderbilt University, Nashville, USA"],
    [
      "Education",
      "B.S., Washburn College (1937); M.D., Washington University School of Medicine, St. Louis (1942)",
    ],
    [
      "Career",
      "Pharmacology and biochemistry at Washington University; Professor of Pharmacology at Western Reserve University (1953–1963); Professor of Physiology at Vanderbilt University (from 1963)",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Inside the body, messages travel as electrical signals and as chemical substances such as hormones. But once a hormone reaches a cell, how is its message carried on inside the cell? That was not understood.",
    },
    {
      title: "How he thought about it",
      body: "Sutherland investigated how hormones work, especially adrenaline. He reasoned that a hormone carries the message from cell to cell, and that inside the cell another messenger takes over.",
    },
    {
      title: "How it was confirmed",
      body: "Around 1960 he showed that a substance called cyclic AMP (cAMP) serves as the “second messenger” inside the cell.",
    },
  ],
  stories: [
    {
      title: "Born in Kansas",
      body: "He was born in 1915 in Burlingame, Kansas. After Washburn College he studied medicine at Washington University in St. Louis.",
    },
    {
      title: "Pharmacology, biochemistry, physiology",
      body: "He taught pharmacology and biochemistry at Washington University, was Professor of Pharmacology at Western Reserve University, and then Professor of Physiology at Vanderbilt University, carrying his research across several fields.",
    },
  ],
  impact: {
    lead: "He showed how a hormone’s message is passed along inside the cell. Only what the sources say is listed here.",
    items: [
      {
        label: "The second messenger",
        value: "Around 1960",
        note: "Showed that cAMP relays the message inside the cell.",
      },
    ],
    moneyNote:
      "We did not find any official source that puts a monetary figure on the economic effect of this hormone research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
