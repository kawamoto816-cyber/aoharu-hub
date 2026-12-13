import type { NobelEn } from "./types";

// ヴォルフガング・パウルの英語版。日本語のページ（laureates/wpaul.ts）の訳。新しい事実は足していない。

export const WPAUL_EN: NobelEn = {
  tagline:
    "A physicist who devised the “Paul trap,” which holds ions using electric forces alone.",
  data: [
    ["Born", "10 August 1913, Lorenzkirch, Germany"],
    ["Died", "7 December 1993, Bonn, Germany"],
    ["Prize", "Nobel Prize in Physics 1989 (one quarter each with Dehmelt)"],
    ["Affiliation at the time", "University of Bonn (Germany)"],
    ["Education", "Gymnasium in Munich; from 1932 the Technical University of Munich, later the Technical University of Berlin (diploma 1937, later doctorate)"],
    ["Career", "1944: University of Göttingen; from 1952: professor at the University of Bonn; 1964–67: head of the nuclear physics division at CERN"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Charged atoms (ions) and electrons move around very fast, so it is hard to study one carefully. If a single one could be held for a long time, it could be studied very precisely.",
    },
    {
      title: "How he thought about it",
      body: "In the 1950s Paul used electric forces that change direction rapidly to build a “trap” (the Paul trap) that holds ions.",
    },
    {
      title: "How it was confirmed",
      body: "In 1973 Dehmelt succeeded in observing a single electron in a trap. He measured a property of the electron to a few parts in a billion, testing a theory of physics. The Nobel Foundation’s announcement says that later a single ion could be observed too.",
    },
  ],
  stories: [
    {
      title: "Latin and Greek",
      body: "At a gymnasium in Munich he studied Latin for nine years and ancient Greek for six.",
    },
    {
      title: "First, an apprenticeship",
      body: "On the advice of the physicist Sommerfeld, he first did an apprenticeship in precision mechanics, then began studying physics in 1932.",
    },
    {
      title: "Sixteen years with one teacher",
      body: "He researched the properties of atomic nuclei for 16 years under Professor Kopfermann.",
    },
  ],
  impact: {
    lead: "Ion traps became a tool for studying single particles in detail. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "The Paul trap",
        value: "1950s",
        note: "He created a method of holding ions with electric forces.",
      },
      {
        label: "University of Bonn",
        value: "From 1952",
        note: "As a professor at the University of Bonn he led its physics institute.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
