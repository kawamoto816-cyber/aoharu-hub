import type { NobelEn } from "./types";

// アルトゥーリ・ヴィルタネンの英語版。日本語のページ（laureates/virtanen.ts）の訳。新しい事実は足していない。

export const VIRTANEN_EN: NobelEn = {
  tagline:
    "In Finland, with its long winters, he devised a method of preserving fodder grass without losing its nutrients. It made it possible to obtain milk as nutritious in winter as in summer.",
  photoAlt:
    "Photograph of a man in a white coat standing at a laboratory bench lined with flasks",
  photoCaption: "Virtanen in his laboratory (1934)",
  data: [
    ["Born", "15 January 1895, Helsinki, in present-day Finland"],
    ["Died", "11 November 1973"],
    ["Prize", "Nobel Prize in Chemistry 1945 (sole laureate)"],
    ["Affiliation at the time", "University of Helsinki (Finland)"],
    [
      "Education",
      "University of Helsinki (chemistry, biology and physics; doctorate 1919); later studied in Zurich and Stockholm",
    ],
    [
      "Career",
      "1921: director of the laboratory of the dairy cooperative Valio; 1931: director of the Biochemical Research Institute, Helsinki; 1939: Professor of Biochemistry, University of Helsinki",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "In countries with cold winters, obtaining nutritious food all year round means preserving the nutrients in food. How can the nutrients of the grass fed to cows be kept until winter?",
    },
    {
      title: "How he thought about it",
      body: "In 1932 Virtanen devised a method that uses hydrochloric acid and sulphuric acid to check certain changes that take place in fodder grass. With it, the proteins and vitamins of the grass could be preserved. The method is called the “AIV method.”",
    },
    {
      title: "How it was confirmed",
      body: "Cows fed on the preserved grass could give nutritious milk all year round without fodder being imported from abroad. The aim was to produce milk in winter with as many vitamins as milk from summer pasture.",
    },
  ],
  stories: [
    {
      title: "In a dairy laboratory",
      body: "After university he worked as a chemist in the laboratory of Valio, the Finnish dairy cooperative, and became director of the laboratory in 1921. He also did research on improving the quality of dairy products.",
    },
    {
      title: "The red colour of bean roots",
      body: "From around 1925 he studied how the “root nodules” that form on the roots of plants of the bean family take up nitrogen from the air. He showed that the red pigment of the nodules (leghaemoglobin) plays an important part.",
    },
    {
      title: "Studying in Europe",
      body: "After his doctorate he studied physical chemistry in Zurich, and bacteriology and enzyme research in Stockholm.",
    },
  ],
  impact: {
    lead: "The method of preserving fodder made it possible to produce nutritious milk all year round even in cold countries. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Year he devised the method",
        value: "1932",
        note: "Using hydrochloric and sulphuric acid, he preserved the proteins and vitamins of fodder grass.",
      },
      {
        label: "Imports of fodder",
        value: "No longer needed",
        note: "Cows could give nutritious milk all year round without fodder being imported from abroad.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
