import type { NobelEn } from "./types";

// アンリ・モアッサンの英語版。日本語のページ（laureates/moissan.ts）の訳。新しい事実は足していない。

export const MOISSAN_EN: NobelEn = {
  tagline:
    "In 1886 he was the first to isolate “fluorine,” an element that reacts so violently that no one had been able to isolate it. He also built an electric furnace that uses the heat of an electric arc, and opened up the chemistry of high temperatures.",
  photoAlt: "Black-and-white portrait of a man with a greying beard",
  photoCaption: "Henri Moissan (around 1906)",
  data: [
    ["Born", "28 September 1852, Paris, France"],
    ["Died", "20 February 1907, Paris"],
    ["Prize", "Nobel Prize in Chemistry 1906 (sole laureate)"],
    ["Affiliation at the time", "Sorbonne (University of Paris)"],
    [
      "Education",
      "Studied in Frémy’s laboratory at the Museum of Natural History and elsewhere. 1880: doctorate",
    ],
    [
      "Career",
      "1886: professor at the School of Pharmacy. 1900: professor of inorganic chemistry at the University of Paris. More than 300 papers",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Fluorine is an element that reacts at once and violently with other things. It reacts even with cold water. What is more, hydrogen fluoride containing no water does not conduct electricity, so fluorine could not be obtained by electrolysis either.",
    },
    {
      title: "How he thought about it",
      body: "Moissan began his research on fluorine in 1884. In 1885 he found that a solution of potassium fluoride in hydrogen fluoride stays liquid even below 0 °C and can be electrolysed.",
    },
    {
      title: "How it was confirmed",
      body: "In 1886, by this method, he isolated fluorine for the first time. According to the award ceremony speech, by refining the apparatus he became able to obtain fluorine gas continuously for hours. It was also found, among other things, that fluorine reacts with carbon and silicon at ordinary temperature to form gases.",
    },
  ],
  stories: [
    {
      title: "An electric furnace at 3,500 degrees",
      body: "He built a furnace that uses the heat of an electric arc. According to the Nobel Foundation’s biography, it reached as much as 3,500 degrees. With this furnace he made many heat-resistant carbides (compounds with carbon).",
    },
    {
      title: "Tiny diamonds",
      body: "According to the award ceremony speech, he melted iron with carbon dissolved in it in the electric furnace, cooled it suddenly, and made very small diamonds.",
    },
    {
      title: "Metals obtained in the furnace",
      body: "According to the award ceremony speech, by decomposing carbides he obtained pure lumps of tungsten, molybdenum and titanium.",
    },
    {
      title: "After the award ceremony",
      body: "According to the Nobel Foundation’s biography, he died suddenly in Paris in February 1907, shortly after returning from the award ceremony in Stockholm.",
    },
  ],
  impact: {
    lead: "The isolation of fluorine and the electric furnace opened the way for a chemistry that handles high temperatures and violent reactions. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Isolating fluorine",
        value: "1886",
        note: "He was the first to isolate fluorine, which no one had been able to isolate.",
      },
      {
        label: "Temperature of the electric furnace",
        value: "Up to 3,500 degrees",
        note: "A furnace that uses the heat of an electric arc.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of the discovery of fluorine or of the electric furnace. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
