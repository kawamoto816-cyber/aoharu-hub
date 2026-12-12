import type { NobelEn } from "./types";

// アーチャー・マーティンの英語版。日本語のページ（laureates/amartin.ts）の訳。新しい事実は足していない。

export const AMARTIN_EN: NobelEn = {
  tagline:
    "Together with Synge, he created “chromatography,” a method that separates mixed substances by the different speeds at which they travel. He later also developed a method that uses gas.",
  photoAlt:
    "Black-and-white photograph of a man with glasses and a moustache",
  photoCaption: "Archer Martin (1958)",
  data: [
    ["Born", "1 March 1910, London, United Kingdom"],
    ["Died", "28 July 2002"],
    ["Prize", "Nobel Prize in Chemistry 1952 (with Synge; one half)"],
    [
      "Affiliation at the time",
      "National Institute for Medical Research (London), United Kingdom",
    ],
    ["Education", "University of Cambridge (graduated 1932)"],
    [
      "Career",
      "1938: Wool Industries Research Association, Leeds; 1948: Medical Research Council; 1952: Head of the Division of Physical Chemistry, National Institute for Medical Research",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "When a drop of liquid containing a mixture of substances falls on paper, the stain spreads. Because different substances spread at different speeds, a pattern of different colours forms. Could this difference be used to separate a mixture properly?",
    },
    {
      title: "How he thought about it",
      body: "From 1938 Martin worked with Synge at the Wool Industries Research Association in Leeds. There they created “partition chromatography,” a method that separates substances by the different speeds at which each one travels.",
    },
    {
      title: "How it was confirmed",
      body: "In the 1940s Martin and Synge used this method to separate mixed substances and make it possible to examine what they contain. It was used in studies of amino acids, among others, and later he also developed a method using gas together with James.",
    },
  ],
  stories: [
    {
      title: "He had meant to be a chemical engineer",
      body: "He first intended to become a chemical engineer, but under the influence of Haldane he specialised in biochemistry.",
    },
    {
      title: "His first research",
      body: "His first research as a student examined the electrical properties of crystals, from the way a metal plate is attracted to a crystal immersed in liquid air.",
    },
    {
      title: "Starting from wool research",
      body: "At the laboratory in Leeds he and Synge at first studied how wool felts.",
    },
  ],
  impact: {
    lead: "He created a method for separating and examining mixed substances, which came to be widely used in chemical and biological research. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Chromatography",
        value: "1940s",
        note: "Together with Synge, he created a method for separating mixed substances and examining what they contain.",
      },
      {
        label: "A method using gas",
        value: "Gas-liquid chromatography",
        note: "He later developed it together with James.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
