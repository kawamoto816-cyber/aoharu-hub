import type { NobelEn } from "./types";

// ノーマン・ラムジーの英語版。日本語のページ（laureates/ramsey.ts）の訳。新しい事実は足していない。

export const RAMSEY_EN: NobelEn = {
  tagline:
    "A physicist who made measurements of atoms extremely precise, laying the basis for the atomic clocks that define today’s “second.”",
  data: [
    ["Born", "27 August 1915, Washington, D.C., United States"],
    ["Died", "4 November 2011, Wayland, Massachusetts, United States"],
    ["Prize", "Nobel Prize in Physics 1989 (one half of the prize)"],
    ["Affiliation at the time", "Harvard University (United States)"],
    ["Education", "1935: graduated from Columbia University; physics at the University of Cambridge, England; doctoral research under Rabi at Columbia"],
    ["Career", "1946: first head of physics at Brookhaven National Laboratory; from 1947: Harvard University (taught for 40 years, retired 1986)"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Atoms absorb radio waves of only particular frequencies. Measuring those frequencies reveals a lot about atoms and can be used for clocks. But earlier methods had limits on how precisely they could measure.",
    },
    {
      title: "How he thought about it",
      body: "In 1949 Ramsey devised a method of applying radio waves at two separated places along the atoms’ path. The pattern formed where the two waves overlap became sharper, so measurements became far more precise.",
    },
    {
      title: "How it was confirmed",
      body: "This method became the basis of the cesium atomic clock. Since 1967 one second has been defined as 9,192,631,770 oscillations of the cesium atom. The hydrogen maser that Ramsey and colleagues built has also been used for things like measuring the movement of continents.",
    },
  ],
  stories: [
    {
      title: "Finishing high school at 15",
      body: "He skipped two grades and graduated from high school at 15.",
    },
    {
      title: "Learning physics could be a job",
      body: "At Columbia he won mathematics contests every year. After graduating in 1935 he discovered that being a physicist was a possible career.",
    },
    {
      title: "From one essay",
      body: "An essay he wrote for his tutor at Cambridge got him interested in research on beams of atoms and molecules.",
    },
  ],
  impact: {
    lead: "Ramsey’s method gave rise to the atomic clocks that set the world’s time standard. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "The separated-fields method",
        value: "1949",
        note: "By applying radio waves to atoms at two separated places, he made very precise measurement possible.",
      },
      {
        label: "The cesium atomic clock",
        value: "The standard for the second",
        note: "The Nobel Foundation’s announcement says cesium atomic clocks based on this method are the time standard.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
