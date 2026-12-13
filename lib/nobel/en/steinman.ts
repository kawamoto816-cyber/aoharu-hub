import type { NobelEn } from "./types";

// ラルフ・スタインマンの英語版。日本語のページ（laureates/steinman.ts）の訳。新しい事実は足していない。

export const STEINMAN_EN: NobelEn = {
  tagline:
    "A Canadian-born physician-scientist who discovered the “dendritic cell,” which switches on adaptive immunity. He died three days before the prize was announced.",
  data: [
    ["Born", "14 January 1943, Montreal, Canada"],
    ["Died", "30 September 2011, New York, United States (three days before the announcement)"],
    ["Prize", "Nobel Prize in Physiology or Medicine 2011 (one half of the prize)"],
    ["Affiliation at the time", "Rockefeller University (New York, United States)"],
    ["Education", "1963 McGill University; 1968 medical degree, Harvard Medical School"],
    ["Career", "From 1970 Rockefeller University (professor 1988)"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "The body has two lines of defense: “innate immunity,” which fights invaders first, and “adaptive immunity,” which remembers and targets them. How innate immunity notices invaders, and how the two connect, was a mystery.",
    },
    {
      title: "How he thought about it",
      body: "In 1996 Hoffmann found that fruit flies lacking the Toll gene could not defend against bacteria or fungi. In 1998 Beutler showed in mice that a similar receptor (a Toll-like receptor) is the sensor for a bacterial component. In 1973 Steinman had discovered the “dendritic cell,” which switches on adaptive immunity.",
    },
    {
      title: "How it was confirmed",
      body: "The Nobel Foundation’s announcement says the discoveries can lead to better vaccines, ways to boost the immune system against cancer, and prevention and treatment of infections and inflammatory diseases.",
    },
  ],
  stories: [
    {
      title: "Science in high school",
      body: "He became interested in science in high school.",
    },
    {
      title: "Cells that stretch and retract",
      body: "The dendritic cells he found were a previously unknown kind of immune cell that kept extending and pulling back thin branches.",
    },
    {
      title: "Training over 100",
      body: "He trained more than a hundred young researchers and graduate students.",
    },
  ],
  impact: {
    lead: "Discovering the immune system’s switches greatly advanced research on vaccines and treatments. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Dendritic cells",
        value: "1973",
        note: "He discovered dendritic cells, which switch on adaptive immunity.",
      },
      {
        label: "Before the announcement",
        value: "2011",
        note: "The Nobel Foundation says it did not know of his death when it made the decision.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
