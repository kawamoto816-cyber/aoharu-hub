import type { NobelEn } from "./types";

// マイケル・スミスの英語版。日本語のページ（laureates/msmith.ts）の訳。新しい事実は足していない。

export const MSMITH_EN: NobelEn = {
  tagline:
    "A chemist who created a way to change just one chosen spot in a gene to study how proteins work. Scouting taught him the joys of the outdoors.",
  data: [
    ["Born", "26 April 1932, Blackpool, United Kingdom"],
    ["Died", "4 October 2000, Vancouver, Canada"],
    ["Prize", "Nobel Prize in Chemistry 1993 (one half each with Mullis)"],
    ["Affiliation at the time", "University of British Columbia (Vancouver, Canada)"],
    ["Education", "From 1943 Arnold School, Blackpool, on a scholarship; 1953: University of Manchester (chemistry); 1956: doctorate"],
    ["Career", "From 1956 research under Khorana in Vancouver; from 1966: University of British Columbia; 1986: founded its Biotechnology Laboratory"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Proteins are made of amino acids linked according to the information in genes. If one spot in a protein were changed, how would its function change? But there was no way to change just a chosen spot in a gene.",
    },
    {
      title: "How he thought about it",
      body: "In 1978 Smith and his colleagues showed that if a short artificial piece of DNA differing in just one spot is attached to a gene and multiplied inside a living thing, a gene changed only at that spot is produced.",
    },
    {
      title: "How it was confirmed",
      body: "With this method, proteins with only chosen amino acids changed could be made. The Nobel Foundation’s announcement says it helps research on enzymes that work in detergents, antibodies that target cancer cells, crops that use carbon dioxide more efficiently and more.",
    },
  ],
  stories: [
    {
      title: "Boy Scouts",
      body: "From about 1943 to 1950 he was a Boy Scout and discovered the joys of camping and the outdoors.",
    },
    {
      title: "His chemistry teacher",
      body: "His high school chemistry teacher encouraged his interest in chemistry.",
    },
    {
      title: "An idea at coffee time",
      body: "In the early 1970s, the idea for this method came from a coffee-break discussion in Cambridge.",
    },
  ],
  impact: {
    lead: "The method of changing chosen spots in genes greatly changed protein research and industry. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Site-directed mutagenesis",
        value: "1978",
        note: "He made the method of changing just one chosen spot in a gene work in practice.",
      },
      {
        label: "Redesigning proteins",
        value: "In research and industry",
        note: "It became possible to make proteins with chosen amino acids changed.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
