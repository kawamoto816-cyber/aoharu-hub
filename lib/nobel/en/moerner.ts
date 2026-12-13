import type { NobelEn } from "./types";

// ウィリアム・モーナーの英語版。日本語のページ（laureates/moerner.ts）の訳。新しい事実は足していない。

export const MOERNER_EN: NobelEn = {
  tagline:
    "An American chemist who opened the way to detecting light from a single molecule, laying the foundation for super-resolution microscopy. He won a middle-school science fair grand prize.",
  data: [
    ["Born", "24 June 1953, Pleasanton, California, United States"],
    ["Prize", "Nobel Prize in Chemistry 2014 (one third each with Betzig and Hell)"],
    ["Affiliation at the time", "Stanford University (United States)"],
    ["Education", "1975 Washington University in St. Louis (physics, electrical engineering, mathematics); 1982 doctorate, Cornell University"],
    ["Career", "1981–95 IBM Almaden Research Center; 1995–98 UC San Diego; from 1998 Stanford University"],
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
      title: "Oil viscosity",
      body: "At an eighth-grade science fair he won the grand prize by measuring motor-oil viscosity from flow times.",
    },
    {
      title: "“Weo”",
      body: "College friends nicknamed him “Weo,” from a slogan printed on grocery bags.",
    },
    {
      title: "Skiing on a small hill",
      body: "A beginner skier from Texas, he learned on a small hill near his university.",
    },
  ],
  impact: {
    lead: "Super-resolution microscopy opened the way to seeing molecules directly inside cells. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Light from one molecule",
        value: "Foundation",
        note: "His single-molecule research laid the foundation for super-resolution microscopy.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
