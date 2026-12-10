import type { NobelEn } from "./types";

// セオドア・リチャーズの英語版。日本語のページ（laureates/richards.ts）の訳。新しい事実は足していない。

export const RICHARDS_EN: NobelEn = {
  tagline:
    "He remeasured the “atomic weight,” the yardstick for the weight of elements, with unprecedented accuracy. By 1912 he had measured the atomic weights of more than 30 important elements.",
  photoAlt: "Black-and-white portrait photograph of a man with glasses and a moustache",
  photoCaption: "Theodore Richards (about 1910)",
  data: [
    ["Born", "31 January 1868, Germantown, Pennsylvania, USA"],
    ["Died", "2 April 1928, Cambridge, Massachusetts, USA"],
    ["Prize", "Nobel Prize in Chemistry 1914 (sole laureate; actually awarded in 1915)"],
    ["Affiliation at the time", "Harvard University"],
    ["Education", "Haverford College, Harvard University (1888: doctorate), Germany"],
    ["Career", "1901: professor at Harvard University; 1903: head of the chemistry department"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "The atomic weight is chemistry’s yardstick for comparing the weight of one atom of each element. If the yardstick is off, every calculation in chemistry is off. Yet the atomic weights until then had sources of error mixed in.",
    },
    {
      title: "How he thought about it",
      body: "Richards created methods for measuring atomic weights accurately and reduced the sources of error. According to the facts page, one of them was the water contained in the samples. He also showed that water trapped in gases and solids could throw the results off.",
    },
    {
      title: "How it was confirmed",
      body: "By about 1904 he had corrected the earlier atomic weights of several elements. By 1912 he had remeasured the atomic weights of more than 30 important elements with very high accuracy.",
    },
  ],
  stories: [
    {
      title: "A painter father and a poet mother",
      body: "His father was a painter known for landscapes and seascapes, and his mother was a poet. Until he was 14 he was educated by his mother.",
    },
    {
      title: "He declined a German university",
      body: "In 1901 the University of Göttingen in Germany wished to appoint him professor, but he declined and stayed at Harvard University.",
    },
    {
      title: "About 300 papers",
      body: "He also studied the volumes of atoms and molecules and the standards for thermometer scales. According to the biographical page, he wrote about 300 papers.",
    },
  ],
  impact: {
    lead: "Accurate atomic weights are the foundation of every calculation in chemistry. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Elements remeasured",
        value: "More than 30",
        note: "By 1912 he had remeasured the atomic weights of important elements with very high accuracy.",
      },
      {
        label: "Papers",
        value: "About 300",
        note: "The number of papers Richards wrote.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of precise measurement of atomic weights. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
