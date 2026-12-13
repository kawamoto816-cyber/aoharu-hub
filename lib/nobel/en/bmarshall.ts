import type { NobelEn } from "./types";

// バリー・マーシャルの英語版。日本語のページ（laureates/bmarshall.ts）の訳。新しい事実は足していない。

export const BMARSHALL_EN: NobelEn = {
  tagline:
    "An Australian doctor who, with Warren, showed that H. pylori causes stomach ulcers. At eight he built electromagnets.",
  data: [
    ["Born", "30 September 1951, Kalgoorlie, Australia"],
    ["Prize", "Nobel Prize in Physiology or Medicine 2005 (one half each with Warren)"],
    ["Affiliation at the time", "University of Western Australia and others (Perth, Australia)"],
    ["Education", "1975 medical degree, University of Western Australia"],
    ["Career", "Doctor at Perth hospitals; specialist training from 1978; about ten years at the University of Virginia, US"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Stomach ulcers were thought to be caused by stress and lifestyle, and often came back after healing. Because the stomach is strongly acidic, bacteria were thought unable to live there.",
    },
    {
      title: "How he thought about it",
      body: "From about 1979 Warren noticed spiral-shaped bacteria in stomach tissue. In 1982 Marshall and Warren succeeded in growing this bacterium (Helicobacter pylori) and showed it was present in patients with stomach inflammation and ulcers.",
    },
    {
      title: "How it was confirmed",
      body: "The Nobel Foundation’s announcement says ulcers that used to keep returning can now be cured with a short course of antibiotics and acid-reducing medicine. It also warns that overuse of antibiotics can lead to resistant bacteria.",
    },
  ],
  stories: [
    {
      title: "Electromagnets at eight",
      body: "At about eight, after learning how car engines work, he built electromagnets.",
    },
    {
      title: "A gold town",
      body: "Kalgoorlie, where he was born, was a gold-rush town.",
    },
    {
      title: "An old encyclopedia",
      body: "He pored over an old children’s encyclopedia.",
    },
  ],
  impact: {
    lead: "With the discovery of H. pylori, stomach ulcers became curable. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "H. pylori",
        value: "1982",
        note: "They grew the spiral stomach bacterium and showed its link to gastritis and ulcers.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
