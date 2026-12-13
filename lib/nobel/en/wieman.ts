import type { NobelEn } from "./types";

// カール・ワイマンの英語版。日本語のページ（laureates/wieman.ts）の訳。新しい事実は足していない。

export const WIEMAN_EN: NobelEn = {
  tagline:
    "A physicist who, with Cornell, made a Bose–Einstein condensate with rubidium atoms. As a child he read piles of library books.",
  data: [
    ["Born", "26 March 1951, Corvallis, Oregon, United States"],
    ["Prize", "Nobel Prize in Physics 2001 (one third each with Cornell and Ketterle)"],
    ["Affiliation at the time", "University of Colorado, JILA (Boulder, United States)"],
    ["Education", "Massachusetts Institute of Technology; 1977: doctorate, Stanford University"],
    ["Career", "University of Michigan; from 1984: University of Colorado"],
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
      title: "Piles of library books",
      body: "The librarians let him borrow far more than the five-book weekly limit, and he read through the piles.",
    },
    {
      title: "From chess to tennis",
      body: "He was a strong junior chess player but stopped at 16 to focus on tennis.",
    },
    {
      title: "Building with a friend",
      body: "He and a friend built projects of their own design.",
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
