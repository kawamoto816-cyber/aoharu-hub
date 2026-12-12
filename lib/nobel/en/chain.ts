import type { NobelEn } from "./types";

// エルンスト・チェインの英語版。日本語のページ（laureates/chain.ts）の訳。新しい事実は足していない。

export const CHAIN_EN: NobelEn = {
  tagline:
    "A chemist who, together with Florey and colleagues, isolated in pure form the penicillin that Fleming had discovered, opening the way to its use as a medicine.",
  photoAlt: "Black-and-white photograph of a man with a moustache",
  photoCaption: "Ernst Chain (from a group photograph at Oxford)",
  data: [
    ["Born", "19 June 1906, Berlin, Germany"],
    ["Died", "12 August 1979"],
    [
      "Prize",
      "Nobel Prize in Physiology or Medicine 1945 (one third each with Fleming and Florey)",
    ],
    ["Affiliation at the time", "University of Oxford (United Kingdom)"],
    ["Education", "University of Berlin (graduated in chemistry, 1930)"],
    [
      "Career",
      "1933: University of Cambridge, United Kingdom; 1935: University of Oxford; 1948: director of a research centre in Rome; 1961: Professor of Biochemistry, Imperial College, University of London",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "In 1928 Fleming discovered penicillin. But penicillin breaks down easily and was hard to isolate in pure form.",
    },
    {
      title: "How he thought about it",
      body: "In 1939 Chain, together with Florey, began research systematically examining substances that act against bacteria, and re-investigated penicillin.",
    },
    {
      title: "How it was confirmed",
      body: "At the beginning of the 1940s, together with Florey and colleagues, he isolated penicillin in pure form and studied its properties in detail. It was found to have the power to cure disease, and later it became possible to produce it in large quantities.",
    },
  ],
  stories: [
    {
      title: "Fascinated by chemistry in his father’s laboratory",
      body: "His father was a chemist who also ran a factory. Visiting his father’s laboratory and factory, he became interested in chemistry.",
    },
    {
      title: "From Berlin to Britain",
      body: "After studying chemistry in Berlin, he moved to Britain in 1933 and continued his research at the University of Cambridge.",
    },
    {
      title: "Music was a pleasure too",
      body: "One of his pleasures was music.",
    },
  ],
  impact: {
    lead: "Isolating penicillin in pure form opened the way to using it as a medicine that cures infectious diseases. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Year he began research on penicillin",
        value: "1939",
        note: "With Florey, he began research systematically examining substances that act against bacteria.",
      },
      {
        label: "Pure penicillin",
        value: "Early 1940s",
        note: "With Florey and colleagues he isolated it in pure form; later it could be produced in large quantities.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of the research on penicillin. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
