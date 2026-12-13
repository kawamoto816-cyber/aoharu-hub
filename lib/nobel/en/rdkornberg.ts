import type { NobelEn } from "./types";

// ロジャー・コーンバーグの英語版。日本語のページ（laureates/rdkornberg.ts）の訳。新しい事実は足していない。

export const RDKORNBERG_EN: NobelEn = {
  tagline:
    "An American biochemist who revealed, like a photograph down to the atom, how DNA’s information is copied into RNA.",
  data: [
    ["Born", "24 April 1947, St. Louis, Missouri, United States"],
    ["Prize", "Nobel Prize in Chemistry 2006 (sole laureate)"],
    ["Affiliation at the time", "Stanford University (United States)"],
    ["Education", "Harvard University (chemistry); 1972 doctorate, Stanford University"],
    ["Career", "From 1972 Laboratory of Molecular Biology, Cambridge, UK; from 1976 Harvard Medical School; from 1978 Stanford Medical School"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Genetic information is in DNA. To make proteins, the information in DNA must first be copied into “messenger RNA” (transcription). How transcription works in cells with a nucleus was not well understood.",
    },
    {
      title: "How he thought about it",
      body: "Using yeast, Kornberg isolated the molecules involved in transcription, and from 2000 onward used X-rays to reveal 3D images showing, down to the atomic level, how RNA is built from DNA.",
    },
    {
      title: "How it was confirmed",
      body: "The Nobel Foundation’s announcement says understanding transcription is linked to diseases such as cancer, heart disease and inflammation, and to how stem cells become different kinds of cells.",
    },
  ],
  stories: [
    {
      title: "Yeast worked after all",
      body: "Yeast was thought unsuitable for such research, but a graduate student succeeded by slightly changing the experiment’s ingredients.",
    },
    {
      title: "Joy in the library",
      body: "He was thrilled to find in a library paper that the DNA length he had predicted matched earlier results.",
    },
  ],
  impact: {
    lead: "Revealing how transcription works was a big step toward understanding the basics of life. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "3D images of transcription",
        value: "From 2000",
        note: "He revealed at atomic level how RNA is built from DNA.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
