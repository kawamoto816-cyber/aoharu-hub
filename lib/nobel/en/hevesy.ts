import type { NobelEn } from "./types";

// ゲオルク・ド・ヘヴェシーの英語版。日本語のページ（laureates/hevesy.ts）の訳。新しい事実は足していない。

export const HEVESY_EN: NobelEn = {
  tagline:
    "He opened up the method of using radioactive isotopes as “markers” to follow how substances move through plants and the body. He was also involved in the discovery of the element hafnium.",
  photoAlt:
    "Black-and-white portrait photograph of a young man with a moustache",
  photoCaption: "George de Hevesy (around 1913)",
  data: [
    ["Born", "1 August 1885, Budapest, Austria-Hungary (now Hungary)"],
    ["Died", "5 July 1966"],
    [
      "Prize",
      "Nobel Prize in Chemistry 1943 (sole laureate; awarded in 1944)",
    ],
    ["Affiliation at the time", "Stockholm University (Sweden)"],
    [
      "Education",
      "University of Budapest; Technical University of Berlin; doctorate at the University of Freiburg in 1908",
    ],
    [
      "Career",
      "Studied under Rutherford in Manchester; from 1920: Bohr’s institute in Copenhagen; 1926: Professor, University of Freiburg",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "To know how living things work, it is important to follow how the various elements move through the body or through plants. Then how can they be followed?",
    },
    {
      title: "How he thought about it",
      body: "In 1913 Hevesy tried to separate an isotope of radium from lead, and failed. He then realised the reverse: by using that radioactive isotope, lead could be given a “marker.”",
    },
    {
      title: "How it was confirmed",
      body: "In 1923 he published the first study using this method. From 1934 he used labelled atoms to study the workings of the bodies of plants and animals. The method came to play an important part in chemistry and biology.",
    },
  ],
  stories: [
    {
      title: "The discovery of hafnium",
      body: "In 1923, in Copenhagen, he discovered the new element hafnium together with Coster.",
    },
    {
      title: "Under Rutherford",
      body: "In 1910 he studied under Rutherford in Manchester in the United Kingdom, and began work on the chemistry of radioactivity.",
    },
    {
      title: "A prize presented the following year",
      body: "The Chemistry Prize for 1943 was not decided in that year’s selection, and was awarded to Hevesy in the following year, 1944.",
    },
  ],
  impact: {
    lead: "The method of using isotopes as markers came to be widely used in chemistry, biology and medicine. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "First tracer study",
        value: "1923",
        note: "He published the first study using an isotope as a marker.",
      },
      {
        label: "Element discovered",
        value: "Hafnium (1923)",
        note: "Found in Copenhagen together with Coster.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
