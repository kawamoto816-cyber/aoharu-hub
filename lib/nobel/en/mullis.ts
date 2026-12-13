import type { NobelEn } from "./types";

// キャリー・マリスの英語版。日本語のページ（laureates/mullis.ts）の訳。新しい事実は足していない。

export const MULLIS_EN: NobelEn = {
  tagline:
    "A chemist who came up with a way (PCR) to multiply a tiny amount of DNA millions of times in a short time. The idea came to him while driving on a mountain road at night.",
  data: [
    ["Born", "28 December 1944, Lenoir, North Carolina, United States"],
    ["Died", "7 August 2019, Newport Beach, California, United States"],
    ["Prize", "Nobel Prize in Chemistry 1993 (one half each with Smith)"],
    ["Affiliation at the time", "La Jolla, California, United States"],
    ["Education", "Georgia Institute of Technology (chemistry); from 1966 biochemistry at the University of California, Berkeley (doctorate)"],
    ["Career", "Making DNA building blocks at Cetus Corporation; later a consultant and writer"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "The blueprint of living things is stored in DNA. But studying DNA required a lot of it. Could a tiny amount of DNA be multiplied into a lot?",
    },
    {
      title: "How he thought about it",
      body: "In PCR, presented in 1985, heat first separates the two strands of DNA. Building blocks attach, and an enzyme (DNA polymerase) makes new strands. Repeating this doubles the DNA each time.",
    },
    {
      title: "How it was confirmed",
      body: "With PCR, DNA can be multiplied millions of times in a test tube. The Nobel Foundation’s announcement says it is used in virus testing, research on hereditary diseases, analyzing DNA from a drop of blood or a hair at a crime scene, and studying DNA from ancient life.",
    },
  ],
  stories: [
    {
      title: "Learning at Georgia Tech",
      body: "He said he learned most of the useful things, such as mathematics, physics and chemistry, during his four years at Georgia Tech.",
    },
    {
      title: "An idea on a night drive",
      body: "One spring night, while driving on a mountain road in California, he came up with the idea of PCR.",
    },
    {
      title: "A doctorate at Berkeley",
      body: "In 1966 he moved to Berkeley, California, and did doctoral research in biochemistry.",
    },
  ],
  impact: {
    lead: "PCR became an essential method for all kinds of research and testing involving DNA. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "The PCR method",
        value: "1985",
        note: "He presented a method for quickly multiplying a small amount of DNA.",
      },
      {
        label: "Millions of times",
        value: "In a test tube",
        note: "The Nobel Foundation’s announcement says PCR can multiply part of a DNA molecule millions of times in a test tube.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
