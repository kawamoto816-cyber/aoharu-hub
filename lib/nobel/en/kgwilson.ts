import type { NobelEn } from "./types";

// ケネス・ウィルソンの英語版。日本語のページ（laureates/kgwilson.ts）の訳。新しい事実は足していない。

export const KGWILSON_EN: NobelEn = {
  tagline:
    "He explained the puzzle of the point where a substance changes state, as when water turns to vapor, by splitting a hard problem into small problems and solving them one by one.",
  data: [
    ["Born", "8 June 1936, Waltham, Massachusetts, United States"],
    ["Died", "15 June 2013, Saco, Maine, United States"],
    ["Prize", "Nobel Prize in Physics 1982 (sole laureate)"],
    ["Affiliation at the time", "Cornell University (Ithaca, United States)"],
    [
      "Education",
      "1952: entered Harvard University (majoring in mathematics); graduate school at the California Institute of Technology (thesis under Gell-Mann)",
    ],
    ["Career", "From 1963: Cornell University (professor in 1971); from 1988: Ohio State University"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "A substance changes its state (phase), such as solid, liquid or gas, at a certain point (the critical point). Near the critical point, fluctuations from very large to very small all happen at once. With earlier theories, calculations gave infinite answers, so this could not be explained well.",
    },
    {
      title: "How he thought about it",
      body: "In 1971 Wilson solved the problem by splitting the hard problem into a series of simpler problems and solving them one at a time (a reworked form of the renormalization group method).",
    },
    {
      title: "How it was confirmed",
      body: "The theory explained why liquids, mixtures, magnets, alloys and others behave in the same way near the critical point. The Nobel Foundation’s announcement says it also connects to turbulent flow in gases and liquids and to research on elementary particles.",
    },
  ],
  stories: [
    {
      title: "Learning calculus from a book",
      body: "He taught himself calculus by reading a mathematics book. Around that time he decided to become a physicist.",
    },
    {
      title: "Track and a math competition",
      body: "At Harvard he ran the mile on the track team and took part in a mathematics competition. In summers he began research at an oceanographic institution.",
    },
    {
      title: "Folk dancing tipped the balance",
      body: "Folk dancing was his hobby from graduate school on, and he said one reason he chose Cornell in 1963 was that he had heard it had a good folk dancing group.",
    },
  ],
  impact: {
    lead: "The theory of critical phenomena greatly advanced understanding of how substances change state. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Theory of critical phenomena",
        value: "1971",
        note: "He explained behavior near the critical point by splitting the problem into a series of simpler problems.",
      },
      {
        label: "The same behavior",
        value: "Liquids, magnets, alloys",
        note: "The Nobel Foundation’s announcement says it was shown that different substances behave alike near the critical point.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
