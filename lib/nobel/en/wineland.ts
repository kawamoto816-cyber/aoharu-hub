import type { NobelEn } from "./types";

// デービッド・ワインランドの英語版。日本語のページ（laureates/wineland.ts）の訳。新しい事実は足していない。

export const WINELAND_EN: NobelEn = {
  tagline:
    "An American physicist who developed ways to trap single charged atoms and control them with light. He still builds model airplanes.",
  data: [
    ["Born", "24 February 1944, Milwaukee, Wisconsin, United States"],
    ["Prize", "Nobel Prize in Physics 2012 (one half each with Haroche)"],
    ["Affiliation at the time", "NIST and University of Colorado (Boulder, United States)"],
    ["Education", "UC Davis; UC Berkeley (physics); 1970 doctorate, Harvard University"],
    ["Career", "Research under Dehmelt in Seattle; from 1975 National Bureau of Standards (later NIST)"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Single atoms and particles of light have strange “quantum” properties unlike ordinary objects. But touching their surroundings destroys those properties quickly, so isolating and studying just one was very hard.",
    },
    {
      title: "How he thought about it",
      body: "From the late 1970s Wineland developed ways to trap electrically charged atoms (ions) and measure and control them with light. From the 1980s Haroche developed ways to trap particles of light (photons) between mirrors and measure them by sending atoms through.",
    },
    {
      title: "How it was confirmed",
      body: "The Nobel Foundation’s announcement says these methods may lead to a new kind of quantum computer and clocks more than a hundred times more precise than today’s caesium clocks.",
    },
  ],
  stories: [
    {
      title: "Model airplanes",
      body: "He built model airplanes as a child and still builds them in the evenings.",
    },
    {
      title: "A car at 14",
      body: "He bought his first car at 14 and took it apart and fixed it before he could legally drive.",
    },
    {
      title: "“25 geniuses and me”",
      body: "In a graduate class of 26 he worried about “25 geniuses and me,” but found most classmates were ordinary, motivated students.",
    },
  ],
  impact: {
    lead: "Handling single quantum particles opened paths to quantum computers and precise clocks. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Trapping ions",
        value: "From the late 1970s",
        note: "He developed ways to trap charged atoms and measure and control them with light.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
