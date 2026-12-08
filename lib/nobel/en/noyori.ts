import type { NobelEn } from "./types";

// 野依良治の英語版。日本語のページ（laureates/noyori.ts）の訳。新しい事実は足していない。

export const NOYORI_EN: NobelEn = {
  tagline:
    "Some molecules come in two mirror-image forms, like a right and a left hand. He developed catalysts that make only the form you want, and this greatly changed how medicines are made.",
  data: [
    ["Born", "3 September 1938, Kobe"],
    [
      "Prize",
      "Nobel Prize in Chemistry 2001 (half shared with Knowles; the other half to Sharpless)",
    ],
    ["Affiliation at the time", "Nagoya University"],
    ["University", "Doctorate from Kyoto University, 1967"],
    [
      "Where he worked",
      "Professor at Nagoya University from 1972; Director of the Research Center for Materials Science, Nagoya University, from 2000",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Many molecules exist in two forms that are mirror images of each other, like a right and a left hand. The parts are the same, yet the two cannot be laid on top of each other. In living things usually only one form is active, so one form fits a cell like a glove while the other may even be harmful. The Nobel Foundation gives the thalidomide disaster of the 1960s as an example. But when such molecules are made in the ordinary way, the two forms come out mixed.",
    },
    {
      title: "How he thought about it",
      body: "The key was the catalyst, a substance that speeds up a reaction without being used up. If the catalyst itself has only the right-handed or the left-handed form, the molecules produced will have only one form too. According to the Nobel Foundation, a single molecule of such a catalyst can produce millions of molecules of the desired form. In 1968 Noyori developed a method that uses this kind of catalyst in reactions that add hydrogen to molecules.",
    },
    {
      title: "How it was confirmed",
      body: "The work of Knowles in the United States led to an industrial method for making L-DOPA, a medicine for Parkinson’s disease. Noyori developed the method further, into catalysts that can be used for many kinds of molecules. Half of the 2001 Nobel Prize in Chemistry was shared by Knowles and Noyori; the other half went to Sharpless, who developed similar catalysts for oxidation reactions.",
    },
  ],
  stories: [
    {
      title: "A fit like a glove",
      body: "The Nobel Foundation compares the relationship between a molecule’s form and the body to a hand and a glove. A right hand fits only a right-hand glove. Cells in the body, too, often accept only one form of a molecule.",
    },
    {
      title: "Millions from one",
      body: "A catalyst remains after the reaction and works again and again. The Nobel Foundation explains that one molecule of a catalyst that makes only one form can produce millions of molecules of the desired form.",
    },
    {
      title: "At Nagoya University",
      body: "Noyori received his doctorate from Kyoto University in 1967 and has been a professor of chemistry at Nagoya University since 1972. Nagoya University was also his affiliation at the time of the prize.",
    },
  ],
  impact: {
    lead: "This research is used in factories that make medicines. The Nobel Foundation explains that the three laureates’ results are used in the industrial production of many pharmaceuticals.",
    items: [
      {
        label: "Medicines produced",
        value: "Antibiotics, anti-inflammatory drugs, heart medicines and more",
        note: "The Nobel Foundation’s press release says the three laureates’ results are used in the industrial synthesis of antibiotics, anti-inflammatory drugs, heart medicines and other products.",
      },
      {
        label: "The first industrial use",
        value: "L-DOPA, a medicine for Parkinson’s disease",
        note: "The work of Knowles, who shared the prize, led to an industrial method for making L-DOPA. Noyori developed the method into catalysts that can be used for many kinds of molecules.",
      },
    ],
    moneyNote:
      "We did not find any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
