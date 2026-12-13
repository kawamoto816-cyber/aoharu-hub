import type { NobelEn } from "./types";

// マーティン・ライルの英語版。日本語のページ（laureates/ryle.ts）の訳。新しい事実は足していない。

export const RYLE_EN: NobelEn = {
  tagline:
    "He built telescopes that catch the radio waves given off by stars and galaxies, and created a way of linking telescopes kilometres apart so that they work like one large telescope.",
  data: [
    ["Born", "27 September 1918, Brighton, United Kingdom"],
    ["Died", "14 October 1984, Cambridge, United Kingdom"],
    [
      "Prize",
      "Nobel Prize in Physics 1974 (shared equally with Antony Hewish)",
    ],
    ["Affiliation at the time", "University of Cambridge (United Kingdom)"],
    [
      "Education",
      "Bradfield College; University of Oxford (graduated 1939)",
    ],
    [
      "Career",
      "1945: Ratcliffe’s group in Cambridge; 1948: lecturer in physics; 1959: Professor of Radio Astronomy; 1972: Astronomer Royal",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Stars and other objects in space give off not only visible light but also radio waves. How, then, can those radio waves be caught to learn about the universe in detail?",
    },
    {
      title: "How he thought about it",
      body: "In the 1940s Ryle built telescopes that catch radio waves. He also devised methods for reading and processing the radio data received.",
    },
    {
      title: "How it was confirmed",
      body: "When several telescopes kilometres apart are linked together, they work like a single telescope as large as the whole area between them. This made it possible to map the positions of stars and galaxies precisely and to see more clearly how the universe has changed.",
    },
  ],
  stories: [
    {
      title: "Starting with radio waves from the Sun",
      body: "In 1945, in Ratcliffe’s group in Cambridge, he began research on the radio waves given off by the Sun.",
    },
    {
      title: "Hewish in the same group",
      body: "In 1948 Hewish joined Ryle’s group. The two received the 1974 Physics Prize together.",
    },
    {
      title: "Building small boats",
      body: "He loved sailing small boats, and designed and built two of his own.",
    },
  ],
  impact: {
    lead: "His method of linking distant telescopes greatly advanced radio astronomy, which studies the universe in detail. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Radio telescopes",
        value: "1940s",
        note: "He built telescopes that catch radio waves and methods for reading the data.",
      },
      {
        label: "Astronomer Royal",
        value: "1972",
        note: "He was appointed Astronomer Royal of the United Kingdom.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
