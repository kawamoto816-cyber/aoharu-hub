import type { NobelEn } from "./types";

// ブルース・ボイトラーの英語版。日本語のページ（laureates/beutler.ts）の訳。新しい事実は足していない。

export const BEUTLER_EN: NobelEn = {
  tagline:
    "A physician-scientist who found, in mice, the immune sensor (Toll-like receptor) that detects bacteria. As a child he raised many animals.",
  data: [
    ["Born", "29 December 1957, Chicago, Illinois, United States"],
    ["Prize", "Nobel Prize in Physiology or Medicine 2011 (one quarter each with Hoffmann)"],
    ["Affiliation at the time", "UT Southwestern Medical Center and The Scripps Research Institute (United States)"],
    ["Education", "Entered University of Chicago medical school at 19 in 1977; 1981 medical degree"],
    ["Career", "UT Southwestern Medical Center; from 1983 Rockefeller University; from 1986 UT Southwestern; from 2011 professor there"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "The body has two lines of defense: “innate immunity,” which fights invaders first, and “adaptive immunity,” which remembers and targets them. How innate immunity notices invaders, and how the two connect, was a mystery.",
    },
    {
      title: "How he thought about it",
      body: "In 1996 Hoffmann found that fruit flies lacking the Toll gene could not defend against bacteria or fungi. In 1998 Beutler showed in mice that a similar receptor (a Toll-like receptor) is the sensor for a bacterial component. In 1973 Steinman had discovered the “dendritic cell,” which switches on adaptive immunity.",
    },
    {
      title: "How it was confirmed",
      body: "The Nobel Foundation’s announcement says the discoveries can lead to better vaccines, ways to boost the immune system against cancer, and prevention and treatment of infections and inflammatory diseases.",
    },
  ],
  stories: [
    {
      title: "“Who did that?”",
      body: "When very young, seeing fresh snow for the first time, he asked, “Who did that?”",
    },
    {
      title: "Many animals",
      body: "As a child he raised dogs, ducks, rabbits, mice, chameleons, tropical fish, turtles and zebra finches, and watched their behavior.",
    },
    {
      title: "Bach’s music",
      body: "At 15 he heard Bach’s St Matthew Passion live, was deeply moved, and began collecting choral records.",
    },
  ],
  impact: {
    lead: "Discovering the immune system’s switches greatly advanced research on vaccines and treatments. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Toll-like receptor",
        value: "1998",
        note: "He found in mice the receptor that senses a bacterial component.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
