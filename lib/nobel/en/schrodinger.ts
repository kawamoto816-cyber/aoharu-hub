import type { NobelEn } from "./types";

// エルヴィン・シュレーディンガーの英語版。日本語のページ（laureates/schrodinger.ts）の訳。新しい事実は足していない。

export const SCHRODINGER_EN: NobelEn = {
  tagline:
    "Treating the electron as a “wave,” he created the “wave equation,” which correctly calculates the energies of the electrons in an atom. Besides physics, he was also interested in philosophy and biology.",
  photoAlt: "Black-and-white portrait photograph of a man wearing glasses",
  photoCaption: "Erwin Schrödinger (1933)",
  data: [
    ["Born", "12 August 1887, Vienna, Austria"],
    ["Died", "4 January 1961"],
    ["Prize", "Nobel Prize in Physics 1933 (one half each with Dirac)"],
    ["Affiliation at the time", "Berlin University"],
    ["Education", "1906–1910: University of Vienna"],
    [
      "Career",
      "University of Zurich; 1927: Berlin University (succeeding Planck); later the Dublin Institute for Advanced Studies, Ireland",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "In Bohr’s theory of the atom, electrons give off or absorb light of fixed wavelengths when they move between fixed orbits. It explained the light of hydrogen well, but could not be extended to more complicated atoms and molecules.",
    },
    {
      title: "How he thought about it",
      body: "Schrödinger started from the idea that particles such as electrons can be thought of both as particles and as waves. He reasoned that the colours of the light an atom gives off (its spectrum) should be determined by a problem of finding the “special values” of a wave.",
    },
    {
      title: "How it was confirmed",
      body: "In the first half of 1926 he created the “wave equation,” which correctly calculates the energy levels of the electrons in an atom. This became a new form of atomic theory.",
    },
  ],
  stories: [
    {
      title: "A love of poetry and grammar",
      body: "At school, besides science, he liked the logic of the grammar of the ancient languages and German poetry. He disliked memorising data and learning from books alone.",
    },
    {
      title: "“What Is Life?”",
      body: "In 1944 he wrote the short book “What Is Life?”, which is well known. Besides physics, he was interested in philosophy and biology.",
    },
    {
      title: "Research on colour vision too",
      body: "Besides his main work in physics, he also studied the heat of solids, the light of atoms, and how people perceive colour.",
    },
  ],
  impact: {
    lead: "The wave equation opened a new way of calculating atoms and molecules, and became one of the foundations of quantum mechanics (the physics of the world of atoms). Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Wave equation",
        value: "1926",
        note: "It correctly calculated the energy levels of the electrons in an atom.",
      },
      {
        label: "The book “What Is Life?”",
        value: "1944",
        note: "A well-known short book.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
