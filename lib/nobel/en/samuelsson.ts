import type { NobelEn } from "./types";

// ベンクト・サムエルソンの英語版。日本語のページ（laureates/samuelsson.ts）の訳。新しい事実は足していない。

export const SAMUELSSON_EN: NobelEn = {
  tagline:
    "He revealed in detail how prostaglandins and related substances are made and how they change.",
  data: [
    ["Born", "21 May 1934, Halmstad, Sweden"],
    ["Died", "5 July 2024, Mölle, Sweden"],
    [
      "Prize",
      "Nobel Prize in Physiology or Medicine 1982 (one third each with Bergström and Vane)",
    ],
    ["Affiliation at the time", "Karolinska Institutet (Stockholm, Sweden)"],
    [
      "Education",
      "Medicine at Lund University; biochemistry research at Karolinska Institutet (doctoral thesis 1960); 1961: medical degree",
    ],
    [
      "Career",
      "1961–62: Harvard University; 1967–72: professor at the Royal Veterinary College, Stockholm; from 1973: professor at Karolinska Institutet (rector, 1983–95)",
    ],
  ],
  steps: [
    { title: "What was unknown", body: "Prostaglandins are hormone-like substances that regulate the body’s functions and act when the body is attacked. About 50 years earlier, von Euler and others had first found such a substance. But what their structure was and how they were made was not known." },
    {
      title: "How he thought about it",
      body: "In the 1960s and 1970s Samuelsson studied in detail how prostaglandins are made from a kind of fat and how they change. Along the way he found new related substances such as thromboxanes and leukotrienes.",
    },
    { title: "How it was confirmed", body: "The roles of prostaglandins and related substances became clear, leading to the development of medicines. The Nobel Foundation’s announcement says they are related to stomach ulcers, circulation disorders and relieving pain, among other things. How aspirin works also became clear." },
  ],
  stories: [
    {
      title: "Medicine and research at the same time",
      body: "He studied medicine at Lund University, then moved to Karolinska Institutet, where he did biochemistry research alongside his medical studies.",
    },
    {
      title: "Starting from cholesterol",
      body: "His first interest was how cholesterol changes in the body. After that he researched prostaglandins together with Bergström.",
    },
    {
      title: "A year at Harvard",
      body: "In 1961–62 he did research in a chemistry laboratory at Harvard University in the United States.",
    },
  ],
  impact: {
    lead: "Research on prostaglandins and related substances led to many medicines. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Finding new related substances",
        value: "1960s–70s",
        note: "He found thromboxanes, leukotrienes and others, and revealed the pathways by which prostaglandins are made.",
      },
      {
        label: "Toward medicines",
        value: "Blood clots, inflammation, allergies",
        note: "This research helped in developing medicines for blood clots, inflammation and allergies.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
