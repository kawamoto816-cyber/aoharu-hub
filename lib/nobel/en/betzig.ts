import type { NobelEn } from "./types";

// エリック・ベツィグの英語版。日本語のページ（laureates/betzig.ts）の訳。新しい事実は足していない。

export const BETZIG_EN: NobelEn = {
  tagline:
    "An American physicist who beat the light microscope’s limit by lighting single molecules and combining images. As a child he drew spacecraft designs.",
  data: [
    ["Born", "13 January 1960, Ann Arbor, Michigan, United States"],
    ["Prize", "Nobel Prize in Chemistry 2014 (one third each with Hell and Moerner)"],
    ["Affiliation at the time", "Janelia Research Campus, Howard Hughes Medical Institute (United States)"],
    ["Education", "1983 Caltech (physics); 1988 doctorate, Cornell University"],
    ["Career", "Bell Laboratories; work at a company; from 2005 Janelia Research Campus"],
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
      title: "Spacecraft designs",
      body: "As a boy he drew detailed spacecraft designs, which his fifth-grade teacher hung in the school corridors.",
    },
    {
      title: "A science kit",
      body: "In third grade he and a friend built batteries and did experiments with a monthly science kit.",
    },
    {
      title: "A reply from a scientist",
      body: "He wrote to a university scientist about quarks and was thrilled to get a reply.",
    },
  ],
  impact: {
    lead: "Super-resolution microscopy opened the way to seeing molecules directly inside cells. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Single-molecule method",
        value: "2006",
        note: "He first used the method of lighting single molecules and combining images.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
