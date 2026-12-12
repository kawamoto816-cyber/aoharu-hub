import type { NobelEn } from "./types";

// エドワード・パーセルの英語版。日本語のページ（laureates/purcell.ts）の訳。新しい事実は足していない。

export const PURCELL_EN: NobelEn = {
  tagline:
    "He moved from electrical engineering into physics and, at Harvard University, found a way to measure nuclear magnetism precisely with radio waves (nuclear magnetic resonance). Bloch made the same discovery independently at about the same time.",
  photoAlt: "Black-and-white portrait photograph of a man wearing a tie",
  photoCaption: "Edward Purcell (1952)",
  data: [
    ["Born", "30 August 1912, Taylorville, Illinois, United States"],
    ["Died", "7 March 1997"],
    ["Prize", "Nobel Prize in Physics 1952 (with Bloch; one half)"],
    ["Affiliation at the time", "Harvard University (United States)"],
    [
      "Education",
      "Purdue University (graduated in electrical engineering, 1933); Harvard University (doctorate 1938)",
    ],
    ["Career", "Taught at Harvard University; Professor of Physics from 1949"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "The protons and neutrons in an atomic nucleus behave like tiny spinning magnets and line up in a magnetic field. Was there a way to examine these tiny magnets more precisely?",
    },
    {
      title: "How he thought about it",
      body: "Radio waves can change the orientation of the nuclei. Nuclei respond only to radio waves of a frequency fixed for each element. Purcell’s group tried to detect how those radio waves are absorbed.",
    },
    {
      title: "How it was confirmed",
      body: "Purcell’s group found the absorption of “nuclear magnetic resonance” at Harvard University. In 1946, together with Bloch, a precise method of measurement that could be used to study the composition of matter was opened up.",
    },
  ],
  stories: [
    {
      title: "From electrical engineer to physics",
      body: "He studied electrical engineering at Purdue University. Even as a student he took part in research on electron diffraction.",
    },
    {
      title: "A year of study in Germany",
      body: "After graduating, he studied for a year at the technical university in Karlsruhe, Germany, as an exchange student.",
    },
    {
      title: "A science adviser to the President",
      body: "From 1957 he served as a member of a committee that advised the President of the United States on science.",
    },
  ],
  impact: {
    lead: "He opened up a way to measure nuclear magnetism precisely, which became a tool for studying the composition of matter. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "A precise method of measurement",
        value: "1946",
        note: "Together with Bloch, he developed a method for measuring nuclear magnetism precisely.",
      },
      {
        label: "Later research",
        value: "Molecular structure; low temperatures",
        note: "He used nuclear magnetism to study the structure of molecules and properties at low temperatures, among other things.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
