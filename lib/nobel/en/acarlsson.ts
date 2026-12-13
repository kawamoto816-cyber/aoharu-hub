import type { NobelEn } from "./types";

// アルビド・カールソンの英語版。日本語のページ（laureates/acarlsson.ts）の訳。新しい事実は足していない。

export const ACARLSSON_EN: NobelEn = {
  tagline:
    "A Swedish pharmacologist who found that dopamine carries signals in the brain, leading to treatment for Parkinson’s disease.",
  data: [
    ["Born", "25 January 1923, Uppsala, Sweden"],
    ["Died", "29 June 2018, Gothenburg, Sweden"],
    ["Prize", "Nobel Prize in Physiology or Medicine 2000 (one third each with Greengard and Kandel)"],
    ["Affiliation at the time", "Göteborg University (Sweden)"],
    ["Education", "From 1941: medicine at Lund University"],
    ["Career", "From 1944: pharmacology research; from 1959: professor of pharmacology, Göteborg University"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Nerve cells signal to each other at their junctions (synapses) using chemical messengers. How these signals pass and change in the brain was not well understood.",
    },
    {
      title: "How he thought about it",
      body: "In the late 1950s Carlsson found that dopamine is a signaling substance in the brain. From the late 1960s Greengard showed that in the cell receiving a signal, phosphate groups are added to or removed from proteins, changing how they work. Kandel showed, in a sea creature called Aplysia (sea slug), that memories are stored as changes at synapses.",
    },
    {
      title: "How it was confirmed",
      body: "The Nobel Foundation’s announcement says it was learned that dopamine is low in Parkinson’s disease, leading to the medicine L-dopa, still the main treatment. Research on memory may lead to medicines for dementia.",
    },
  ],
  stories: [
    {
      title: "Bones and calcium",
      body: "Early on he used labeled calcium to study how bone takes up and loses calcium.",
    },
  ],
  impact: {
    lead: "Discoveries about signaling in the brain advanced understanding and treatment of brain diseases. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Dopamine",
        value: "Late 1950s",
        note: "He found that dopamine is a signaling substance in the brain.",
      },
      {
        label: "A Parkinson’s medicine",
        value: "Today",
        note: "L-dopa is still the main treatment for Parkinson’s disease.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
