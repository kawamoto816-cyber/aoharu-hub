import type { NobelEn } from "./types";

// テオドール・スヴェドベリの英語版。日本語のページ（laureates/svedberg.ts）の訳。新しい事実は足していない。
// 2つ目の話は、戦争の時期のことを訳していない（ノーベル賞ページの決まり）。

export const SVEDBERG_EN: NobelEn = {
  tagline:
    "He built the “ultracentrifuge,” an instrument that spins at tremendous speed and gathers heavy molecules towards the outside. It made it possible to study the weight and size of large molecules such as proteins.",
  photoAlt: "Black-and-white portrait photograph of a man wearing a tie",
  photoCaption: "The Svedberg (1920)",
  data: [
    ["Born", "30 August 1884, Fleräng, Sweden"],
    ["Died", "25 February 1971, Örebro, Sweden"],
    ["Prize", "Nobel Prize in Chemistry 1926 (sole laureate)"],
    ["Affiliation at the time", "Uppsala University"],
    ["Education", "Uppsala University (doctorate 1908)"],
    [
      "Career",
      "1912: Professor of Physical Chemistry, Uppsala University; from 1949: head of an institute of nuclear chemistry",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "How heavy and how large are colloid particles and large molecules such as proteins? They were too small to be measured by ordinary methods.",
    },
    {
      title: "How he thought about it",
      body: "In 1925 Svedberg built the “ultracentrifuge,” which spins a liquid at tremendous speed. When it spins, the heavier a molecule is, the more it is pulled outwards and settles.",
    },
    {
      title: "How it was confirmed",
      body: "By measuring how molecules settle, their weight, size and shape could be found. He showed that the molecules of a given pure protein are all the same size. The ultracentrifuge also made it possible to tell whether impurities are present.",
    },
  ],
  stories: [
    {
      title: "Showing that molecules really exist",
      body: "In his doctoral thesis he presented a new way of making colloid particles and supported the theory of Brownian motion by experiment. This became clear evidence that molecules really exist.",
    },
    {
      title: "An ancient manuscript in colour",
      body: "He photographed in colour the Codex Argenteus, a manuscript written in the ancient Gothic language, to help research on it.",
    },
    {
      title: "Painting and plants",
      body: "His hobbies were painting and studying plants.",
    },
  ],
  impact: {
    lead: "The ultracentrifuge became an important tool for studying large molecules such as proteins. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Ultracentrifuge",
        value: "1925",
        note: "An instrument that spins very fast to find the weight of molecules.",
      },
      {
        label: "The book “The Ultracentrifuge”",
        value: "1940",
        note: "Written with his colleague Pedersen.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of the ultracentrifuge. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
