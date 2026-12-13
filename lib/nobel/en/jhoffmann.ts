import type { NobelEn } from "./types";

// ジュール・ホフマンの英語版。日本語のページ（laureates/jhoffmann.ts）の訳。新しい事実は足していない。

export const JHOFFMANN_EN: NobelEn = {
  tagline:
    "A Luxembourg-born scientist who used fruit flies to reveal how innate immunity defends against invaders.",
  data: [
    ["Born", "2 August 1941, Echternach, Luxembourg"],
    ["Prize", "Nobel Prize in Physiology or Medicine 2011 (one quarter each with Beutler)"],
    ["Affiliation at the time", "University of Strasbourg (France)"],
    ["Education", "University of Strasbourg (biology); 1969 doctorate"],
    ["Career", "University of Marburg, Germany; 1974–2009 led a research laboratory in Strasbourg"],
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
      title: "Found in flies",
      body: "In 1996 he found in fruit flies that a gene called Toll is essential for defense.",
    },
    {
      title: "35 years leading a lab",
      body: "From 1974 to 2009 he led a research laboratory in Strasbourg.",
    },
  ],
  impact: {
    lead: "Discovering the immune system’s switches greatly advanced research on vaccines and treatments. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "The Toll gene",
        value: "1996",
        note: "He found in fruit flies that the Toll gene is essential for innate immunity.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
