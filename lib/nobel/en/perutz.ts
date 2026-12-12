import type { NobelEn } from "./types";

// マックス・ペルーツの英語版。日本語のページ（laureates/perutz.ts）の訳。新しい事実は足していない。

export const PERUTZ_EN: NobelEn = {
  tagline:
    "Using X-rays, he determined the shape of “haemoglobin,” the protein that carries oxygen in the blood.",
  data: [
    ["Born", "19 May 1914, Vienna, Austria"],
    ["Died", "6 February 2002"],
    ["Prize", "Nobel Prize in Chemistry 1962 (with Kendrew; one half)"],
    [
      "Affiliation at the time",
      "Medical Research Council (MRC) Laboratory of Molecular Biology (Cambridge, United Kingdom)",
    ],
    [
      "Education",
      "1932: University of Vienna; 1936: research under Bernal at the Cavendish Laboratory, University of Cambridge",
    ],
    [
      "Career",
      "1939: research assistant to Bragg; 1947: head of the Medical Research Council’s unit for molecular biology; 1962: Chairman of the Laboratory of Molecular Biology",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Haemoglobin is a protein that carries oxygen. But what shape it has was not known.",
    },
    {
      title: "How he thought about it",
      body: "When X-rays are directed at a crystal, the X-rays that pass through form a pattern. By photographing and studying that pattern, the shape of the molecules that make up the crystal can be found. From 1937 Perutz began to study haemoglobin by this method.",
    },
    {
      title: "How it was confirmed",
      body: "After long years of research, in 1959 he brought together his work on the structure of haemoglobin. He went on studying the haemoglobin molecule and how it works.",
    },
  ],
  stories: [
    {
      title: "Thanks to a chemistry teacher",
      body: "His family urged him to study law, but a schoolteacher awakened his interest in chemistry. His parents, too, allowed him to study the chemistry he loved.",
    },
    {
      title: "Cycling between laboratories",
      body: "He did the protein chemistry at one laboratory and the X-ray experiments at the Cavendish Laboratory, going back and forth by bicycle and so linking biology and physics.",
    },
    {
      title: "A love of mountains",
      body: "He also studied the crystals of glaciers and how they flow, but that is said to have been an excuse for working in the mountains. He loved mountaineering and also enjoyed walking, skiing and gardening.",
    },
  ],
  impact: {
    lead: "He opened the way to determining the shapes of proteins with X-rays. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "The structure of haemoglobin",
        value: "1959",
        note: "He determined the shape of haemoglobin from X-ray patterns.",
      },
      {
        label: "The start of the research",
        value: "1937",
        note: "His research on haemoglobin began from a conversation with Haurowitz in Prague.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
