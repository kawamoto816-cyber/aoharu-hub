import type { NobelEn } from "./types";

// ジョン・ベインの英語版。日本語のページ（laureates/vane.ts）の訳。新しい事実は足していない。

export const VANE_EN: NobelEn = {
  tagline:
    "He showed that aspirin, one of the most widely used medicines in the world, works by stopping prostaglandins from being made.",
  data: [
    ["Born", "29 March 1927, Tardebigg, United Kingdom"],
    ["Died", "19 November 2004, Farnborough, United Kingdom"],
    [
      "Prize",
      "Nobel Prize in Physiology or Medicine 1982 (one third each with Bergström and Samuelsson)",
    ],
    ["Affiliation at the time", "The Wellcome Research Laboratories (Beckenham, United Kingdom)"],
    [
      "Education",
      "From 1944: chemistry at the University of Birmingham; from 1946: pharmacology at the University of Oxford (doctorate 1953)",
    ],
    [
      "Career",
      "1953: Yale University, United States; later 18 years at the institute of the Royal College of Surgeons, London; from 1973: director of research and development at the Wellcome Foundation",
    ],
  ],
  steps: [
    { title: "What was unknown", body: "Prostaglandins are hormone-like substances that regulate the body’s functions and act when the body is attacked. About 50 years earlier, von Euler and others had first found such a substance. But what their structure was and how they were made was not known." },
    {
      title: "How he thought about it",
      body: "In 1971 Vane showed that aspirin works by stopping prostaglandins from being made. In 1976 he found a substance (prostacyclin) that widens small blood vessels and makes blood clots less likely to form.",
    },
    { title: "How it was confirmed", body: "The roles of prostaglandins and related substances became clear, leading to the development of medicines. The Nobel Foundation’s announcement says they are related to stomach ulcers, circulation disorders and relieving pain, among other things. How aspirin works also became clear." },
  ],
  stories: [
    {
      title: "Hooked on chemistry at 12",
      body: "From about age 12 he was absorbed in chemistry experiments and used a shed in the garden as his laboratory.",
    },
    {
      title: "Pharmacology rather than chemistry",
      body: "He studied chemistry at university but felt there were few experiments he could design himself. On his professor’s recommendation, he went to study pharmacology at the University of Oxford in 1946.",
    },
    {
      title: "Never overlook the unusual",
      body: "He said his teacher at Oxford taught him never to ignore anything unusual.",
    },
  ],
  impact: {
    lead: "Research on prostaglandins and related substances led to many medicines. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "How aspirin works",
        value: "1971",
        note: "He showed that aspirin works by stopping prostaglandins from being made.",
      },
      {
        label: "Prostacyclin",
        value: "1976",
        note: "He found a substance that widens small blood vessels and stops platelets from clumping together.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
