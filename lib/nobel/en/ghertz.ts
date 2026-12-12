import type { NobelEn } from "./types";

// グスタフ・ヘルツの英語版。日本語のページ（laureates/ghertz.ts）の訳。新しい事実は足していない。
// 1つ目の話は、戦争にかかわる部分を訳していない（ノーベル賞ページの決まり）。

export const GHERTZ_EN: NobelEn = {
  tagline:
    "With Franck, he fired electrons at the atoms of a gas and supported Bohr’s model of the atom by experiment. Later he also devised a way to separate the isotopes of neon.",
  photoAlt: "Black-and-white portrait photograph of a man",
  photoCaption: "Gustav Hertz (around 1925)",
  data: [
    ["Born", "22 July 1887, Hamburg, Germany"],
    ["Died", "30 October 1975, Berlin, East Germany"],
    [
      "Prize",
      "Nobel Prize in Physics 1925 (shared with Franck; actually presented in 1926)",
    ],
    ["Affiliation at the time", "Halle University"],
    [
      "Education",
      "Universities of Göttingen, Munich and Berlin (graduated 1911)",
    ],
    [
      "Career",
      "1920–1925: research laboratory of Philips in the Netherlands; 1925: Halle University; 1928: Technical University of Berlin",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Bohr had proposed that the electrons in an atom can have only certain fixed energies. Could this idea be confirmed by experiment?",
    },
    {
      title: "How they thought about it",
      body: "From 1913 Hertz began research with Franck on firing electrons at atoms. In 1914 they applied a voltage across a tube containing a thin gas, ran electrons through it and examined the current that flowed.",
    },
    {
      title: "How it was confirmed",
      body: "At a certain voltage the current dropped suddenly. This was because the electrons handed over only a fixed amount of energy to the atoms. The result agreed exactly with Bohr’s idea of the atom.",
    },
  ],
  stories: [
    {
      title: "Back to Berlin",
      body: "In 1917 he returned to the University of Berlin and continued his research.",
    },
    {
      title: "Research at a lamp company",
      body: "From 1920 to 1925 he worked in the research laboratory of the Philips incandescent lamp factory in the Netherlands.",
    },
    {
      title: "Separating isotopes",
      body: "After returning to Berlin in 1928, he devised a way to separate the isotopes of neon by repeating diffusion over many stages. His two sons also became physicists.",
    },
  ],
  impact: {
    lead: "The experiment on collisions between electrons and atoms became important evidence that the energy of an atom takes separate values. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "The experiment",
        value: "1914",
        note: "With Franck, he studied collisions between electrons and atoms in a tube containing gas.",
      },
      {
        label: "Separating the isotopes of neon",
        value: "From 1928",
        note: "He devised a method that repeats diffusion over many stages.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this experiment. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
