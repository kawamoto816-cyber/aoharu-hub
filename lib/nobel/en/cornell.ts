import type { NobelEn } from "./types";

// エリック・コーネルの英語版。日本語のページ（laureates/cornell.ts）の訳。新しい事実は足していない。

export const CORNELL_EN: NobelEn = {
  tagline:
    "A physicist who first made a Bose–Einstein condensate by cooling rubidium atoms. As a child he launched a big model rocket.",
  data: [
    ["Born", "19 December 1961, Palo Alto, California, United States"],
    ["Prize", "Nobel Prize in Physics 2001 (one third each with Wieman and Ketterle)"],
    ["Affiliation at the time", "University of Colorado, JILA (Boulder, United States)"],
    ["Education", "1990: doctorate, Massachusetts Institute of Technology"],
    ["Career", "From 1990: research with Wieman at JILA; from 1992: JILA and NIST"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "In 1924, building on Bose’s ideas, Einstein predicted that cooling atoms to extremely low temperatures would create a new state of matter. But for more than 70 years no one could actually make it.",
    },
    {
      title: "How he thought about it",
      body: "In 1995 Cornell and Wieman, using rubidium atoms, and Ketterle, using sodium atoms, made this state (Bose–Einstein condensation). The atoms gathered in the lowest energy state and acted together in step, like the light in a laser.",
    },
    {
      title: "How it was confirmed",
      body: "Ketterle overlapped two condensates and showed that wave-like “interference stripes” appeared, confirming that the atoms acted in unison. The Nobel Foundation’s announcement says applications are expected in precision measurement and nanotechnology.",
    },
  ],
  stories: [
    {
      title: "A rocket on the roof",
      body: "He built and launched a big model rocket that landed on a school roof. He was too shy to ask for it back.",
    },
    {
      title: "A book in the desk",
      body: "In class he kept a book open inside his desk and secretly turned the pages.",
    },
    {
      title: "A word-puzzle program",
      body: "In his first year of high school he taught himself programming and wrote a word-puzzle program for the math club newsletter.",
    },
  ],
  impact: {
    lead: "Achieving Bose–Einstein condensation opened new paths in atomic research. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Bose–Einstein condensation",
        value: "1995",
        note: "By cooling atoms extremely, the predicted new state of matter was made.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
