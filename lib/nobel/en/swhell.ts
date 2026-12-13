import type { NobelEn } from "./types";

// シュテファン・ヘルの英語版。日本語のページ（laureates/swhell.ts）の訳。新しい事実は足していない。

export const SWHELL_EN: NobelEn = {
  tagline:
    "A German physicist who built the STED microscope, using two beams of light to beat the light microscope’s limit. In vacations he rewrote textbooks in notebooks to learn.",
  data: [
    ["Born", "23 December 1962, Arad, Romania"],
    ["Prize", "Nobel Prize in Chemistry 2014 (one third each with Betzig and Moerner)"],
    ["Affiliation at the time", "Max Planck Institute for Biophysical Chemistry (Göttingen) and German Cancer Research Center (Heidelberg)"],
    ["Education", "From 1981 Heidelberg University (physics); 1990 doctorate"],
    ["Career", "EMBL; University of Turku, Finland; University of Oxford; from 1997 Max Planck Institute, Göttingen"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Light microscopes were thought unable to resolve anything smaller than about half the wavelength of light (about 0.2 micrometres), a limit stated by Abbe in 1873.",
    },
    {
      title: "How he thought about it",
      body: "The three overcame this limit using glowing (fluorescent) molecules. In 2000 Hell created a method (STED) in which one beam makes molecules glow and another switches off the glow everywhere except a tiny spot. Betzig and Moerner laid the foundation for switching single molecules on and off and combining many images; Betzig first used it in 2006.",
    },
    {
      title: "How it was confirmed",
      body: "The Nobel Foundation’s announcement says these microscopes let scientists watch synapses forming between brain nerve cells, proteins gathering in Parkinson’s and Alzheimer’s disease, and proteins in fertilized eggs as they divide.",
    },
  ],
  stories: [
    {
      title: "The weight of an atom",
      body: "He was amazed to learn from his chemistry teacher that most of an atom’s mass is in the tiny nucleus.",
    },
    {
      title: "Rewriting textbooks",
      body: "During vacations he rewrote textbooks in notebooks to grasp the core idea of each subject.",
    },
    {
      title: "“Aliens”",
      body: "He called confusing microscope images “aliens,” after characters in a computer game.",
    },
  ],
  impact: {
    lead: "Super-resolution microscopy opened the way to seeing molecules directly inside cells. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "STED microscope",
        value: "2000",
        note: "He built a microscope that uses two beams to make only a tiny spot glow.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
