import type { NobelEn } from "./types";

// ジョルジュ・ケーラーの英語版。日本語のページ（laureates/kohler.ts）の訳。新しい事実は足していない。

export const KOHLER_EN: NobelEn = {
  tagline:
    "In Milstein’s laboratory he found a way to make cells that go on producing one kind of antibody without limit.",
  data: [
    ["Born", "17 April 1946, Munich, Germany"],
    ["Died", "1 March 1995, Freiburg, Germany"],
    ["Prize", "Nobel Prize in Physiology or Medicine 1984 (one third each with Jerne and Milstein)"],
    ["Affiliation at the time", "Basel Institute for Immunology (Switzerland)"],
    ["Education", "From 1965 biology at the University of Freiburg; 1971: diploma in biology; 1974: doctorate"],
    ["Career", "1974–76: Milstein’s laboratory in Cambridge, United Kingdom; from 1976: Basel Institute for Immunology"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "The body has “antibodies” that stick to things that enter from outside (antigens) and stop them working. The body can make millions of kinds of antibodies, but each cell makes only one kind. How are antibodies made, and how does immunity work?",
    },
    {
      title: "How they thought about it",
      body: "In 1975 Köhler and Milstein devised a way to fuse antibody-making cells with cancer cells that keep multiplying. The fused cells go on making one kind of antibody (a monoclonal antibody) without limit.",
    },
    {
      title: "How it was confirmed",
      body: "The Nobel Foundation’s announcement says monoclonal antibodies are used to identify diseases and types of cancer, in virus research, to purify substances, and in treatment such as transplantation.",
    },
  ],
  stories: [
    {
      title: "Biology at Freiburg",
      body: "He finished school in 1965 and began studying biology at the University of Freiburg.",
    },
    {
      title: "Research on teaching by computer",
      body: "For his 1971 diploma he studied, alongside research on E. coli, ways of teaching with computers.",
    },
    {
      title: "The 1975 paper",
      body: "In 1975, while in Milstein’s laboratory, the two published a paper on cells that keep producing a chosen antibody.",
    },
  ],
  impact: {
    lead: "Theories of how immunity works and the method for making monoclonal antibodies greatly changed medical research and diagnosis. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "A method to make monoclonal antibodies",
        value: "1975",
        note: "He fused antibody-making cells with cancer cells to create cells that keep making one kind of antibody.",
      },
      {
        label: "A major advance of the 1970s",
        value: "Medicine and biology",
        note: "The Nobel Foundation’s announcement calls this method the most important methodological advance in biomedicine in the 1970s.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
