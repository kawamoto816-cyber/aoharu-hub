import type { NobelEn } from "./types";

// ニコラス・ブルームバーゲンの英語版。日本語のページ（laureates/bloembergen.ts）の訳。新しい事実は足していない。

export const BLOEMBERGEN_EN: NobelEn = {
  tagline:
    "He extended the use of laser light for studying atoms and molecules in detail. By combining the light of three lasers, he made a fourth.",
  data: [
    ["Born", "11 March 1920, Dordrecht, the Netherlands"],
    ["Died", "5 September 2017, Tucson, Arizona, United States"],
    ["Prize", "Nobel Prize in Physics 1981 (one quarter each with Schawlow)"],
    ["Affiliation at the time", "Harvard University (Cambridge, United States)"],
    [
      "Education",
      "1938: entered the University of Utrecht; 1943: a degree equivalent to a master’s; 1948: doctorate, Leiden University",
    ],
    [
      "Career",
      "From 1945: Harvard University (1951 associate professor, 1957 professor); retired in 1990",
    ],
  ],
  steps: [
    { title: "What was unknown", body: "Electrons in atoms and molecules sit on fixed energy steps (energy levels). When they move between steps, they give off or take in light of a particular color (frequency). So by studying light, one can learn about atoms and molecules. But ways to study them in finer detail were needed." },
    {
      title: "How he thought about it",
      body: "In the 1960s Bloembergen used laser light, whose waves are in step and have a single wavelength, to study energy levels very precisely. By combining the light of three lasers he made a fourth, widening the range of light that could be studied.",
    },
    { title: "How it was confirmed", body: "Laser spectroscopy became a tool for studying atoms and molecules in very fine detail. The Nobel Foundation’s announcement mentions that an important number in research on hydrogen (the Rydberg constant) was determined far more precisely, and that the method is also used to study how fuel burns in car engines." },
  ],
  stories: [
    {
      title: "Choosing the hardest subject",
      body: "It was only in his last years of secondary school that he was well taught in physics and chemistry. He said he chose physics because it was the hardest subject for him.",
    },
    {
      title: "Plenty of sports",
      body: "He did canoeing, sailing, swimming, rowing, skating, field hockey and other sports. Later, too, he enjoyed tennis, hiking and skiing.",
    },
    {
      title: "A first paper while still a student",
      body: "As a student at the University of Utrecht he helped with a graduate student’s research, and his first paper was published in 1940.",
    },
  ],
  impact: {
    lead: "Laser spectroscopy became a tool for studying atoms and molecules in very fine detail. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Making a fourth light",
        value: "1960s",
        note: "He combined the light of three lasers to make a fourth, widening the range of light that could be studied.",
      },
      {
        label: "Harvard University",
        value: "1945–1990",
        note: "He did research at Harvard University and served as professor of applied physics and other chairs.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
