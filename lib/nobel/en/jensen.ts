import type { NobelEn } from "./types";

// ハンス・イェンゼンの英語版。日本語のページ（laureates/jensen.ts）の訳。新しい事実は足していない。

export const JENSEN_EN: NobelEn = {
  tagline:
    "A German physicist who proposed that the protons and neutrons in an atomic nucleus, like electrons, are arranged in “shells” of different energy.",
  data: [
    ["Born", "25 June 1907, Hamburg, Germany"],
    ["Died", "11 February 1973"],
    [
      "Prize",
      "Nobel Prize in Physics 1963 (with Goeppert Mayer; one quarter)",
    ],
    ["Affiliation at the time", "University of Heidelberg (Germany)"],
    [
      "Education",
      "Universities of Hamburg and Freiburg; doctorate in Hamburg, 1932",
    ],
    [
      "Career",
      "1941: Professor of Theoretical Physics, Technical University of Hannover; 1949: Professor, University of Heidelberg",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "An atom consists of a nucleus made of protons and neutrons (nucleons) and the electrons around it. The electrons are arranged in “shells,” each holding a fixed number.",
    },
    {
      title: "How he thought about it",
      body: "It became clear that a nucleus is especially stable when the number of nucleons in it is like the numbers at which the electron shells are exactly full.",
    },
    {
      title: "How it was confirmed",
      body: "In 1949 Jensen and Goeppert Mayer developed a model in which nucleons, too, are arranged in shells of different energy. The model was based on observations of the directions in which nucleons rotate about their own axes and about the centre of the nucleus.",
    },
  ],
  stories: [
    {
      title: "A gardener’s son",
      body: "He was born in Hamburg, the son of a gardener. At university he studied physics, mathematics, physical chemistry and philosophy.",
    },
    {
      title: "Around American universities",
      body: "From 1951 he served as a visiting professor at American universities, including Wisconsin, Princeton and California.",
    },
    {
      title: "Editing a physics journal",
      body: "From 1955 he was co-editor, with Haxel, of the physics journal Zeitschrift für Physik.",
    },
  ],
  impact: {
    lead: "He explained how the nucleons in an atomic nucleus are arranged, using the idea of “shells.” Only what is stated in the sources is listed here.",
    items: [
      {
        label: "The nuclear shell model",
        value: "1949",
        note: "Together with Goeppert Mayer, he developed a model in which nucleons are arranged in shells.",
      },
      {
        label: "University of Heidelberg",
        value: "From 1949",
        note: "He continued his research and teaching as a professor at the University of Heidelberg.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
