import type { NobelEn } from "./types";

// ジョセフ・アーランガーの英語版。日本語のページ（laureates/erlanger.ts）の訳。新しい事実は足していない。

export const ERLANGER_EN: NobelEn = {
  tagline:
    "Together with his former student Gasser, he made clear that nerve fibres come in types of different thickness, and that the thicker a fibre is, the faster it carries signals.",
  photoAlt: "Black-and-white portrait photograph of a man wearing round glasses",
  photoCaption: "Joseph Erlanger",
  data: [
    ["Born", "5 January 1874, San Francisco, California, United States"],
    ["Died", "5 December 1965"],
    [
      "Prize",
      "Nobel Prize in Physiology or Medicine 1944 (one half each with Gasser)",
    ],
    [
      "Affiliation at the time",
      "Washington University (St. Louis, United States)",
    ],
    [
      "Education",
      "University of California (chemistry); Johns Hopkins University (M.D. 1899)",
    ],
    [
      "Career",
      "1906: first Professor of Physiology, University of Wisconsin; 1910: Professor of Physiology, Washington University",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Nerve signals are carried by weak electric currents and by chemical substances. A nerve is a bundle of many fine fibres. Does every single fibre work in the same way?",
    },
    {
      title: "How he thought about it",
      body: "In 1922 Erlanger, together with his former student Gasser, began to study the electrical signals travelling along nerves using a cathode ray oscillograph (an instrument that displays electrical changes on a screen).",
    },
    {
      title: "How it was confirmed",
      body: "In research during the 1920s they divided nerve fibres into types of different thickness and showed that the thicker a fibre is, the faster it carries signals.",
    },
  ],
  stories: [
    {
      title: "Sharing the prize with a student",
      body: "When he was a professor at the University of Wisconsin, Gasser was one of his students. The two later did research together and received the Nobel Prize together in 1944.",
    },
    {
      title: "An instrument for measuring blood pressure",
      body: "He studied how the sphygmomanometer works and devised one that could record blood pressure.",
    },
    {
      title: "From chemistry to medicine",
      body: "After studying chemistry at the University of California, he studied medicine at Johns Hopkins University.",
    },
  ],
  impact: {
    lead: "The discovery of the different functions of nerve fibres advanced the understanding of how nerves work. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Year they began using the oscillograph",
        value: "1922",
        note: "Used to study the electrical signals travelling along nerves.",
      },
      {
        label: "What was found",
        value: "Thicker fibres are faster",
        note: "They divided nerve fibres by thickness and showed that thicker ones carry signals faster.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
