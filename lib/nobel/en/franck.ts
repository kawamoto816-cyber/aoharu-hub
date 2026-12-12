import type { NobelEn } from "./types";

// ジェイムス・フランクの英語版。日本語のページ（laureates/franck.ts）の訳。新しい事実は足していない。
// 3つ目の話は、戦争にかかわる部分を訳さず、光合成の研究のことだけにしている（ノーベル賞ページの決まり）。

export const FRANCK_EN: NobelEn = {
  tagline:
    "With Hertz, he fired electrons at the atoms of a gas and showed that an atom takes in only fixed amounts of energy. The experiment supported Bohr’s model of the atom.",
  photoAlt: "Black-and-white portrait photograph of a man with a moustache",
  photoCaption: "James Franck (1925)",
  data: [
    ["Born", "26 August 1882, Hamburg, Germany"],
    ["Died", "21 May 1964, Göttingen, Germany (during a visit)"],
    [
      "Prize",
      "Nobel Prize in Physics 1925 (shared with Hertz; actually presented in 1926)",
    ],
    ["Affiliation at the time", "Göttingen University"],
    ["Education", "Heidelberg; University of Berlin (doctorate 1906)"],
    [
      "Career",
      "1920: Professor, Göttingen University; 1933: to the United States; 1938: Professor, University of Chicago",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Bohr had proposed that the electrons in an atom can have only certain fixed energies. Could this idea be confirmed by experiment?",
    },
    {
      title: "How they thought about it",
      body: "In 1914 Franck and Hertz applied a voltage across a tube containing a thin gas, so that electrons ran through it and struck the atoms of the gas. They then examined how the current changed as the voltage was raised.",
    },
    {
      title: "How it was confirmed",
      body: "The current rose up to a certain voltage and then dropped suddenly. This was because the electrons struck the atoms and handed over only a fixed amount of energy. Bohr’s idea that the energy of an atom takes only separate values was supported by experiment.",
    },
  ],
  stories: [
    {
      title: "A teacher at Göttingen",
      body: "From 1920 to 1933 he worked at Göttingen University together with Max Born. He taught many students who later became prominent, including Blackett and Oppenheimer.",
    },
    {
      title: "Resigning in protest",
      body: "In 1933 he resigned from Göttingen University in protest against the Nazi regime. He was one of the first to speak out openly against the racial laws. He then moved to the United States.",
    },
    {
      title: "Research on photosynthesis",
      body: "In later years he took up research on photosynthesis.",
    },
  ],
  impact: {
    lead: "The experiment on collisions between electrons and atoms became important evidence that the energy of an atom takes separate values. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "The experiment",
        value: "1914",
        note: "With Hertz, he studied collisions between electrons and atoms in a tube containing gas.",
      },
      {
        label: "Research on photosynthesis",
        value: "Until 1956",
        note: "He led a research group on photosynthesis at the University of Chicago.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this experiment. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
