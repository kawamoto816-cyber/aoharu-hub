import type { NobelEn } from "./types";

// テオドール・ヘンシュの英語版。日本語のページ（laureates/hansch.ts）の訳。新しい事実は足していない。

export const HANSCH_EN: NobelEn = {
  tagline:
    "A German physicist who made it possible to measure light frequency extremely precisely with the optical frequency comb. In 1976 he bought an early Apple computer.",
  data: [
    ["Born", "30 October 1941, Heidelberg, Germany"],
    ["Prize", "Nobel Prize in Physics 2005 (one quarter each with Hall)"],
    ["Affiliation at the time", "Max Planck Institute of Quantum Optics and University of Munich (Germany)"],
    ["Education", "Heidelberg University (physics); 1969 doctorate"],
    ["Career", "From 1970 research with Schawlow at Stanford (professor 1975); from 1986 University of Munich and Max Planck Institute of Quantum Optics"],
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
      title: "Microscopes at a lab",
      body: "As a child, researchers in white coats at a metals lab let him look into their microscopes.",
    },
    {
      title: "His mentor’s words",
      body: "At Stanford, Schawlow told him, “The pioneers are the ones with the arrows in their backs.”",
    },
    {
      title: "An early computer",
      body: "In 1976 he bought one of the first Apple computers, a bare circuit board.",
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
