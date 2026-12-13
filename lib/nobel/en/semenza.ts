import type { NobelEn } from "./types";

// グレッグ・セメンザの英語版。日本語のページ（laureates/semenza.ts）の訳。新しい事実は足していない。

export const SEMENZA_EN: NobelEn = {
  tagline:
    "An American physician-scientist who found HIF-1, the protein that switches on genes when oxygen is low. His high-school biology teacher’s stories drew him in.",
  data: [
    ["Born", "1956, New York, United States"],
    ["Prize", "Nobel Prize in Physiology or Medicine 2019 (one third each with Kaelin and Ratcliffe)"],
    ["Affiliation at the time", "Johns Hopkins University (United States)"],
    ["Education", "Harvard University (biology); 1984 MD and PhD, University of Pennsylvania"],
    ["Career", "Pediatrics training at Duke; Johns Hopkins University (professor from 1999)"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Cells use oxygen to make energy. How cells sense when oxygen runs low, and change the body’s response, was not known.",
    },
    {
      title: "How he thought about it",
      body: "In 1991 Semenza published work on how low oxygen switches genes on, and in 1995 found a protein called HIF-1. When oxygen is low, HIF-1α is protected and switches on genes such as the one for EPO, a hormone that increases red blood cells. In 2001 Kaelin and Ratcliffe showed that when oxygen is normal, HIF-1α is tagged and destroyed with the help of a protein called VHL.",
    },
    {
      title: "How it was confirmed",
      body: "The Nobel Foundation’s announcement says the discoveries open promising new strategies to fight anemia, cancer and many other diseases.",
    },
  ],
  stories: [
    {
      title: "Lessons like stories",
      body: "His first-year high-school biology teacher told vivid stories of discoveries and the scientists behind them.",
    },
    {
      title: "A first experiment",
      body: "In a summer research program he did his first lab work; his pipetting was clumsy, but he loved it.",
    },
    {
      title: "The subway below",
      body: "A subway ran under his college dorm room, making the floor rumble.",
    },
  ],
  impact: {
    lead: "Discovering how cells sense oxygen led to research on treating many diseases. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "HIF-1",
        value: "1995",
        note: "He found HIF-1, which switches on genes when oxygen is low.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
