import type { NobelEn } from "./types";

// ジョルジュ・シャルパクの英語版。日本語のページ（laureates/charpak.ts）の訳。新しい事実は足していない。

export const CHARPAK_EN: NobelEn = {
  tagline:
    "A physicist who built a gas-filled box strung with many thin metal wires that quickly records the paths of flying particles.",
  data: [
    ["Born", "1 August 1924, Dabrovica (then Poland)"],
    ["Died", "29 September 2010, Paris, France"],
    ["Prize", "Nobel Prize in Physics 1992 (sole laureate)"],
    ["Affiliation at the time", "École Supérieure de Physique et Chimie, Paris (France); CERN (Geneva, Switzerland)"],
    ["Education", "1945–47: École des Mines, Paris; 1954: doctorate in physics from research at the Collège de France"],
    ["Career", "1948–59: French National Centre for Scientific Research (CNRS); 1959–91: CERN"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "When very fast particles collide, many new particles fly out. Studying their paths reveals the smallest parts of matter. But earlier methods were slow to record, making it hard to find rare events.",
    },
    {
      title: "How he thought about it",
      body: "In 1968 Charpak built a device (the multiwire proportional chamber) with many thin metal wires lined up in a gas-filled box, with a voltage applied. When a particle passes through, electrons in the gas are released like an avalanche and a current flows in nearby wires. A computer reads those currents.",
    },
    {
      title: "How it was confirmed",
      body: "Recording became about 1,000 times faster, so rare events that happen only once in a billion times could be found. The Nobel Foundation’s announcement says these detectors are also used in medicine and biology.",
    },
  ],
  stories: [
    {
      title: "Measuring the muon",
      body: "In 1960 he took part in research that first measured precisely the magnetic strength of a particle called the muon.",
    },
    {
      title: "The 1968 invention",
      body: "In 1968 he presented a new detector using many wires.",
    },
    {
      title: "For protein research too",
      body: "In 1974 he also devised a new detector for studying proteins with X-rays.",
    },
  ],
  impact: {
    lead: "The new detector greatly advanced research into the smallest parts of matter. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "The multiwire proportional chamber",
        value: "1968",
        note: "With a gas-filled box strung with many thin wires, he quickly recorded the paths of particles.",
      },
      {
        label: "Recording speed",
        value: "About 1,000 times",
        note: "The Nobel Foundation’s announcement says recording became about 1,000 times faster than earlier methods.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
