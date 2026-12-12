import type { NobelEn } from "./types";

// オットー・ワールブルクの英語版。日本語のページ（laureates/warburg.ts）の訳。新しい事実は足していない。

export const WARBURG_EN: NobelEn = {
  tagline:
    "He established that the “respiratory enzyme,” which works when cells breathe using oxygen, is a red pigment containing iron, similar to the pigment of blood. He is also known for research on cancer cells.",
  photoAlt: "Black-and-white portrait photograph of a man",
  photoCaption: "Otto Warburg (1931)",
  data: [
    ["Born", "8 October 1883, Freiburg, Germany"],
    ["Died", "1 August 1970"],
    ["Prize", "Nobel Prize in Physiology or Medicine 1931 (sole laureate)"],
    ["Affiliation at the time", "Kaiser Wilhelm Institute (Berlin)"],
    [
      "Education",
      "1906: doctorate in chemistry, Berlin (under Emil Fischer); 1911: M.D., Heidelberg",
    ],
    [
      "Career",
      "1918: Professor, Kaiser Wilhelm Institute for Biology; 1931: Director, Kaiser Wilhelm Institute for Cell Physiology",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Inside cells, nutrients are broken down and the energy for building the cell is extracted. This “respiration” needs enzymes. But which enzyme is at work was not known.",
    },
    {
      title: "How he thought about it",
      body: "Warburg first studied the respiration of very young organisms such as sea urchins. He then measured the amount of oxygen used by living cells and examined which enzyme was reacting.",
    },
    {
      title: "How it was confirmed",
      body: "In 1928 he concluded that the respiratory enzyme he had been looking for is a red pigment containing iron, similar to haemoglobin, the pigment of blood. This discovery opened new ways of studying the metabolism and respiration of cells.",
    },
  ],
  stories: [
    {
      title: "A physicist father",
      body: "His father, Emil Warburg, was a physicist and head of Germany’s national institute of physics and technology. Otto took doctorates in both chemistry and medicine.",
    },
    {
      title: "Research on cancer cells",
      body: "He showed that cancer cells can survive and grow even without oxygen. He also did research on photosynthesis, and in his later years studied the chemotherapy of cancer and how X-rays act.",
    },
    {
      title: "A love of horses",
      body: "He remained unmarried all his life, and enjoyed equestrian sport as his hobby.",
    },
  ],
  impact: {
    lead: "The discovery of the respiratory enzyme became a foundation for knowing how cells extract energy. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "The nature of the respiratory enzyme",
        value: "1928",
        note: "He concluded that it is a red pigment containing iron.",
      },
      {
        label: "The book on the origin of cancer cells",
        value: "1955",
        note: "A book bringing together his research on cancer cells.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
