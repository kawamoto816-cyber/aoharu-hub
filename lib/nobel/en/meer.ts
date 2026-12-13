import type { NobelEn } from "./types";

// シモン・ファンデルメールの英語版。日本語のページ（laureates/meer.ts）の訳。新しい事実は足していない。

export const MEER_EN: NobelEn = {
  tagline:
    "An engineer who devised a way to gather large numbers of antiprotons tightly together and store them, making the discovery of the W and Z possible.",
  data: [
    ["Born", "24 November 1925, The Hague, Netherlands"],
    ["Died", "4 March 2011, Geneva, Switzerland"],
    ["Prize", "Nobel Prize in Physics 1984 (one half each with Rubbia)"],
    ["Affiliation at the time", "CERN (European Organization for Nuclear Research, Geneva, Switzerland)"],
    ["Education", "Gymnasium in The Hague; from 1945 technical physics at Delft University of Technology (engineering degree 1952)"],
    ["Career", "1952–56: Philips Research Laboratories; from 1956: CERN (retired 1990)"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "There are four fundamental forces in nature. One of them, the “weak force,” is involved when atomic nuclei break apart and emit electrons (beta decay) and in reactions inside the sun. Theory said there should be heavy particles, W and Z, that carry the weak force, but they had not been found.",
    },
    {
      title: "How he thought about it",
      body: "For the collisions, many antiprotons had to be gathered into a dense beam. Van der Meer devised a way to store large numbers of high-energy antiprotons in an accelerator ring. With this method the antiproton current increased by several hundred thousand times.",
    },
    {
      title: "How it was confirmed",
      body: "In 1983 the W and Z were found. It was a difficult experiment: about a billion collisions were needed to produce only about ten. The Nobel Foundation’s announcement says the discovery opens up new fields of research.",
    },
  ],
  stories: [
    {
      title: "Electronic gadgets all over the house",
      body: "From his gymnasium days he built electronic gadgets and fitted the house with all sorts of devices. He also helped his physics teacher with demonstrations.",
    },
    {
      title: "Designing a small ring",
      body: "In 1965, in a group running an experiment on the properties of the muon, he designed a small accelerator ring. He said this taught him accelerator design.",
    },
    {
      title: "An idea from 1968",
      body: "In the late 1960s he thought of a way to tidy up particle beams (stochastic cooling) and wrote a first theory in 1968. The first experiments were carried out in 1974.",
    },
  ],
  impact: {
    lead: "The method of storing antiprotons was essential to the discovery of the W and Z. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "A machine to store antiprotons",
        value: "From 1976",
        note: "He jointly led the building of the machine that stores antiprotons.",
      },
      {
        label: "The antiproton current",
        value: "Several hundred thousand times",
        note: "The Nobel Foundation’s announcement says this method increased the antiproton current several hundred thousand times.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
