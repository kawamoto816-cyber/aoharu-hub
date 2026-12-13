import type { NobelEn } from "./types";

// ジェラール・ムールーの英語版。日本語のページ（laureates/mourou.ts）の訳。新しい事実は足していない。

export const MOUROU_EN: NobelEn = {
  tagline:
    "A French physicist who, with Strickland, devised a way to make intense, ultra-short laser pulses.",
  data: [
    ["Born", "22 June 1944, Albertville, France"],
    ["Prize", "Nobel Prize in Physics 2018 (one quarter each with Strickland)"],
    ["Affiliation at the time", "École Polytechnique (France) and University of Michigan (United States)"],
    ["Education", "From 1963 University of Grenoble (physics); 1973 doctorate, Paris"],
    ["Career", "UC San Diego; Laboratory of Applied Optics, France; from 1977 University of Rochester; from 1988 University of Michigan"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Laser light can move tiny objects and create very intense light. But grabbing living cells without harming them, and making intense pulses without destroying the equipment, was difficult.",
    },
    {
      title: "How he thought about it",
      body: "Ashkin developed “optical tweezers,” which use laser light to pull tiny particles to the beam’s center and hold them; in 1987 he captured living bacteria without harming them. Mourou and Strickland devised chirped pulse amplification, which stretches a light pulse in time to weaken it, amplifies it, then compresses it again, and published it in 1985.",
    },
    {
      title: "How it was confirmed",
      body: "The Nobel Foundation’s announcement says optical tweezers are widely used to study the machinery of life, and chirped pulse amplification is used in millions of corrective eye operations each year.",
    },
  ],
  stories: [
    {
      title: "To the Moon in a second",
      body: "As a child he learned that light covers the Earth–Moon distance in about a second.",
    },
    {
      title: "What comes after tera?",
      body: "Around 1985, when a table-top laser reached a terawatt, he and his team looked up the next unit after “tera” and found “peta.”",
    },
  ],
  impact: {
    lead: "Inventions in laser physics brought new tools to life science and medicine. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Chirped pulse amplification",
        value: "1985",
        note: "They published a method to stretch, amplify and recompress light pulses.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
