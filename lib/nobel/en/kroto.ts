import type { NobelEn } from "./types";

// ハロルド・クロトーの英語版。日本語のページ（laureates/kroto.ts）の訳。新しい事実は足していない。

export const KROTO_EN: NobelEn = {
  tagline:
    "One of the three who found a soccer-ball-shaped carbon molecule. Also a gifted designer, he won a book-cover design competition.",
  data: [
    ["Born", "7 October 1939, Wisbech, United Kingdom"],
    ["Died", "30 April 2016, Lewes, United Kingdom"],
    ["Prize", "Nobel Prize in Chemistry 1996 (one third each with Curl and Smalley)"],
    ["Affiliation at the time", "University of Sussex (Brighton, United Kingdom)"],
    ["Education", "1961: University of Sheffield (chemistry); 1964: doctorate from the same university"],
    ["Career", "After a national research council in Canada and Bell Laboratories in the US, from 1967 the University of Sussex (professor 1985)"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Substances made only of carbon include diamond and graphite (pencil lead). Are there other forms?",
    },
    {
      title: "How they thought about it",
      body: "In 1985 Curl, Kroto and Smalley carried out 11 days of experiments at Rice University. They turned graphite into carbon gas with a laser and found that as it condensed, many structures with 60 or 70 carbon atoms formed.",
    },
    {
      title: "How it was confirmed",
      body: "The most common, with 60 carbon atoms, was a hollow ball like a soccer ball, made of 12 pentagons and 20 hexagons. It was named “fullerene” after the architect Buckminster Fuller. The Nobel Foundation’s announcement says research on new materials, catalysts and more is under way.",
    },
  ],
  stories: [
    {
      title: "A construction toy",
      body: "As a child he played endlessly with a metal construction toy (Meccano) and learned how to make things.",
    },
    {
      title: "Posters and book covers",
      body: "At university he designed covers and posters for a student magazine, and won a national book-jacket design competition.",
    },
    {
      title: "University of Sussex",
      body: "From 1967 he did research at the University of Sussex in England.",
    },
  ],
  impact: {
    lead: "The discovery of fullerenes opened the chemistry of a new form of carbon. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Fullerene",
        value: "1985",
        note: "He found a soccer-ball-shaped molecule made of 60 carbon atoms.",
      },
      {
        label: "A soccer-ball shape",
        value: "12 pentagons, 20 hexagons",
        note: "The Nobel Foundation’s announcement says it is a cage of 12 pentagons and 20 hexagons.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
