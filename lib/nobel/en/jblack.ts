import type { NobelEn } from "./types";

// ジェームズ・ブラックの英語版。日本語のページ（laureates/jblack.ts）の訳。新しい事実は足していない。

export const JBLACK_EN: NobelEn = {
  tagline:
    "He designed a heart medicine (beta-blocker) and a stomach-ulcer medicine based on how the body’s receptors work.",
  data: [
    ["Born", "14 June 1924, Uddingston, Scotland"],
    ["Died", "21 March 2010"],
    ["Prize", "Nobel Prize in Physiology or Medicine 1988 (one third each with Elion and Hitchings)"],
    ["Affiliation at the time", "King’s College Hospital Medical School, University of London (United Kingdom)"],
    ["Education", "Entered the University of St Andrews at 15 (medicine); graduated 1946"],
    ["Career", "1958–64: ICI Pharmaceuticals; from 1964 another drug company; 1977–84: Wellcome Foundation; from 1984: King’s College"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Until then, many medicines were made by slightly changing substances found in nature. Could medicines instead be designed from knowledge of how the body’s cells work and how diseased cells differ from normal ones?",
    },
    {
      title: "How he thought about it",
      body: "The hormone adrenaline attaches to “receptors” on cells and makes the heart work hard. Black designed a medicine that blocks those receptors, and in 1964 made propranolol (a beta-blocker).",
    },
    {
      title: "How it was confirmed",
      body: "In 1972 he studied the histamine receptors in the stomach (H2 receptors), and in 1975 made a medicine that reduces stomach acid (cimetidine). Beta-blockers are used for heart disease and cimetidine for stomach ulcers, and ulcer surgery became less common.",
    },
  ],
  stories: [
    {
      title: "From daydreamer to university",
      body: "He tended to daydream at school, but his mathematics teacher urged him to take the university exam, and he entered the University of St Andrews at 15.",
    },
    {
      title: "Devoted to music",
      body: "Between 12 and 14 he studied music intensively.",
    },
    {
      title: "Inspired by a professor",
      body: "In his first year he was moved by the lectures of the biologist D’Arcy Thompson.",
    },
  ],
  impact: {
    lead: "Designing medicines from knowledge of how the body works greatly changed the treatment of many diseases. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Beta-blockers",
        value: "1964",
        note: "He made a medicine (propranolol) that blocks adrenaline receptors and calms the heart.",
      },
      {
        label: "A stomach-ulcer medicine",
        value: "1975",
        note: "He made a medicine (cimetidine) that reduces stomach acid, and ulcer surgery became less common.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
