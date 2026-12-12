import type { NobelEn } from "./types";

// フェオドル・リネンの英語版。日本語のページ（laureates/lynen.ts）の訳。新しい事実は足していない。

export const LYNEN_EN: NobelEn = {
  tagline:
    "A German biochemist who showed that cholesterol and fatty acids are made in the body from acetic acid through a great many steps.",
  data: [
    ["Born", "6 April 1911, Munich, Germany"],
    ["Died", "6 August 1979"],
    [
      "Prize",
      "Nobel Prize in Physiology or Medicine 1964 (with Konrad Bloch; one half)",
    ],
    [
      "Affiliation at the time",
      "Max Planck Institute for Cell Chemistry (Munich, Germany)",
    ],
    [
      "Education",
      "1930: entered the Department of Chemistry, University of Munich; 1937: graduated under Wieland",
    ],
    [
      "Career",
      "1953: Professor of Biochemistry, University of Munich; 1954: Director of the Max Planck Institute for Cell Chemistry",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Cholesterol is an important component of the body’s cells and is involved in various processes in the body. How, then, is it made in the body?",
    },
    {
      title: "How he thought about it",
      body: "Lynen and Bloch, each with their colleagues, investigated how cholesterol and fatty acids are made and converted in the body. Lynen studied, among other things, the chemical structure of “activated acetic acid.”",
    },
    {
      title: "How it was confirmed",
      body: "They showed that acetic acid is an important building material of cholesterol and that cholesterol is made through a great many reaction steps.",
    },
  ],
  stories: [
    {
      title: "His teacher was Wieland",
      body: "Of the teachers under whom he studied at the University of Munich, the one who left the strongest impression was Wieland, who received the Nobel Prize in Chemistry in 1927.",
    },
    {
      title: "Marrying his teacher’s daughter",
      body: "On 14 May 1937 he married Eva, the daughter of his teacher Wieland. They had five children.",
    },
    {
      title: "An institute of his own",
      body: "In 1954 he became Director of the Max Planck Institute for Cell Chemistry, newly created for him.",
    },
  ],
  impact: {
    lead: "Knowing how cholesterol is made helps in understanding disease. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Understanding heart disease and other illnesses",
        value: "How cholesterol is made",
        note: "It became important knowledge for understanding illnesses such as heart disease, in which changes in the making of cholesterol play a part.",
      },
      {
        label: "Director of the institute",
        value: "From 1954",
        note: "He continued his research at the Max Planck Institute for Cell Chemistry.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
