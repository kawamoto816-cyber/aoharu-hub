import type { NobelEn } from "./types";

// 朝永振一郎の英語版。日本語のページ（laureates/tomonaga.ts）の訳。新しい事実は足していない。

export const TOMONAGA_EN: NobelEn = {
  tagline:
    "Calculations about the electron kept giving “infinity.” He broke through this dead end in physics with an idea called renormalization. He was Japan’s second Nobel laureate.",
  photoAlt:
    "Black-and-white portrait of Sin-Itiro Tomonaga smiling, with his hand on his chin",
  photoCaption: "Sin-Itiro Tomonaga (1965, Nobel Foundation photo)",
  data: [
    [
      "Born",
      "31 March 1906 (Nobel Foundation materials give both Tokyo and Kyoto as his birthplace)",
    ],
    ["Died", "8 July 1979, Tokyo"],
    [
      "Prize",
      "Nobel Prize in Physics 1965 (shared with Schwinger and Feynman)",
    ],
    ["Affiliation at the time", "Tokyo University of Education"],
    ["University", "Graduated from Kyoto Imperial University in 1929"],
    [
      "Where he worked",
      "RIKEN (under Yoshio Nishina); Leipzig, Germany (under Heisenberg), 1937–1939; professor at Tokyo Bunrika University from 1941",
    ],
    ["Renormalization theory", "Related papers published 1947–1949"],
    [
      "Other",
      "Japan Academy Prize (1948); Order of Culture (1952). President of Tokyo University of Education, 1956–1962",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "There was a theory, quantum electrodynamics, for calculating how electrons and light (the electromagnetic field) interact in a way consistent with both quantum mechanics and relativity. But when physicists calculated the electron’s mass or charge, the answer came out as “infinity,” which made the theory unusable.",
    },
    {
      title: "How he thought about it",
      body: "Tomonaga replaced the mass and charge that appear in the calculation with the values measured in experiments. The infinities then cancel one another, leaving a meaningful answer. This method is “renormalization.” Before that, he had also built a theory (the super-many-time theory) that describes quantum fields in a form consistent with relativity.",
    },
    {
      title: "How it was confirmed",
      body: "In 1947 an experiment found a tiny shift in the light from hydrogen atoms (the Lamb shift). In 1948 Tomonaga calculated this shift using renormalization and obtained a result that agreed well with the measurement. Around the same time Schwinger and Feynman in the United States solved the same problem by different methods, and the three shared the prize.",
    },
  ],
  stories: [
    {
      title: "Same university, same graduating year as Yukawa",
      body: "Tomonaga and Hideki Yukawa both graduated from Kyoto Imperial University in 1929. Japan’s first laureate (Yukawa, 1949) and its second (Tomonaga, 1965) were classmates by year.",
    },
    {
      title: "Born in Tokyo, or in Kyoto?",
      body: "The Nobel Foundation’s basic facts say he was born in Kyoto; his biography says Tokyo. According to the biography, his father became a professor of philosophy at Kyoto Imperial University in 1913, the family moved to Kyoto, and Tomonaga grew up there. When sources differ, the accurate thing is to record both rather than erase one.",
    },
    {
      title: "Three answers, different paths to the same summit",
      body: "According to the presentation speech, Tomonaga and Schwinger obtained concrete numbers through renormalization, while Feynman created a way of calculating with diagrams. Solving the same deadlock separately, on opposite sides of the Pacific, led to the three sharing the prize.",
    },
    {
      title: "The university is now the University of Tsukuba",
      body: "His affiliation at the time of the prize was Tokyo University of Education. According to his biography, it was reborn as the University of Tsukuba in 1973. The University of Tsukuba now has a Tomonaga Memorial Room.",
    },
  ],
  impact: {
    lead: "Quantum electrodynamics is still one of the most precisely tested theories there is. The renormalization that Tomonaga and others devised is still used in its calculations.",
    items: [
      {
        label: "Precision of the theoretical calculation",
        value: "1.3 parts in a trillion (the electron g-factor)",
        note: "In 2012 a group from RIKEN, Cornell University and Nagoya University calculated the electron’s strength as a magnet (the g-factor) using quantum electrodynamics. The theoretical value, precise to 1.3 parts in a trillion, agreed with the experimental value within the margin of error. RIKEN announced it as the most precise theoretical calculation in the history of physics.",
      },
      {
        label: "Diagrams used in that calculation",
        value: "12,672 Feynman diagrams",
        note: "The calculation took nine years on supercomputers. The announcement explains that the method of renormalization was devised by Sin-Itiro Tomonaga and others.",
      },
    ],
    moneyNote:
      "We did not find any official source that puts a monetary figure on the economic effect of renormalization theory. Aoharu Learn does not invent figures; it lists only published numbers.",
  },
};
