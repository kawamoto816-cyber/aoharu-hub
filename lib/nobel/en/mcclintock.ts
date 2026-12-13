import type { NobelEn } from "./types";

// バーバラ・マクリントックの英語版。日本語のページ（laureates/mcclintock.ts）の訳。新しい事実は足していない。

export const MCCLINTOCK_EN: NobelEn = {
  tagline:
    "From the mottled patterns on corn kernels, she discovered that there are “jumping genes” that move along chromosomes.",
  data: [
    ["Born", "16 June 1902, Hartford, Connecticut, United States"],
    ["Died", "2 September 1992, Huntington, New York, United States"],
    ["Prize", "Nobel Prize in Physiology or Medicine 1983 (sole laureate)"],
    ["Affiliation at the time", "Cold Spring Harbor Laboratory (New York, United States)"],
    ["Education", "1923: graduated from Cornell University; 1925: master’s; 1927: doctorate"],
    ["Career", "1927–31: instructor at Cornell University; 1936–41: University of Missouri; from 1942: Carnegie Institution of Washington (Cold Spring Harbor)"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "McClintock was studying how traits such as the color of corn kernels pass from parents to offspring. Kernels sometimes showed mottled patches of darker color. How did these patterns arise?",
    },
    {
      title: "How she thought about it",
      body: "In the 1940s and 1950s McClintock showed that genetic elements change their position on chromosomes. On chromosome 9 she found an element that moves (Ds) and an element that makes it move (Ac).",
    },
    {
      title: "How it was confirmed",
      body: "When a moving element comes next to a gene, the gene stops working; when it leaves, the gene works again. The Nobel Foundation’s announcement says that moving genes were later found in bacteria and other organisms, and were found to be involved in things such as bacteria becoming resistant to medicines.",
    },
  ],
  stories: [
    {
      title: "One phone call",
      body: "In 1921 she took the only genetics course at her university. In January 1922 her teacher phoned to invite her to a graduate course, and she wrote that this call decided her future.",
    },
    {
      title: "Fascinated by chromosomes",
      body: "In a class on cells she met chromosomes and was drawn to them as the carriers of heredity. By graduation she had decided to go into research on cells and heredity.",
    },
    {
      title: "Fellow corn researchers",
      body: "At Cornell University she studied in a group researching corn genetics, together with Beadle and others who later won Nobel Prizes.",
    },
  ],
  impact: {
    lead: "The discovery of jumping genes greatly advanced understanding of how gene activity can change. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Jumping genes",
        value: "1940s–50s",
        note: "She showed that genetic elements change position on chromosomes, switching nearby genes off and back on.",
      },
      {
        label: "In other organisms too",
        value: "Later research",
        note: "The Nobel Foundation’s announcement says jumping genes were found to be involved in things such as bacteria becoming resistant to antibiotics.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
