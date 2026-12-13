import type { NobelEn } from "./types";

// リュック・モンタニエの英語版。日本語のページ（laureates/montagnier.ts）の訳。新しい事実は足していない。

export const MONTAGNIER_EN: NobelEn = {
  tagline:
    "A French scientist who found HIV with Barré-Sinoussi. As a young man he recorded pond algae turning toward light with a microscope and camera.",
  data: [
    ["Born", "18 August 1932, Chabris, France"],
    ["Died", "8 February 2022, Paris, France"],
    ["Prize", "Nobel Prize in Physiology or Medicine 2008 (one quarter each with Barré-Sinoussi)"],
    ["Affiliation at the time", "World Foundation for AIDS Research and Prevention (Paris, France)"],
    ["Education", "Medicine and sciences at Poitiers and Paris"],
    ["Career", "Sorbonne; research in the UK; Institut Curie; from 1972 Institut Pasteur"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "In the early 1980s a new disease in which the immune system stops working (AIDS) became a concern. Some patients had swollen lymph glands, but the cause was unknown.",
    },
    {
      title: "How he thought about it",
      body: "In 1983 Barré-Sinoussi and Montagnier found a new retrovirus in patients. Retroviruses can build their genes into a cell’s DNA. The virus was later named HIV (human immunodeficiency virus).",
    },
    {
      title: "How it was confirmed",
      body: "HIV was found to attack lymphocytes, immune cells, and to cause AIDS. The Nobel Foundation says the discovery was crucial in greatly improving treatment for people with AIDS.",
    },
  ],
  stories: [
    {
      title: "Algae that follow light",
      body: "He filmed pond algae turning their chloroplasts toward light, frame by frame with a microscope and camera.",
    },
    {
      title: "Books on atoms",
      body: "In high school he was fascinated by popular books on atomic physics.",
    },
    {
      title: "An inspiring professor",
      body: "A botany professor introduced him to new biology, such as the DNA double helix and how viruses are built.",
    },
  ],
  impact: {
    lead: "The discovery of HIV was a key step toward better AIDS treatment. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Discovery of HIV",
        value: "1983",
        note: "He found a new retrovirus in patients.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
