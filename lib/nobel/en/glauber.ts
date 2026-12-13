import type { NobelEn } from "./types";

// ロイ・グラウバーの英語版。日本語のページ（laureates/glauber.ts）の訳。新しい事実は足していない。

export const GLAUBER_EN: NobelEn = {
  tagline:
    "The father of “quantum optics,” who explained light with quantum ideas and showed how bulb light differs from laser light. As a teenager he built a telescope and photographed a lunar eclipse.",
  data: [
    ["Born", "1 September 1925, New York, United States"],
    ["Died", "26 December 2018, Newton, Massachusetts, United States"],
    ["Prize", "Nobel Prize in Physics 2005 (one half of the prize)"],
    ["Affiliation at the time", "Harvard University (United States)"],
    ["Education", "Entered Harvard in 1941; 1949 doctorate in physics, Harvard"],
    ["Career", "Harvard University"],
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
      title: "A man in the radio",
      body: "At four he was sure a man was inside the radio. Opening it, he found only glowing tubes.",
    },
    {
      title: "A homemade telescope",
      body: "As a teenager he built a reflecting telescope and photographed the lunar eclipse of 8 November 1938.",
    },
    {
      title: "A puppet show",
      body: "In fifth grade he spent a month building and staging a marionette show.",
    },
  ],
  impact: {
    lead: "The quantum theory of light and precise measurement greatly advanced the science of light. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Quantum optics theory",
        value: "1963",
        note: "He built a theory explaining light with quantum ideas.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
