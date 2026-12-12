import type { NobelEn } from "./types";

// ウィリス・ラムの英語版。日本語のページ（laureates/lamb.ts）の訳。新しい事実は足していない。

export const LAMB_EN: NobelEn = {
  tagline:
    "By very precise measurement he found that an energy level in the hydrogen atom that should have been “one” is in fact “two,” very slightly apart. This difference is called the “Lamb shift.”",
  photoAlt: "Black-and-white portrait photograph of a man in a suit and tie",
  photoCaption: "Willis Lamb (1955)",
  data: [
    ["Born", "12 July 1913, Los Angeles, United States"],
    ["Died", "15 May 2008"],
    ["Prize", "Nobel Prize in Physics 1955 (with Kusch; one half)"],
    ["Affiliation at the time", "Stanford University (United States)"],
    [
      "Education",
      "University of California, Berkeley (graduated in chemistry 1934; doctorate in theoretical physics 1938)",
    ],
    [
      "Career",
      "1938: Columbia University; 1951: Professor, Stanford University; 1956–1962: University of Oxford; 1962: Yale University",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "In Bohr’s model of the atom, an electron emits light when it drops to a lower energy level, producing lines (a spectrum) fixed for each atom. Looked at closely, those lines were split into several lines lying close together. Dirac tried to explain this by theory.",
    },
    {
      title: "How he thought about it",
      body: "In Dirac’s theory, two particular energy levels of the hydrogen atom should be at exactly the same height and so be “one.” Lamb set out to check this by precise measurement.",
    },
    {
      title: "How it was confirmed",
      body: "In 1947 Lamb showed by precise measurement that the level that should have been “one” is in fact “two” levels of very slightly different energy. This difference came to be called the “Lamb shift.”",
    },
  ],
  stories: [
    {
      title: "From chemistry to physics",
      body: "He studied chemistry at university and graduated, then studied theoretical physics in graduate school and took his doctorate.",
    },
    {
      title: "In a laboratory at Columbia University",
      body: "The research that led to the prize was carried out at the Columbia Radiation Laboratory, with which he was associated from 1943 to 1951.",
    },
    {
      title: "To various universities",
      body: "After Stanford University he taught at the University of Oxford in the United Kingdom (1956–1962) and at Yale University in the United States (from 1962).",
    },
  ],
  impact: {
    lead: "He showed by measurement that there is a small difference between energy levels that theory held to be “the same.” Only what is stated in the sources is listed here.",
    items: [
      {
        label: "The Lamb shift",
        value: "1947",
        note: "He showed that an energy level of the hydrogen atom that should have been one is split into two.",
      },
      {
        label: "Atoms studied",
        value: "Hydrogen, deuterium, helium",
        note: "He studied the fine structure of these atoms.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
