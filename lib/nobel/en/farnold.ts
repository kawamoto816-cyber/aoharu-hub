import type { NobelEn } from "./types";

// フランシス・アーノルドの英語版。日本語のページ（laureates/farnold.ts）の訳。新しい事実は足していない。

export const FARNOLD_EN: NobelEn = {
  tagline:
    "An American chemist who “evolved” enzymes by repeating genetic change and selection. As a teenager she drove a taxi.",
  data: [
    ["Born", "25 July 1956, Pittsburgh, Pennsylvania, United States"],
    ["Prize", "Nobel Prize in Chemistry 2018 (one half of the prize)"],
    ["Affiliation at the time", "California Institute of Technology (United States)"],
    ["Education", "1979 Princeton University (mechanical and aerospace engineering); 1985 doctorate in chemical engineering, UC Berkeley"],
    ["Career", "1979–80 Solar Energy Research Institute; from 1986 Caltech; founded a renewable-fuels company in 2005"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Living things have evolved over long periods through genetic change and natural selection. Could this principle be used to make useful proteins?",
    },
    {
      title: "How she thought about it",
      body: "In 1993 Arnold “evolved” enzymes by repeatedly changing genes and selecting the best (directed evolution). In 1985 Smith developed a method to display proteins on the surface of a virus that infects bacteria (phage display), and Winter used it to evolve antibodies.",
    },
    {
      title: "How it was confirmed",
      body: "The Nobel Foundation’s announcement says evolved enzymes are used for greener production of medicines and renewable fuels, and in 2002 the first drug from phage display (adalimumab) was approved.",
    },
  ],
  stories: [
    {
      title: "Hunting crayfish",
      body: "As a small child she crawled under a dock to dig up crayfish.",
    },
    {
      title: "A surgeon’s dream",
      body: "She dreamed of being a transplant surgeon but gave it up because the sight of blood made her feel sick.",
    },
    {
      title: "Driving a taxi",
      body: "As a teenager she drove a taxi and learned Pittsburgh’s steep, narrow streets as a map in her head.",
    },
  ],
  impact: {
    lead: "Using evolution to make proteins opened new paths in chemistry. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Directed evolution of enzymes",
        value: "1993",
        note: "She evolved enzymes by repeating genetic change and selection.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
