import type { NobelEn } from "./types";

// オーエン・リチャードソンの英語版。日本語のページ（laureates/richardson.ts）の訳。新しい事実は足していない。

export const RICHARDSON_EN: NobelEn = {
  tagline:
    "He explained “thermionic emission,” in which electrons fly out of hot metal. He put into a law how much the number of escaping electrons grows as the temperature rises.",
  photoAlt: "Black-and-white portrait photograph of a man",
  photoCaption: "Owen Richardson (1928)",
  data: [
    ["Born", "26 April 1879, Dewsbury, United Kingdom"],
    ["Died", "15 February 1959"],
    [
      "Prize",
      "Nobel Prize in Physics 1928 (sole laureate; actually presented in 1929)",
    ],
    ["Affiliation at the time", "University of London (King’s College)"],
    ["Education", "Trinity College, University of Cambridge (graduated 1900)"],
    [
      "Career",
      "1906: Professor, Princeton University, United States; 1914: Professor, King’s College, London",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "When a metal wire becomes hot and begins to glow, the air around it becomes electrically charged. Why this happens was not clearly understood.",
    },
    {
      title: "How he thought about it",
      body: "In 1901 Richardson explained it this way. When a metal is heated, the electrons inside gain energy, leave their atoms and fly out of the metal. The escaping electrons make the air electrically charged.",
    },
    {
      title: "How it was confirmed",
      body: "Richardson put into a law, as a formula, how the amount of escaping electrons depends on temperature. He presented it to a scientific society in Cambridge on 25 November 1901. This law is called “Richardson’s law.”",
    },
  ],
  stories: [
    {
      title: "Strengthening signals on telephone lines",
      body: "The way electrons fly out of hot metal came to be used to strengthen electrical signals, for example on telephone lines.",
    },
    {
      title: "At an American university",
      body: "From 1906 to the end of 1913 he was a professor at Princeton University in the United States. Besides thermionic emission, he studied the photoelectric effect and the properties of magnets.",
    },
    {
      title: "Brother-in-law of a physicist",
      body: "In 1906 he married Lilian, the sister of the physicist H. A. Wilson, who had studied at Cambridge at the same time. In 1939 he was knighted in the United Kingdom.",
    },
  ],
  impact: {
    lead: "Thermionic emission was used in technology for strengthening electrical signals. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "The law presented",
        value: "1901",
        note: "He presented the law relating temperature and the amount of electrons to a society in Cambridge.",
      },
      {
        label: "The book “The Emission of Electricity from Hot Bodies”",
        value: "1916",
        note: "A book bringing together his research on thermionic emission (second edition 1921).",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
