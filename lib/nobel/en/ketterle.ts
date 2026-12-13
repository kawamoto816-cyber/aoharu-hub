import type { NobelEn } from "./types";

// ヴォルフガング・ケターレの英語版。日本語のページ（laureates/ketterle.ts）の訳。新しい事実は足していない。

export const KETTERLE_EN: NobelEn = {
  tagline:
    "A German-born physicist who made a Bose–Einstein condensate with sodium atoms and showed the atoms behave together like waves.",
  data: [
    ["Born", "21 October 1957, Heidelberg, Germany"],
    ["Prize", "Nobel Prize in Physics 2001 (one third each with Cornell and Wieman)"],
    ["Affiliation at the time", "Massachusetts Institute of Technology (United States)"],
    ["Education", "1976 Heidelberg University; Technical University of Munich; 1986: doctorate, University of Munich and Max Planck Institute of Quantum Optics"],
    ["Career", "Combustion research in Heidelberg; from 1990: Massachusetts Institute of Technology"],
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
      title: "Moving Lego",
      body: "As a child he built moving things out of Lego.",
    },
    {
      title: "A glowing electron hat",
      body: "His doctoral celebration hat carried a model molecule with a blinking light for the electron.",
    },
    {
      title: "Mountain hiking",
      body: "A summer school in the Italian Alps introduced him to mountain hiking, which he still loves.",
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
      {
        label: "Interference stripes",
        value: "1990s",
        note: "He overlapped two condensates and showed the atoms acted together like waves.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
