import type { NobelEn } from "./types";

// ジョン・ホールの英語版。日本語のページ（laureates/jlhall.ts）の訳。新しい事実は足していない。

export const JLHALL_EN: NobelEn = {
  tagline:
    "An American physicist who perfected ways to measure light’s frequency very precisely with lasers. He even did the electrical work on a mountain cabin himself.",
  data: [
    ["Born", "21 August 1934, Denver, Colorado, United States"],
    ["Prize", "Nobel Prize in Physics 2005 (one quarter each with Hänsch)"],
    ["Affiliation at the time", "University of Colorado JILA and NIST (Boulder, United States)"],
    ["Education", "Carnegie Institute of Technology (B.S. 1956, M.S. 1958, Ph.D. in physics 1961)"],
    ["Career", "National Bureau of Standards; from 1962 JILA; retired 2004"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Light has both wave-like and particle-like (photon) properties. How does light from a light bulb differ from laser light?",
    },
    {
      title: "How he thought about it",
      body: "In 1963 Glauber built a theory explaining light with quantum ideas, explaining the difference between light-bulb and laser light (quantum optics). Around 2000 Hall and Hänsch perfected the “optical frequency comb,” which measures light’s frequency with comb-tooth-like markings, to an accuracy of about fifteen digits.",
    },
    {
      title: "How it was confirmed",
      body: "The Nobel Foundation’s announcement says the technology helps make very accurate clocks, improve GPS, and test whether the constants of nature change over time.",
    },
  ],
  stories: [
    {
      title: "Doing his own wiring",
      body: "He did all the wiring and plumbing on a mountain cabin himself, and it passed inspection.",
    },
    {
      title: "A chance notice",
      body: "While weighing his options, he came across a research fellowship notice by chance, which led him into research.",
    },
  ],
  impact: {
    lead: "The quantum theory of light and precise measurement greatly advanced the science of light. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Optical frequency comb",
        value: "Around 2000",
        note: "A method to measure light frequency to about 15 digits was perfected.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
