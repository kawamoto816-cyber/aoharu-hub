import type { NobelEn } from "./types";

// カール・アンダーソンの英語版。日本語のページ（laureates/canderson.ts）の訳。新しい事実は足していない。

export const CANDERSON_EN: NobelEn = {
  tagline:
    "By examining the “tracks” that cosmic rays leave in a cloud chamber, he found the “positron,” a particle with the same mass as the electron but positive charge. It was the first “antiparticle” confirmed by experiment.",
  photoAlt:
    "Black-and-white photograph of a man standing in front of experimental apparatus connected with many wires",
  photoCaption: "Carl Anderson with his apparatus (1937)",
  data: [
    ["Born", "3 September 1905, New York, United States"],
    ["Died", "11 January 1991"],
    ["Prize", "Nobel Prize in Physics 1936 (one half each with Hess)"],
    ["Affiliation at the time", "California Institute of Technology"],
    [
      "Education",
      "California Institute of Technology (degree in physics and engineering 1927; doctorate 1930)",
    ],
    [
      "Career",
      "1933: Assistant Professor, California Institute of Technology; 1939: Professor of Physics",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "From the theory of quantum mechanics, Dirac had predicted that all matter has a “mirror-image” counterpart (antimatter). Do such particles really exist?",
    },
    {
      title: "How he thought about it",
      body: "In 1930 Anderson began research on cosmic rays together with Millikan. With an instrument called the cloud chamber, the path of a cosmic ray particle shows up as a “track.” Anderson examined these tracks.",
    },
    {
      title: "How it was confirmed",
      body: "In 1932 he found the track of a particle with about the same mass as the electron but with positive charge. This was the first antiparticle confirmed by experiment, and it was named the “positron.”",
    },
  ],
  stories: [
    {
      title: "A family of Swedish descent",
      body: "He was born in New York. His parents were of Swedish descent.",
    },
    {
      title: "Studying and teaching at the same university",
      body: "He took his degree and doctorate at the California Institute of Technology and stayed on there as research fellow, assistant professor and professor.",
    },
    {
      title: "Positrons being created too",
      body: "In 1933, together with Neddermeyer, he gave the first direct proof that positrons are created when gamma rays pass through matter.",
    },
  ],
  impact: {
    lead: "The discovery of the positron showed by experiment that the “antimatter” predicted by Dirac really exists. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Discovery of the positron",
        value: "1932",
        note: "Found by examining the tracks of cosmic ray particles in a cloud chamber.",
      },
      {
        label: "Start of research on cosmic rays",
        value: "1930",
        note: "Begun together with Millikan.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
