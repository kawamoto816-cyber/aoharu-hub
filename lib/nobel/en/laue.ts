import type { NobelEn } from "./types";

// マックス・フォン・ラウエの英語版。日本語のページ（laureates/laue.ts）の訳。新しい事実は足していない。

export const LAUE_EN: NobelEn = {
  tagline:
    "In 1912 he showed that when X-rays strike a crystal, a regular pattern (a diffraction pattern) is formed. It became clear at once that X-rays are waves and that the atoms inside a crystal are arranged in a regular way.",
  photoAlt: "Black-and-white portrait of a seated man with a moustache, holding papers",
  photoCaption: "Max von Laue (1914)",
  data: [
    ["Born", "9 October 1879, near Koblenz, Germany"],
    ["Died", "April 1960, Berlin"],
    ["Prize", "Nobel Prize in Physics 1914 (sole laureate)"],
    ["Affiliation at the time", "University of Frankfurt"],
    [
      "Education",
      "Universities of Strasbourg, Göttingen and Munich. From 1902 studied under Planck at the University of Berlin; 1903: doctorate",
    ],
    [
      "Career",
      "1905: assistant to Planck; 1909: University of Munich; 1914: University of Frankfurt; 1919: professor at the University of Berlin",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "X-rays are something like invisible light that passes through objects, but what they really were was not clear. Nor had it been confirmed directly how the atoms are arranged inside a crystal.",
    },
    {
      title: "How he thought about it",
      body: "Laue had been thinking about light waves passing through regularly arranged particles. Then in 1912 he hit on the idea of treating the arrangement of atoms in a crystal as a “lattice” with gaps, so that X-rays striking it should produce a diffraction pattern.",
    },
    {
      title: "How it was confirmed",
      body: "Friedrich and Knipping carried out the experiment and, after several failures, confirmed that the idea was right. Laue explained it mathematically and published it in 1912. It became clear that X-rays are waves (electromagnetic waves), and a way opened to study the structure of crystals from the pattern.",
    },
  ],
  stories: [
    {
      title: "A discussion on a skiing trip",
      body: "According to the biographical page, Laue talked about this idea on a skiing trip with Sommerfeld, Wien and others. They objected that it would probably not work.",
    },
    {
      title: "On to the Braggs",
      body: "This discovery opened the way for the Braggs, father and son, to study the structure of crystals with X-rays.",
    },
    {
      title: "Books on relativity",
      body: "He wrote a book on the special theory of relativity in 1911 and one on the general theory of relativity in 1921. He also did research on superconductivity.",
    },
  ],
  impact: {
    lead: "The diffraction of X-rays became the starting point of methods for studying the arrangement of atoms in crystals. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Discovery published",
        value: "1912",
        note: "He showed that X-rays striking a crystal produce a diffraction pattern.",
      },
      {
        label: "Papers on relativity",
        value: "8 (1907–1911)",
        note: "The number of papers he wrote on the theory of relativity.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of the discovery of X-ray diffraction. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
