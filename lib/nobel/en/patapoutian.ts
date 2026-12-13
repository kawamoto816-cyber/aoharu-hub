import type { NobelEn } from "./types";

// アーデム・パタプティアンの英語版。日本語のページ（laureates/patapoutian.ts）の訳。新しい事実は足していない。

export const PATAPOUTIAN_EN: NobelEn = {
  tagline:
    "A scientist who found PIEZO, the receptors that sense pressure. He was born in Beirut, Lebanon.",
  data: [
    ["Born", "1967, Beirut, Lebanon"],
    ["Prize", "Nobel Prize in Physiology or Medicine 2021 (one half each with Julius)"],
    ["Affiliation at the time", "Scripps Research and Howard Hughes Medical Institute (United States)"],
    ["Education", "1996 doctorate, California Institute of Technology"],
    ["Career", "1996–2000 UC San Francisco; from 2000 Scripps Research"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "We instantly sense warmth, cold and touch. But how nerves turn heat and pressure into electrical signals was not known.",
    },
    {
      title: "How he thought about it",
      body: "In the late 1990s Julius used capsaicin, the burning compound in chili peppers, to find a heat-sensing receptor (TRPV1). Around 2002 a cold-sensing receptor (TRPM8) was also found. Patapoutian used pressure-sensitive cells and in 2010 reported the pressure-sensing receptors PIEZO1 and PIEZO2.",
    },
    {
      title: "How it was confirmed",
      body: "The Nobel Foundation’s announcement says the discoveries help explain how we sense body position and movement and how blood pressure and breathing are regulated, and treatments for conditions such as chronic pain are being developed.",
    },
  ],
  stories: [
    {
      title: "The 72nd gene",
      body: "A researcher tested candidate genes one by one; with the 72nd, the cells stopped responding to pressure. He calmly said, “I found it.”",
    },
    {
      title: "A Greek name",
      body: "The receptor was named PIEZO after the Greek word for pressure.",
    },
    {
      title: "A mountaineer mentor",
      body: "His postdoctoral mentor was also a mountaineer who climbed the world’s high peaks.",
    },
  ],
  impact: {
    lead: "Finding the sensors for temperature and pressure deepened understanding of our senses. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Pressure receptors",
        value: "2010",
        note: "He reported PIEZO1 and PIEZO2, which respond to pressure.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
