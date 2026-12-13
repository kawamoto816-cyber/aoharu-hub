import type { NobelEn } from "./types";

// アーサー・アシュキンの英語版。日本語のページ（laureates/ashkin.ts）の訳。新しい事実は足していない。

export const ASHKIN_EN: NobelEn = {
  tagline:
    "A physicist who developed “optical tweezers,” grabbing tiny particles and bacteria with laser light. At 96 he was then the oldest Nobel laureate.",
  data: [
    ["Born", "2 September 1922, New York, United States"],
    ["Died", "21 September 2020, Rumson, New Jersey, United States"],
    ["Prize", "Nobel Prize in Physics 2018 (one half of the prize)"],
    ["Affiliation at the time", "Bell Laboratories (United States)"],
    ["Education", "Entered Columbia College in 1940; 1952 doctorate, Cornell University"],
    ["Career", "His whole career at Bell Laboratories"],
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
      title: "A spinning vane",
      body: "At about ten he got a radiometer, a vane that spins in light, after seeing one in a pharmacy window. Warmed outside, it spun the other way, which surprised him.",
    },
    {
      title: "“Just send it in”",
      body: "His 1970 paper was first opposed within his lab, but his boss said “just send it in,” and it was accepted right away.",
    },
    {
      title: "A prize at 96",
      body: "At 96 he was the oldest Nobel laureate at the time of the award.",
    },
  ],
  impact: {
    lead: "Inventions in laser physics brought new tools to life science and medicine. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Optical tweezers",
        value: "1987",
        note: "He captured living bacteria with laser light without harming them.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
