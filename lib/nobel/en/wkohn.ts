import type { NobelEn } from "./types";

// ウォルター・コーンの英語版。日本語のページ（laureates/wkohn.ts）の訳。新しい事実は足していない。

export const WKOHN_EN: NobelEn = {
  tagline:
    "A physicist who showed that molecules can be calculated from the “density” of electrons, without tracking each one. At about seven he dressed up as “Professor Know-Nothing.”",
  data: [
    ["Born", "9 March 1923, Vienna, Austria"],
    ["Died", "19 April 2016, Santa Barbara, California, United States"],
    ["Prize", "Nobel Prize in Chemistry 1998 (one half of the prize)"],
    ["Affiliation at the time", "University of California, Santa Barbara (United States)"],
    ["Education", "University of Toronto, Canada; 1948: doctorate, Harvard University"],
    ["Career", "1950–60: Carnegie Institute of Technology; 1960–79: UC San Diego; from 1979: UC Santa Barbara"],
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
      title: "Professor Know-Nothing",
      body: "At about seven he went to a costume party as “Professor Know-Nothing,” in a top hat and toy glasses.",
    },
    {
      title: "Roller-blading",
      body: "Even in later years he roller-bladed along the shore for half an hour each week.",
    },
  ],
  impact: {
    lead: "Computing molecules has become an important tool of chemistry research. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Density-functional theory",
        value: "1964",
        note: "He showed a theory to calculate molecules’ properties from electron density.",
      },
      {
        label: "Drug research",
        value: "Today",
        note: "It is used to study how drug molecules interact with proteins.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
