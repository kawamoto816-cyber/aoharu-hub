import type { NobelEn } from "./types";

// アーネスト・ローレンスの英語版。日本語のページ（laureates/lawrence.ts）の訳。新しい事実は足していない。

export const LAWRENCE_EN: NobelEn = {
  tagline:
    "He invented the “cyclotron,” a machine that uses electric and magnetic forces to speed up small particles while sending them round and round in a spiral.",
  photoAlt:
    "Black-and-white photograph of a man wearing glasses and work clothes, holding a piece of equipment",
  photoCaption: "Ernest Lawrence",
  data: [
    ["Born", "8 August 1901, Canton, South Dakota, United States"],
    ["Died", "27 August 1958, Palo Alto, California, United States"],
    ["Prize", "Nobel Prize in Physics 1939 (sole laureate)"],
    ["Affiliation at the time", "University of California, Berkeley"],
    [
      "Education",
      "University of South Dakota (degree in chemistry 1922); University of Minnesota; University of Chicago; Yale University (doctorate 1925)",
    ],
    [
      "Career",
      "1928: Associate Professor, University of California, Berkeley; 1930: Professor; from 1936: Director of the Radiation Laboratory",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "When small particles strike an atomic nucleus, the nucleus is sometimes changed. The faster the particles, the more easily they enter the nucleus. But making particles very fast required a very high voltage.",
    },
    {
      title: "How he thought about it",
      body: "In 1929 Lawrence conceived a machine that uses an electric force (electric field) and a magnetic force (magnetic field) to send protons round a spiral path while speeding them up little by little. This is the cyclotron. It can make particles very fast without using a high voltage.",
    },
    {
      title: "How it was confirmed",
      body: "By making the accelerated particles strike atoms, hundreds of radioactive isotopes of the known elements were found. Lawrence built larger and more powerful cyclotrons one after another.",
    },
  ],
  stories: [
    {
      title: "The youngest professor at Berkeley",
      body: "In 1930 he became a professor at the University of California, Berkeley. He was the youngest professor at Berkeley.",
    },
    {
      title: "Into medicine with his brother",
      body: "His brother, John Lawrence, became director of the laboratory of medical physics at Berkeley, and together they advanced research on using the cyclotron in medicine and biology.",
    },
    {
      title: "Boating and tennis",
      body: "His hobbies were boating, tennis, ice skating and music.",
    },
  ],
  impact: {
    lead: "The cyclotron greatly advanced research on atomic nuclei and new radioactive isotopes. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Radioactive isotopes found",
        value: "Hundreds",
        note: "Found by making particles accelerated in the cyclotron strike atoms.",
      },
      {
        label: "Papers written (1924–1940)",
        value: "56",
        note: "Published mainly in journals such as The Physical Review.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
