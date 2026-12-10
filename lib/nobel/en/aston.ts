import type { NobelEn } from "./types";

// フランシス・アストンの英語版。日本語のページ（laureates/aston.ts）の訳。新しい事実は足していない。

export const ASTON_EN: NobelEn = {
  tagline:
    "He built the “mass spectrograph,” which turns atoms into a beam, bends it with electric and magnetic forces and separates the atoms by weight. With this instrument he found more than 212 isotopes.",
  photoAlt: "Black-and-white portrait photograph of a man with a moustache",
  photoCaption: "Francis Aston (1922)",
  data: [
    ["Born", "1 September 1877, Harborne, near Birmingham, United Kingdom"],
    ["Died", "20 November 1945, Cambridge, United Kingdom"],
    ["Prize", "Nobel Prize in Chemistry 1922 (sole laureate)"],
    ["Affiliation at the time", "University of Cambridge"],
    [
      "Education",
      "Mason College, Birmingham (later the University of Birmingham)",
    ],
    [
      "Career",
      "A brewery laboratory; 1909: Cavendish Laboratory, Cambridge (assistant to J. J. Thomson)",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "It had become clear that radioactive elements have members of different weights (isotopes). Then do ordinary elements that give off no radioactivity also have isotopes?",
    },
    {
      title: "How he thought about it",
      body: "In 1919 Aston built the “mass spectrograph.” Atoms are made into a beam and passed through electric and magnetic forces. The lighter the atoms, the more they bend, so they separate by weight.",
    },
    {
      title: "How it was confirmed",
      body: "First he showed that neon has two isotopes. In later measurements he found more than 212 naturally occurring isotopes. He also showed the “whole-number rule”: the weights of isotopes are almost whole numbers.",
    },
  ],
  stories: [
    {
      title: "From a brewery to physics",
      body: "After studying chemistry at university, he worked for three years in a brewery laboratory. He was then drawn to physics and devised things such as a new vacuum pump.",
    },
    {
      title: "Aircraft research during the war",
      body: "During the First World War (1914–1918), at the Royal Aircraft Establishment in Farnborough, he studied how the fabric and paint of aeroplanes change in the air.",
    },
    {
      title: "Sport and music",
      body: "He was a keen sportsman, good at skiing, rock climbing, tennis and swimming. He also played the piano, violin and cello.",
    },
  ],
  impact: {
    lead: "The mass spectrograph became a tool for measuring the weight of atoms precisely. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Isotopes found",
        value: "More than 212",
        note: "The number of naturally occurring isotopes found by Aston’s measurements.",
      },
      {
        label: "Mass spectrograph",
        value: "1919",
        note: "He built it to tell isotopes apart.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of the mass spectrograph. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
