import type { NobelEn } from "./types";

// カルロ・ルビアの英語版。日本語のページ（laureates/rubbia.ts）の訳。新しい事実は足していない。

export const RUBBIA_EN: NobelEn = {
  tagline:
    "A physicist who devised and led experiments colliding protons and antiprotons head-on, finding W and Z, the particles that carry the weak force.",
  data: [
    ["Born", "31 March 1934, Gorizia, Italy"],
    ["Prize", "Nobel Prize in Physics 1984 (one half each with van der Meer)"],
    ["Affiliation at the time", "CERN (European Organization for Nuclear Research, Geneva, Switzerland)"],
    ["Education", "Scuola Normale, Pisa, Italy (thesis on cosmic-ray experiments)"],
    ["Career", "From 1958: Columbia University, United States; from around 1960: CERN; 1970: professor at Harvard University; from 1989: Director-General of CERN"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "There are four fundamental forces in nature. One of them, the “weak force,” is involved when atomic nuclei break apart and emit electrons (beta decay) and in reactions inside the sun. Theory said there should be heavy particles, W and Z, that carry the weak force, but they had not been found.",
    },
    {
      title: "How he thought about it",
      body: "In 1976 Rubbia proposed an experiment in which protons and their opposite particles (antiprotons) are made very fast and collided head-on. The plan went ahead at CERN, and the first collisions took place in 1981.",
    },
    {
      title: "How it was confirmed",
      body: "In 1983 the W and Z were found. It was a difficult experiment: about a billion collisions were needed to produce only about ten. The Nobel Foundation’s announcement says the discovery opens up new fields of research.",
    },
  ],
  stories: [
    {
      title: "In love with machines and electricity",
      body: "As a child he was very interested in electrical and mechanical things and read almost every book he could find. He was drawn more to building things than to theory.",
    },
    {
      title: "The school he first failed to enter",
      body: "He failed the physics entrance exam for the Scuola Normale in Pisa and began studying engineering in Milan. A few months later a place opened up, he was admitted, and he went into physics.",
    },
    {
      title: "Jumping on CP violation",
      body: "In 1964, when Fitch and Cronin announced the breaking of a symmetry, he dropped his work and spent years researching it.",
    },
  ],
  impact: {
    lead: "The discovery of the W and Z confirmed by experiment the theory that unites the weak force and the electromagnetic force. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Discovery of the W and Z",
        value: "1983",
        note: "In experiments colliding protons and antiprotons, he found the particles that carry the weak force.",
      },
      {
        label: "Director-General of CERN",
        value: "From 1989",
        note: "He served as Director-General of CERN for five years.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
