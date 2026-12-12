import type { NobelEn } from "./types";

// ジャック・モノーの英語版。日本語のページ（laureates/monod.ts）の訳。新しい事実は足していない。

export const MONOD_EN: NobelEn = {
  tagline:
    "Together with Jacob, he showed that the information in genes is carried to protein-making by a “messenger,” and worked out how genes are switched on and off.",
  data: [
    ["Born", "9 February 1910, Paris, France"],
    ["Died", "31 May 1976"],
    [
      "Prize",
      "Nobel Prize in Physiology or Medicine 1965 (with Jacob and Lwoff; one third)",
    ],
    ["Affiliation at the time", "Pasteur Institute (Paris, France)"],
    [
      "Education",
      "1931: degree from the Faculty of Science, Paris; 1941: doctorate in science",
    ],
    [
      "Career",
      "1934: lecturer in the Faculty of Science; 1954: Head of the Department of Cellular Biochemistry, Pasteur Institute; 1971: Director of the Pasteur Institute",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "The chemical processes that take place in a cell are determined by the genes in DNA. But how the information in genes is passed on to protein-making was not known.",
    },
    {
      title: "How he thought about it",
      body: "Monod and Jacob showed that the information in genes is carried by a “messenger” and that proteins are then made. This messenger was the substance we now call RNA.",
    },
    {
      title: "How it was confirmed",
      body: "In the early 1960s Monod and Jacob showed that the way genes are switched on and off is regulated by genes themselves.",
    },
  ],
  stories: [
    {
      title: "His father and Darwin",
      body: "His father was a painter. Under the influence of his father, who read Darwin, he became interested in living things from an early age.",
    },
    {
      title: "Growing up in the south of France",
      body: "In 1917 the family moved to the south of France, where he spent his childhood. He thought of himself as a southerner rather than a Parisian.",
    },
    {
      title: "Music and sailing",
      body: "His favourite pastimes were music and sailing.",
    },
  ],
  impact: {
    lead: "He clarified how the information in genes is passed on and how the gene switch works. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "The gene switch",
        value: "Early 1960s",
        note: "He showed how whether a gene is on or off is regulated by the genes themselves.",
      },
      {
        label: "Pasteur Institute",
        value: "Director, 1971",
        note: "He led research as Director of the institute.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
