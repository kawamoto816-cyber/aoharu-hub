import type { NobelEn } from "./types";

// スネ・ベリストロームの英語版。日本語のページ（laureates/bergstrom.ts）の訳。新しい事実は足していない。

export const BERGSTROM_EN: NobelEn = {
  tagline:
    "He isolated prostaglandins, substances that regulate the body’s functions, and was the first to reveal their structure.",
  data: [
    ["Born", "10 January 1916, Stockholm, Sweden"],
    ["Died", "15 August 2004, Stockholm, Sweden"],
    [
      "Prize",
      "Nobel Prize in Physiology or Medicine 1982 (one third each with Samuelsson and Vane)",
    ],
    ["Affiliation at the time", "Karolinska Institutet (Stockholm, Sweden)"],
    ["Education", "1944: doctorate in medicine, Karolinska Institutet"],
    [
      "Career",
      "1947–58: professor at Lund University; 1958–80: professor at Karolinska Institutet (rector, 1969–77)",
    ],
  ],
  steps: [
    { title: "What was unknown", body: "Prostaglandins are hormone-like substances that regulate the body’s functions and act when the body is attacked. About 50 years earlier, von Euler and others had first found such a substance. But what their structure was and how they were made was not known." },
    {
      title: "How he thought about it",
      body: "In the 1950s Bergström isolated pure prostaglandins (PGE and PGF) and determined their structure. He also showed that prostaglandins are made from a kind of fat (unsaturated fatty acids).",
    },
    { title: "How it was confirmed", body: "The roles of prostaglandins and related substances became clear, leading to the development of medicines. The Nobel Foundation’s announcement says they are related to stomach ulcers, circulation disorders and relieving pain, among other things. How aspirin works also became clear." },
  ],
  stories: [
    {
      title: "Research abroad",
      body: "When he was young he did research in London, New York, Basel in Switzerland and elsewhere.",
    },
    {
      title: "From Lund to Stockholm",
      body: "He became a professor at Lund University in 1947 and at Karolinska Institutet in 1958.",
    },
    {
      title: "Leading the institute",
      body: "From 1969 to 1977 he served as rector of Karolinska Institutet.",
    },
  ],
  impact: {
    lead: "Research on prostaglandins and related substances led to many medicines. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "The structure of prostaglandins",
        value: "1950s",
        note: "He isolated pure PGE and PGF and determined their structure.",
      },
      {
        label: "As medicines",
        value: "Stomach ulcers and more",
        note: "Prostaglandins are used in medicines such as those that reduce the risk of stomach ulcers.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
