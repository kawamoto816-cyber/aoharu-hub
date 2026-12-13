import type { NobelEn } from "./types";

// マーティン・パールの英語版。日本語のページ（laureates/perl.ts）の訳。新しい事実は足していない。

export const PERL_EN: NobelEn = {
  tagline:
    "He found the “tau,” a relative of the electron about 3,500 times heavier, showing that the basic particles of matter have a third family.",
  data: [
    ["Born", "24 June 1927, New York, United States"],
    ["Died", "30 September 2014, Palo Alto, California, United States"],
    ["Prize", "Nobel Prize in Physics 1995 (one half of the prize)"],
    ["Affiliation at the time", "Stanford University (United States)"],
    ["Education", "1942: graduated from James Madison High School; 1948: Polytechnic Institute of Brooklyn (chemical engineering); 1955: doctorate in physics, Columbia University"],
    ["Career", "Engineer at an electrical company; from 1955: University of Michigan; later the accelerator center at Stanford"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "The tiny particles that make up matter come in groups like families. Two were known, the electron family and the muon family. Were there more?",
    },
    {
      title: "How he thought about it",
      body: "From 1974 to 1977 Perl and his colleagues collided electrons and positrons at the Stanford accelerator and found a new particle, the “tau.” The tau is a relative of the electron but about 3,500 times heavier.",
    },
    {
      title: "How it was confirmed",
      body: "The discovery of the tau was the first sign that the basic particles of matter have a third family.",
    },
  ],
  stories: [
    {
      title: "Loving to build things",
      body: "In the 1930s he loved machines and making things. He never had a construction set, so he built toys and models from wood.",
    },
    {
      title: "Six books at the library",
      body: "At every visit to the library he borrowed the limit of six books. He once copied out a calculus book he could not understand.",
    },
    {
      title: "Physics, not chemistry",
      body: "At about 23 a physics teacher told him, “What you are interested in is called physics, not chemistry,” and he went into physics.",
    },
  ],
  impact: {
    lead: "The discovery of the tau widened understanding of the families of basic particles. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Discovery of the tau",
        value: "Experiments in 1974–1977",
        note: "He found a new particle related to the electron but about 3,500 times heavier.",
      },
      {
        label: "A third family",
        value: "The first sign",
        note: "The Nobel Foundation’s announcement says the tau was the first sign of a third family.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
