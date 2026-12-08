import type { NobelEn } from "./types";

// レイリーの英語版。日本語のページ（laureates/rayleigh.ts）の訳。新しい事実は足していない。

export const RAYLEIGH_EN: NobelEn = {
  tagline:
    "He weighed gases with the utmost accuracy and noticed that the nitrogen of the air is very slightly heavier. From that tiny difference, argon, which had been hidden in the air, was found.",
  photoAlt: "Sepia portrait of a man with a moustache and side whiskers",
  photoCaption: "Rayleigh (an engraving based on a photograph)",
  data: [
    ["Born", "12 November 1842, Essex, England"],
    ["Died", "30 June 1919, Witham, Essex"],
    ["Prize", "Nobel Prize in Physics 1904 (sole laureate)"],
    ["Affiliation at the time", "Royal Institution of Great Britain, London"],
    [
      "Education",
      "1861: mathematics at Trinity College, Cambridge. 1865: first place in the mathematics examination",
    ],
    [
      "Career",
      "1879: succeeded Maxwell as head of the Cavendish Laboratory; 1887: professor at the Royal Institution; 1905: President of the Royal Society",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Rayleigh set out to measure the densities (the weight for the same volume) of the main gases as accurately as possible. Then nitrogen extracted from the air was, for some reason, always heavier than nitrogen made from compounds.",
    },
    {
      title: "How he thought about it",
      body: "According to the award ceremony speech, the difference was at least 0.5%. The error of measurement was only about one fiftieth of that difference. Rayleigh thought that the nitrogen of the air might not be nitrogen alone, but might have a heavier, still unknown gas mixed into it.",
    },
    {
      title: "How it was confirmed",
      body: "In 1894 Rayleigh, together with Ramsay, isolated that gas and studied its properties. This was “argon,” and it made up about 1% of the air. The speech says that this discovery led to Ramsay’s discovery of helium and other gases.",
    },
  ],
  stories: [
    {
      title: "Ramsay too, in the same year",
      body: "Ramsay, who found argon together with him, received the Nobel Prize in Chemistry in the same year, 1904.",
    },
    {
      title: "Following Maxwell",
      body: "In 1879 Rayleigh succeeded Maxwell, known for electromagnetism, as head of the Cavendish Laboratory in Cambridge.",
    },
    {
      title: "A book on sound",
      body: "In 1877–1878 he published the two-volume book The Theory of Sound. His research was very wide-ranging: sound and waves, colour vision, electricity and magnetism, the scattering of light, the flow of liquids and more.",
    },
    {
      title: "A baron and a scientist",
      body: "Rayleigh succeeded his father as baron. In 1876 he handed the management of the estate over to his younger brother so that he could devote himself to research.",
    },
  ],
  impact: {
    lead: "Not overlooking a tiny difference in weight led to the discovery of a new element. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "The difference in the weight of nitrogen",
        value: "At least 0.5%",
        note: "Nitrogen taken from the air was heavier than nitrogen made from compounds, and the error of measurement was only about one fiftieth of the difference.",
      },
      {
        label: "Argon",
        value: "About 1% of the air",
        note: "The speech says that argon is a constituent making up about 1% of the air.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of the precise measurement of gases. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
