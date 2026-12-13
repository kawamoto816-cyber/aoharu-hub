import type { NobelEn } from "./types";

// アンドレ・ガイムの英語版。日本語のページ（laureates/geim.ts）の訳。新しい事実は足していない。

export const GEIM_EN: NobelEn = {
  tagline:
    "A physicist who peeled graphite with adhesive tape to isolate “graphene,” a carbon sheet one atom thick.",
  data: [
    ["Born", "21 October 1958, Sochi, Russia"],
    ["Prize", "Nobel Prize in Physics 2010 (one half each with Novoselov)"],
    ["Affiliation at the time", "University of Manchester (United Kingdom)"],
    ["Education", "Moscow Institute of Physics and Technology; 1987 doctorate, Institute of Solid State Physics, Russian Academy of Sciences"],
    ["Career", "From 1990 several European universities (including Nijmegen); from 2001 University of Manchester"],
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
      title: "True stories that sound false",
      body: "On a desert trek he played a bluffing game around the campfire and won every round, because his unbelievable-sounding stories were nearly all true.",
    },
    {
      title: "How heavy is the air?",
      body: "At his university entrance interview he was asked to estimate the weight of Earth’s atmosphere, and spent most of his three minutes multiplying.",
    },
    {
      title: "Guessing from both ends",
      body: "A physics tutor taught him to guess plausible answers from both ends of a hard problem, a habit he still uses in research.",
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
