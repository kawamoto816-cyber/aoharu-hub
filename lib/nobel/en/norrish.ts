import type { NobelEn } from "./types";

// ロナルド・ノーリッシュの英語版。日本語のページ（laureates/norrish.ts）の訳。新しい事実は足していない。

export const NORRISH_EN: NobelEn = {
  tagline:
    "A British chemist who, with his former student Porter, created a method of setting off fast chemical reactions with very brief flashes of light and following them through the light’s spectrum.",
  data: [
    ["Born", "9 November 1897, Cambridge, United Kingdom"],
    ["Died", "7 June 1978"],
    ["Prize", "Nobel Prize in Chemistry 1967 (one quarter)"],
    [
      "Affiliation at the time",
      "Institute of Physical Chemistry (Cambridge, United Kingdom)",
    ],
    ["Education", "1915: scholar of Emmanuel College, Cambridge"],
    [
      "Career",
      "1930: lecturer, University of Cambridge; 1937–1965: Professor of Physical Chemistry",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "In a chemical reaction, atoms and molecules rearrange into new forms. Reactions are affected by heat and light and can proceed very quickly.",
    },
    {
      title: "How he thought about it",
      body: "From 1945 Norrish began research on observing things that appear only for an instant partway through a chemical reaction. In the late 1940s, together with his former student Porter, he built a powerful lamp that gives out very brief flashes of light.",
    },
    {
      title: "How it was confirmed",
      body: "They used the energy of light to set off reactions of molecules and to split molecules into reactive fragments. By recording the spectrum of light characteristic of each substance, they could follow how the reaction proceeded.",
    },
  ],
  stories: [
    {
      title: "A father with a pharmacy",
      body: "His father came to Cambridge as a young pharmacist, opened a pharmacy and spent his long life there.",
    },
    {
      title: "Gratitude to his teachers",
      body: "He was deeply grateful to his childhood teachers, who gave careful, individual teaching to promising children.",
    },
    {
      title: "Always in Cambridge",
      body: "He was born in Cambridge and studied, taught and did research at the University of Cambridge.",
    },
  ],
  impact: {
    lead: "He opened a way of observing very fast chemical reactions using light. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "A lamp for very brief flashes",
        value: "Late 1940s",
        note: "With Porter he built a powerful lamp giving very brief flashes of light.",
      },
      {
        label: "A method for studying reactions",
        value: "Still developing",
        note: "It continues to develop as a powerful method for examining every aspect of chemical reactions.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
