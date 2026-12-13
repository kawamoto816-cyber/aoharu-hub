import type { NobelEn } from "./types";

// ポール・グリーンガードの英語版。日本語のページ（laureates/greengard.ts）の訳。新しい事実は足していない。

export const GREENGARD_EN: NobelEn = {
  tagline:
    "A scientist who revealed how proteins change their work inside cells that receive nerve signals. He started out in mathematics and physics.",
  data: [
    ["Born", "11 December 1925, New York, United States"],
    ["Died", "13 April 2019, New York, United States"],
    ["Prize", "Nobel Prize in Physiology or Medicine 2000 (one third each with Carlsson and Kandel)"],
    ["Affiliation at the time", "Rockefeller University (New York, United States)"],
    ["Education", "1948: Hamilton College (mathematics and physics); 1953: doctorate, Johns Hopkins University"],
    ["Career", "Research in London, Cambridge and Amsterdam; a pharmaceutical company until 1967; 15 years as professor at Yale; from 1983 Rockefeller University"],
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
      title: "Inspired by a lecture",
      body: "Hearing a lecture on how nerve impulses work, he decided to combine biophysics with biochemistry.",
    },
    {
      title: "Cold houses",
      body: "He spent a while in England, but cold houses without central heating helped send him back to the US.",
    },
    {
      title: "Moving with the whole lab",
      body: "When his mentor became president of another university, the whole research group moved with him.",
    },
  ],
  impact: {
    lead: "Discoveries about signaling in the brain advanced understanding and treatment of brain diseases. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Protein phosphorylation",
        value: "From the late 1960s",
        note: "He showed that phosphate groups are added to and removed from proteins in cells receiving signals.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
