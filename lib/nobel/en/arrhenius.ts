import type { NobelEn } from "./types";

// アレニウスの英語版。日本語のページ（laureates/arrhenius.ts）の訳。新しい事実は足していない。

export const ARRHENIUS_EN: NobelEn = {
  tagline:
    "He put forward the theory of electrolytic dissociation: that electrolytes such as salts split into positive and negative “ions” when they dissolve in water. His doctoral thesis was not accepted at first, but it later became a foundation of chemistry.",
  photoAlt: "Sepia portrait of an elderly man with a white moustache",
  photoCaption: "Arrhenius",
  data: [
    ["Born", "19 February 1859, Vik, Sweden"],
    ["Died", "2 October 1927, Stockholm"],
    ["Prize", "Nobel Prize in Chemistry 1903 (sole laureate)"],
    [
      "Affiliation at the time",
      "Stockholm University (then Stockholms Högskola)",
    ],
    [
      "Education",
      "1876: mathematics, chemistry and physics at Uppsala University. 1884: doctoral thesis",
    ],
    [
      "Career",
      "1895: professor of physics at Stockholms Högskola (rector 1897–1905); 1905: director of the Nobel Institute for Physical Chemistry",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Electricity flows through water in which salts and the like are dissolved. Then what becomes of the dissolved substance in the water? How it conducts electricity was not clear.",
    },
    {
      title: "How he thought about it",
      body: "Arrhenius studied in detail how well dissolved substances conduct electricity. And in his doctoral thesis of 1884 he concluded that when electrolytes dissolve in water they split to some degree into positive and negative ions (they dissociate).",
    },
    {
      title: "How it was confirmed",
      body: "At Uppsala University the value of this thesis was not fully understood at first. But Ostwald recognized its importance and came all the way to Uppsala to meet him. According to the award ceremony speech, there were more than ten years of debate before the new theory was accepted.",
    },
  ],
  stories: [
    {
      title: "Round the laboratories of Europe",
      body: "On a travel grant from 1886 he worked with researchers across Europe, including Ostwald in Riga, Boltzmann in Graz and Van ’t Hoff in Amsterdam.",
    },
    {
      title: "Air and climate",
      body: "According to the Nobel Foundation’s biography, Arrhenius also worked out a theory that the amount of carbon dioxide in the atmosphere matters for the climate.",
    },
    {
      title: "Sweden’s first lecturer in physical chemistry",
      body: "In 1884, at Uppsala University, Arrhenius became the first lecturer in physical chemistry in Sweden.",
    },
  ],
  impact: {
    lead: "The theory of electrolytic dissociation became a foundation for understanding the chemistry of substances dissolved in water. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Until it was accepted",
        value: "More than 10 years",
        note: "The award ceremony speech says there were more than ten years of debate before the new theory was accepted.",
      },
      {
        label: "Support for another theory",
        value: "Van ’t Hoff",
        note: "The speech says that Arrhenius’s theory helped Van ’t Hoff’s theory to become widely accepted.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of the theory of electrolytic dissociation. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
