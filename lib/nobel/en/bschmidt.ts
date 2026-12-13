import type { NobelEn } from "./types";

// ブライアン・シュミットの英語版。日本語のページ（laureates/bschmidt.ts）の訳。新しい事実は足していない。

export const BSCHMIDT_EN: NobelEn = {
  tagline:
    "A physicist who led a second team that found the universe’s expansion is speeding up. Born in the US, he works in Australia.",
  data: [
    ["Born", "24 February 1967, Missoula, Montana, United States"],
    ["Prize", "Nobel Prize in Physics 2011 (one quarter each with Riess)"],
    ["Affiliation at the time", "Australian National University"],
    ["Education", "1993 doctorate, Harvard University"],
    ["Career", "From 1994 in Australia; professor at the Australian National University"],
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
      title: "Leading a team",
      body: "From late 1994 he led a second team studying distant supernovae.",
    },
    {
      title: "To Australia",
      body: "He moved to Australia in 1994 and continued his research there.",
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
