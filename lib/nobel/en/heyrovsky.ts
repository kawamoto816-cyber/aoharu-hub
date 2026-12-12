import type { NobelEn } from "./types";

// ヤロスラフ・ヘイロフスキーの英語版。日本語のページ（laureates/heyrovsky.ts）の訳。新しい事実は足していない。

export const HEYROVSKY_EN: NobelEn = {
  tagline:
    "A Czech chemist who created a method for finding out which substances are dissolved in a liquid, and how much, simply by passing electricity through it and measuring the current.",
  photoAlt:
    "Black-and-white portrait photograph of a man wearing glasses and a tie",
  photoCaption: "Jaroslav Heyrovský",
  data: [
    ["Born", "20 December 1890, Prague (now the Czech Republic)"],
    ["Died", "27 March 1967"],
    ["Prize", "Nobel Prize in Chemistry 1959 (sole laureate)"],
    [
      "Affiliation at the time",
      "Polarographic Institute of the Czechoslovak Academy of Science (Prague)",
    ],
    [
      "Education",
      "Czech University of Prague; 1910–1914: University College, London; doctorate in Prague, 1918",
    ],
    [
      "Career",
      "1922: Associate Professor, Charles University; 1926: the first Professor of Physical Chemistry at the same university; 1950: Director of the newly founded Polarographic Institute",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Chemical change and electricity are closely connected. Reactions in which substances give up or take on electrons (oxidation and reduction) are an example. Could electricity be used to measure which substances are dissolved in a liquid, and how much of each?",
    },
    {
      title: "How he thought about it",
      body: "In 1922 Heyrovský devised a method in which two electrodes are placed in the liquid. For one of them he used an electrode from which mercury falls drop by drop.",
    },
    {
      title: "How it was confirmed",
      body: "As the voltage is raised, a reaction takes place at a voltage fixed for each substance and the current suddenly rises. The height of the rise depends on the amount (concentration) of that substance. The voltage tells you which substance it is, and the height of the current tells you how much.",
    },
  ],
  stories: [
    {
      title: "The son of a law professor",
      body: "He was born the fifth child of a professor who taught Roman law at the Czech University of Prague.",
    },
    {
      title: "Meeting electrochemistry in London",
      body: "From 1910 to 1914 he studied at University College, London, under Ramsay and others. He was especially attracted to research in electrochemistry under Professor Donnan.",
    },
    {
      title: "A method for a lifetime",
      body: "After creating this method in 1922, he devoted all his research to developing this new field of electrochemistry and built up a school of Czech researchers.",
    },
  ],
  impact: {
    lead: "He opened the way to finding out the kinds and amounts of substances in a liquid simply by electrical measurement. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Year the method was created",
        value: "1922",
        note: "A method for finding out by electrical measurement whether a substance is present in a liquid and how much.",
      },
      {
        label: "The institute",
        value: "1950",
        note: "He became Director of the newly founded Polarographic Institute.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
