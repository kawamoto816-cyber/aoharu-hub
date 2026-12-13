import type { NobelEn } from "./types";

// ハンス・デーメルトの英語版。日本語のページ（laureates/dehmelt.ts）の訳。新しい事実は足していない。

export const DEHMELT_EN: NobelEn = {
  tagline:
    "A physicist who succeeded in holding just one electron in a trap of electric and magnetic forces and studying it carefully.",
  data: [
    ["Born", "9 September 1922, Görlitz, Germany"],
    ["Died", "7 March 2017, Seattle, Washington, United States"],
    ["Prize", "Nobel Prize in Physics 1989 (one quarter each with Paul)"],
    ["Affiliation at the time", "University of Washington (Seattle, United States)"],
    ["Education", "Gymnasium zum Grauen Kloster, Berlin (graduated 1940); from 1946 physics at the University of Göttingen (diploma 1948, later doctorate)"],
    ["Career", "Research at Duke University, United States; later the University of Washington (Seattle)"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Charged atoms (ions) and electrons move around very fast, so it is hard to study one carefully. If a single one could be held for a long time, it could be studied very precisely.",
    },
    {
      title: "How he thought about it",
      body: "In the 1950s Dehmelt used magnetic and electric forces to build a “trap” (the Penning trap) that holds ions in a small space.",
    },
    {
      title: "How it was confirmed",
      body: "In 1973 Dehmelt succeeded in observing a single electron in a trap. He measured a property of the electron to a few parts in a billion, testing a theory of physics. The Nobel Foundation’s announcement says that later a single ion could be observed too.",
    },
  ],
  stories: [
    {
      title: "Into an old school at 10",
      body: "In 1933, at age 10, he passed a difficult entrance exam and entered Berlin’s oldest Latin school on a scholarship.",
    },
    {
      title: "Building radios",
      body: "As a teenager he built radio receivers and learned from library books how atoms work, deepening his interest in physics.",
    },
    {
      title: "In Paul’s laboratory",
      body: "Around 1946–48, at the University of Göttingen, he enjoyed repeating famous physics experiments in a laboratory run by Paul.",
    },
  ],
  impact: {
    lead: "Ion traps became a tool for studying single particles in detail. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Seeing a single electron",
        value: "1973",
        note: "He observed a single electron in a trap and measured its properties very precisely.",
      },
      {
        label: "The ion trap",
        value: "1950s",
        note: "He created a method of holding ions with magnetic and electric forces.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
