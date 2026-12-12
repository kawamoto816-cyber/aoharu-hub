import type { NobelEn } from "./types";

// フリッツ・プレーグルの英語版。日本語のページ（laureates/pregl.ts）の訳。新しい事実は足していない。

export const PREGL_EN: NobelEn = {
  tagline:
    "He created “organic microanalysis,” a way to find out accurately what a substance is made of from only a few milligrams. It helped in studying substances from the body that can be obtained only in small amounts.",
  photoAlt: "Black-and-white portrait photograph of a man with a moustache",
  photoCaption: "Fritz Pregl (1923)",
  data: [
    [
      "Born",
      "3 September 1869, Laibach, Austria-Hungary (now Ljubljana, Slovenia)",
    ],
    ["Died", "13 December 1930, Graz, Austria"],
    ["Prize", "Nobel Prize in Chemistry 1923 (sole laureate)"],
    ["Affiliation at the time", "Graz University"],
    ["Education", "Studied medicine at Graz University (M.D. 1894)"],
    [
      "Career",
      "1907: forensic chemist in Graz; 1910–1913: Professor, University of Innsbruck; 1913: Graz University",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Pregl was studying proteins and substances found in bile (bile acids). But he could obtain only very small amounts of the substances he wanted to examine, and the research could not move forward.",
    },
    {
      title: "How he thought about it",
      body: "Then the answer was to create a method that could analyse very small amounts. At the University of Innsbruck, Pregl devised one new instrument after another, including a very sensitive balance (a microbalance).",
    },
    {
      title: "How it was confirmed",
      body: "By 1912 he could measure the amounts of carbon, hydrogen, nitrogen, sulphur and other elements in 5–13 mg of a substance. Later, 3–5 mg was enough.",
    },
  ],
  stories: [
    {
      title: "From physician to chemist",
      body: "He first studied medicine and did research in physiology. He also studied chemistry, and for short periods studied in Germany under Ostwald and Emil Fischer.",
    },
    {
      title: "“An unexpected honour”",
      body: "According to the biographical page, the Nobel Prize was for him the “greatest and most unexpected honour.” After the prize, many chemists came to Graz to learn the method.",
    },
    {
      title: "The Pregl Prize",
      body: "He never married. He left money to the Academy of Sciences in Vienna, and the “Fritz Pregl Prize” was created.",
    },
  ],
  impact: {
    lead: "Microanalysis greatly advanced research on substances that can be obtained only in small amounts. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Amount needed for analysis",
        value: "3–5 mg",
        note: "The amount of substance needed to measure carbon, hydrogen, nitrogen and other elements.",
      },
      {
        label: "The book “Quantitative Organic Microanalysis”",
        value: "1917",
        note: "It was later published up to a seventh edition (1958).",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of microanalysis. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
