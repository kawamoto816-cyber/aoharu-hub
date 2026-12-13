import type { NobelEn } from "./types";

// セーサル・ミルスタインの英語版。日本語のページ（laureates/milstein.ts）の訳。新しい事実は足していない。

export const MILSTEIN_EN: NobelEn = {
  tagline:
    "An Argentine-born scientist who, together with Köhler, created a way to make large amounts of one kind of antibody (monoclonal antibodies).",
  data: [
    ["Born", "8 October 1927, Bahía Blanca, Argentina"],
    ["Died", "24 March 2002, Cambridge, United Kingdom"],
    ["Prize", "Nobel Prize in Physiology or Medicine 1984 (one third each with Jerne and Köhler)"],
    ["Affiliation at the time", "MRC Laboratory of Molecular Biology (Cambridge, United Kingdom)"],
    ["Education", "1952: University of Buenos Aires (chemistry); 1957: doctorate at the same university; 1960: PhD, University of Cambridge"],
    ["Career", "1961–63: National Institute of Microbiology, Buenos Aires; from 1963: MRC Laboratory of Molecular Biology, Cambridge"],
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
      title: "Chemistry in Buenos Aires",
      body: "After school in Bahía Blanca, he studied chemistry at the University of Buenos Aires.",
    },
    {
      title: "Meeting Sanger",
      body: "From 1958 he studied enzymes in Cambridge and came to work with Frederick Sanger.",
    },
    {
      title: "Into immunology",
      body: "On Sanger’s suggestion, he moved from enzyme research to research on immunity.",
    },
  ],
  impact: {
    lead: "Theories of how immunity works and the method for making monoclonal antibodies greatly changed medical research and diagnosis. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "A method to make monoclonal antibodies",
        value: "1975",
        note: "With Köhler he created a way to make large amounts of one kind of antibody.",
      },
      {
        label: "Uses",
        value: "Diagnosis and treatment",
        note: "The Nobel Foundation’s announcement says they are used to diagnose disease and in treatment such as transplantation.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
