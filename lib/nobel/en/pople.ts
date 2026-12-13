import type { NobelEn } from "./types";

// ジョン・ポープルの英語版。日本語のページ（laureates/pople.ts）の訳。新しい事実は足していない。

export const POPLE_EN: NobelEn = {
  tagline:
    "A chemist who built computer programs that predict molecules’ properties with quantum mechanics. At about twelve he read a calculus book he found in a wastebasket.",
  data: [
    ["Born", "31 October 1925, Burnham-on-Sea, United Kingdom"],
    ["Died", "15 March 2004, Chicago, Illinois, United States"],
    ["Prize", "Nobel Prize in Chemistry 1998 (one half of the prize)"],
    ["Affiliation at the time", "Northwestern University (United States)"],
    ["Education", "Bristol Grammar School; 1943 Trinity College, Cambridge; 1951: doctorate in mathematics, Cambridge"],
    ["Career", "From 1958: National Physical Laboratory, UK; 1964–93: Carnegie Institute of Technology (later Carnegie Mellon); from 1993: Northwestern University"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "The properties of a molecule depend on how its electrons move. But with many electrons, calculating each one’s motion was extremely hard.",
    },
    {
      title: "How he thought about it",
      body: "In 1964 Kohn showed that you do not need to follow every electron; it is enough to know how dense the electrons are at each point in space (density-functional theory). Pople built computer programs that predict molecules’ properties and reactions using quantum mechanics, first published in 1970.",
    },
    {
      title: "How it was confirmed",
      body: "The Nobel Foundation’s announcement says these methods are used to study how drug molecules interact with proteins, to identify molecules in space, and to study how freon destroys ozone.",
    },
  ],
  stories: [
    {
      title: "A book from the wastebasket",
      body: "At about twelve he read, cover to cover, a calculus textbook he found in a wastebasket.",
    },
    {
      title: "How many batting orders?",
      body: "He worked out how many batting orders a cricket team could have, then found the idea (factorials) already in a textbook.",
    },
    {
      title: "Mistakes on purpose",
      body: "At school he sometimes put deliberate mistakes in his exercises so he would not seem too clever.",
    },
  ],
  impact: {
    lead: "Computing molecules has become an important tool of chemistry research. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "GAUSSIAN",
        value: "1970",
        note: "He published a program to calculate molecules with quantum mechanics.",
      },
      {
        label: "Molecules in space",
        value: "Today",
        note: "It is also used to identify molecules in space.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
