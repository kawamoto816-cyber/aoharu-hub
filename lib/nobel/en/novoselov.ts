import type { NobelEn } from "./types";

// コンスタンチン・ノボセロフの英語版。日本語のページ（laureates/novoselov.ts）の訳。新しい事実は足していない。

export const NOVOSELOV_EN: NobelEn = {
  tagline:
    "A Russian-born physicist who isolated graphene with Geim. He did his first experiment with tape found in a bin.",
  data: [
    ["Born", "23 August 1974, Nizhny Tagil, Russia"],
    ["Prize", "Nobel Prize in Physics 2010 (one half each with Geim)"],
    ["Affiliation at the time", "University of Manchester (United Kingdom)"],
    ["Education", "Entered the Moscow Institute of Physics and Technology in 1991; 2004 doctorate, Radboud University Nijmegen"],
    ["Career", "From 1999 research under Geim; from 2001 University of Manchester"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Pencil graphite is made of many thin stacked layers of carbon atoms. Taking out a single layer just one atom thick was thought impossible.",
    },
    {
      title: "How he thought about it",
      body: "In 2004 Geim and Novoselov peeled graphite with ordinary adhesive tape and isolated “graphene,” a carbon sheet just one atom thick.",
    },
    {
      title: "How it was confirmed",
      body: "Graphene is extremely thin and strong, conducts electricity about as well as copper, and is nearly transparent. The Nobel Foundation’s announcement says it is expected to be used in faster transistors, transparent touch screens and light, strong materials.",
    },
  ],
  stories: [
    {
      title: "Tape from the bin",
      body: "Using adhesive tape found in a bin to peel graphite, he made the first graphene device within about an hour. The tape method came from a lab colleague.",
    },
    {
      title: "Graphite mines",
      body: "He visited the first graphite mines in England’s Lake District.",
    },
  ],
  impact: {
    lead: "The discovery of graphene greatly expanded research on new materials. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Graphene",
        value: "2004",
        note: "They peeled graphite with tape to isolate a one-atom-thick carbon sheet.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
