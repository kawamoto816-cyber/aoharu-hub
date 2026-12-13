import type { NobelEn } from "./types";

// ウィリアム・ケーリンの英語版。日本語のページ（laureates/kaelin.ts）の訳。新しい事実は足していない。

export const KAELIN_EN: NobelEn = {
  tagline:
    "An American physician-scientist who revealed how the protein HIF is destroyed when oxygen is normal. From an early age he was good at math.",
  data: [
    ["Born", "23 November 1957, New York, United States"],
    ["Prize", "Nobel Prize in Physiology or Medicine 2019 (one third each with Ratcliffe and Semenza)"],
    ["Affiliation at the time", "Harvard Medical School, Howard Hughes Medical Institute, Dana-Farber Cancer Institute and others (Boston, United States)"],
    ["Education", "Duke University (chemistry and mathematics); 1982 medical degree, Duke"],
    ["Career", "Training at Johns Hopkins; from 1987 Dana-Farber Cancer Institute; from 2002 professor, Harvard Medical School"],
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
      title: "Good at math",
      body: "He was a math whiz in his early school years, attended a university summer science program and wrote computer programs.",
    },
    {
      title: "A toy microscope",
      body: "As a child he played with a toy microscope and other science toys, and ran a lemonade stand.",
    },
    {
      title: "Playing with neighbors",
      body: "He remembers free time spent playing games with neighborhood children.",
    },
  ],
  impact: {
    lead: "Discovering how cells sense oxygen led to research on treating many diseases. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "How HIF is destroyed",
        value: "2001",
        note: "He showed how HIF-1α is destroyed when oxygen is present.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
