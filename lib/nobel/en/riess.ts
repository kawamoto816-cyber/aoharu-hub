import type { NobelEn } from "./types";

// アダム・リースの英語版。日本語のページ（laureates/riess.ts）の訳。新しい事実は足していない。

export const RIESS_EN: NobelEn = {
  tagline:
    "An American physicist in Schmidt’s team who showed from supernova data that the universe’s expansion is speeding up.",
  data: [
    ["Born", "16 December 1969, Washington, D.C., United States"],
    ["Prize", "Nobel Prize in Physics 2011 (one quarter each with Schmidt)"],
    ["Affiliation at the time", "Johns Hopkins University and Space Telescope Science Institute (Baltimore, United States)"],
    ["Education", "1996 doctorate, Harvard University"],
    ["Career", "UC Berkeley; from 1999 Space Telescope Science Institute; from 2005 professor, Johns Hopkins University"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "The universe is expanding. Because of gravity, its expansion was thought to be gradually slowing down.",
    },
    {
      title: "How he thought about it",
      body: "Perlmutter’s team (from 1988) and Schmidt’s team (from late 1994) studied distant exploding stars (type Ia supernovae), which shine about as brightly as a whole galaxy. The distant supernovae were dimmer than expected.",
    },
    {
      title: "How it was confirmed",
      body: "In 1998 both teams announced that the universe’s expansion is not slowing but speeding up. The Nobel Foundation’s announcement says the “dark energy” thought to cause this makes up about three quarters of the universe.",
    },
  ],
  stories: [
    {
      title: "Young at the discovery",
      body: "He was still in his twenties at the 1998 announcement.",
    },
    {
      title: "A space-telescope institute",
      body: "From 1999 he continued his research at the Space Telescope Science Institute.",
    },
  ],
  impact: {
    lead: "The discovery of accelerating expansion greatly changed our view of the universe. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Accelerating expansion",
        value: "1998",
        note: "From distant supernovae, they announced the universe’s expansion is speeding up.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
