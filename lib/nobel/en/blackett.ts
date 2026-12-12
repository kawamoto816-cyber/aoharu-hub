import type { NobelEn } from "./types";

// パトリック・ブラケットの英語版。日本語のページ（laureates/blackett.ts）の訳。新しい事実は足していない。

export const BLACKETT_EN: NobelEn = {
  tagline:
    "He linked a cloud chamber to Geiger counters and so made a device in which cosmic rays take their own photographs. He captured pairs of electrons and positrons being born from light.",
  photoAlt: "Black-and-white portrait photograph of a man in a suit",
  photoCaption: "Patrick Blackett (1948)",
  data: [
    ["Born", "18 November 1897, London, United Kingdom"],
    ["Died", "13 July 1974"],
    ["Prize", "Nobel Prize in Physics 1948 (sole laureate)"],
    ["Affiliation at the time", "Manchester University (United Kingdom)"],
    [
      "Education",
      "University of Cambridge (studied physics under Rutherford; graduated 1921)",
    ],
    [
      "Career",
      "1924–1925: research with Franck in Göttingen, Germany; 1933: Professor, Birkbeck College, London; 1937: Professor, Manchester University; 1953: head of the Physics Department, Imperial College",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "A cloud chamber is an instrument in which a trail of mist is left behind when a small charged particle passes through. Nobody knows when a particle from space (a cosmic ray) will pass. How can a photograph be taken at the very moment a particle passes?",
    },
    {
      title: "How he thought about it",
      body: "In 1932 Blackett, together with Occhialini, linked a cloud chamber to Geiger counters. The chamber was made to operate only when two counters detected a particle at the same time, so that the photograph was taken exactly when the particle passed.",
    },
    {
      title: "How it was confirmed",
      body: "In the spring of 1933 he obtained photographs in which positive electrons (positrons) and negative electrons come out in about equal numbers, like a “shower.” This confirmed Anderson’s discovery of the positron and showed “pair production,” in which a pair consisting of an electron and a positron is born from gamma rays (light).",
    },
  ],
  stories: [
    {
      title: "A photograph of nitrogen turning into oxygen",
      body: "In 1924, using a cloud chamber, he was the first to photograph a nitrogen nucleus turning into a relative (an isotope) of oxygen.",
    },
    {
      title: "Letting cosmic rays take the photograph",
      body: "The cloud chamber linked to counters was described as a fine invention that lets cosmic rays take their own photographs.",
    },
    {
      title: "To an observatory on a mountain",
      body: "Blackett’s group in Manchester found a new kind of particle in 1947. Afterwards, in order to work at a height where cosmic rays are strong, they carried the magnet and cloud chamber to the Pic du Midi Observatory in the Pyrenees. Later he also studied the history of the Earth’s magnetic field from the magnetism preserved in rocks.",
    },
  ],
  impact: {
    lead: "Using the cloud chamber, he turned what happens in cosmic rays and inside atomic nuclei into photographs that can be seen. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Linking counters and the cloud chamber",
        value: "1932",
        note: "Photographs could now be taken exactly when a particle passed.",
      },
      {
        label: "Pairs of electrons and positrons",
        value: "1933",
        note: "He showed that pairs of electrons and positrons are formed from high-energy light.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
