import type { NobelEn } from "./types";

// アドルフ・ヴィンダウスの英語版。日本語のページ（laureates/windaus.ts）の訳。新しい事実は足していない。

export const WINDAUS_EN: NobelEn = {
  tagline:
    "He studied the “sterols,” the family of substances that includes cholesterol. He showed that when ultraviolet light falls on a substance called ergosterol, vitamin D is formed.",
  photoAlt: "Black-and-white portrait photograph of a man",
  photoCaption: "Adolf Windaus (1928)",
  data: [
    ["Born", "25 December 1876, Berlin, Germany"],
    ["Died", "9 June 1959"],
    ["Prize", "Nobel Prize in Chemistry 1928 (sole laureate)"],
    ["Affiliation at the time", "Göttingen University"],
    [
      "Education",
      "Studied medicine in Freiburg and Berlin, then turned to chemistry (doctorate 1899–1900)",
    ],
    [
      "Career",
      "1913: Professor, University of Innsbruck; 1915 to 1944: Professor, Göttingen University",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Cholesterol is an important material of the body’s cells and is involved in many of the body’s functions. But its structure was not well understood.",
    },
    {
      title: "How he thought about it",
      body: "From 1901 Windaus studied cholesterol and its relatives, the “sterols.” In 1919 he converted cholesterol into a substance of the bile acid family, showing that sterols and bile acids are closely related.",
    },
    {
      title: "How it was confirmed",
      body: "A lack of vitamin D causes “rickets,” in which the bones become weak. Windaus showed that when ultraviolet light falls on the sterol called ergosterol, vitamin D is formed.",
    },
  ],
  stories: [
    {
      title: "From medicine to chemistry",
      body: "He first studied medicine, but in Berlin he heard the lectures of the chemist Emil Fischer and was strongly drawn to chemistry. His doctoral thesis was on substances in the plant digitalis that act on the heart.",
    },
    {
      title: "The discovery of histamine",
      body: "With his colleague Knoop he studied substances with the imidazole form, and found “histamine,” which plays an important role in the body.",
    },
    {
      title: "His close friend Wieland",
      body: "Wieland, who received the 1927 chemistry prize and studied the bile acids, was a close friend. His student Butenandt also later received a Nobel Prize.",
    },
  ],
  impact: {
    lead: "The study of sterols and vitamin D gave a clue to the link between the bone disease “rickets” and vitamins. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Start of research on cholesterol",
        value: "1901",
        note: "He began the research in Freiburg.",
      },
      {
        label: "Joint research in the United States",
        value: "1925",
        note: "In New York he took part in research on the vitamin that prevents rickets.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
