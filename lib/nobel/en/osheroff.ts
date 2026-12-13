import type { NobelEn } from "./types";

// ダグラス・オシェロフの英語版。日本語のページ（laureates/osheroff.ts）の訳。新しい事実は足していない。

export const OSHEROFF_EN: NobelEn = {
  tagline:
    "One of the three who, as a graduate student, found superfluid helium-3. As a child he took toys apart to play with their motors.",
  data: [
    ["Born", "1 August 1945, Aberdeen, Washington, United States"],
    ["Prize", "Nobel Prize in Physics 1996 (one third each with Lee and Richardson)"],
    ["Affiliation at the time", "Stanford University (United States)"],
    ["Education", "California Institute of Technology; 1973: doctorate in physics, Cornell University"],
    ["Career", "1972–87: Bell Laboratories; from 1987: Stanford University (chair of physics, 1993–96)"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "It was known that liquid helium-4, when made extremely cold, becomes a “superfluid” that flows without any friction. But because helium-3 follows different quantum rules, whether it could become superfluid had long been debated.",
    },
    {
      title: "How they thought about it",
      body: "In 1972 Lee, Osheroff and Richardson cooled helium-3 at Cornell University to only about two thousandths of a degree above absolute zero and confirmed that helium-3 also becomes superfluid.",
    },
    {
      title: "How it was confirmed",
      body: "A superfluid has no inner friction and can flow out even through tiny gaps. The Nobel Foundation’s announcement says the research has also been used in experiments testing ideas about “cosmic strings” that may have formed early in the universe.",
    },
  ],
  stories: [
    {
      title: "Toy motors",
      body: "From about age six he took toys apart and played with the electric motors inside.",
    },
    {
      title: "Feynman’s course",
      body: "At Caltech he took Feynman’s famous two-year physics course. The problem sets were very hard, but he said it built his physical intuition.",
    },
    {
      title: "Fifteen years at Bell Labs",
      body: "From 1972 he did research at Bell Laboratories for about 15 years.",
    },
  ],
  impact: {
    lead: "The discovery of superfluid helium-3 greatly advanced the physics of very low temperatures. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Superfluid helium-3",
        value: "1972",
        note: "He confirmed that helium-3 also becomes superfluid at very low temperature.",
      },
      {
        label: "Stanford University",
        value: "From 1987",
        note: "He did research at Stanford and served as chair of physics.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
