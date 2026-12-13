import type { NobelEn } from "./types";

// エリック・カンデルの英語版。日本語のページ（laureates/kandel.ts）の訳。新しい事実は足していない。

export const KANDEL_EN: NobelEn = {
  tagline:
    "A physician-scientist who used a sea creature, Aplysia, to show that memories are stored as changes at nerve junctions (synapses).",
  data: [
    ["Born", "7 November 1929, Vienna, Austria"],
    ["Prize", "Nobel Prize in Physiology or Medicine 2000 (one third each with Carlsson and Greengard)"],
    ["Affiliation at the time", "Columbia University (New York, United States)"],
    ["Education", "Harvard College; from 1952 New York University School of Medicine"],
    ["Career", "From 1957: US National Institutes of Health; from 1974: professor, Columbia University"],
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
      title: "A summer chemistry course",
      body: "A summer chemistry course at Harvard was a big help in getting into medical school.",
    },
    {
      title: "Crayfish and lobsters",
      body: "Reading papers on the nerve cells of crayfish and lobsters taught him the value of studying nerves in small creatures.",
    },
  ],
  impact: {
    lead: "Discoveries about signaling in the brain advanced understanding and treatment of brain diseases. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Memory in Aplysia",
        value: "1970",
        note: "He began showing in Aplysia that memories are stored as synapse changes.",
      },
      {
        label: "Toward dementia research",
        value: "Today",
        note: "Research on memory may lead to medicines for dementia.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
