import type { NobelEn } from "./types";

// セルマン・ワクスマンの英語版。日本語のページ（laureates/waksman.ts）の訳。新しい事実は足していない。

export const WAKSMAN_EN: NobelEn = {
  tagline:
    "He studied the tiny living things in the soil (microorganisms) and, with his colleagues, found “streptomycin,” the first antibiotic effective against tuberculosis.",
  photoAlt:
    "Black-and-white photograph of a man in glasses seated in front of laboratory equipment",
  photoCaption: "Selman Waksman (1953)",
  data: [
    ["Born", "22 July 1888, Priluka, Russian Empire (now Ukraine)"],
    ["Died", "16 August 1973"],
    ["Prize", "Nobel Prize in Physiology or Medicine 1952 (sole laureate)"],
    ["Affiliation at the time", "Rutgers University (United States)"],
    [
      "Education",
      "Rutgers University (graduated in agriculture, 1915); University of California (doctorate in biochemistry, 1918)",
    ],
    [
      "Career",
      "1930: Professor, Rutgers University; 1940: Professor of Microbiology; 1949: Director of the Institute of Microbiology, Rutgers University",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Ever since Koch found that tuberculosis is caused by a bacterium, people had been searching for a medicine to cure it. Among the many microorganisms living in the soil, might there be one that holds the tuberculosis bacterium in check?",
    },
    {
      title: "How he thought about it",
      body: "In 1939 Waksman and his colleagues began examining, one after another, how microorganisms in the soil act on the tuberculosis bacterium. They found that a bacterium called Streptomyces held back the growth of the tuberculosis bacterium.",
    },
    {
      title: "How it was confirmed",
      body: "In 1943 his colleague Schatz extracted streptomycin from this bacterium. Streptomycin became a medicine effective against tuberculosis.",
    },
  ],
  stories: [
    {
      title: "Straight to America",
      body: "As soon as he obtained his school-leaving qualification in Odessa in 1910, he crossed to the United States. In 1911 he won a scholarship and entered Rutgers University.",
    },
    {
      title: "Many antibiotics",
      body: "With his students and colleagues he isolated a number of antibiotics besides streptomycin, including actinomycin (1940) and neomycin (1948).",
    },
    {
      title: "With money that came from research",
      body: "With part of the money earned from his research, he and his wife set up a foundation for microbiology.",
    },
  ],
  impact: {
    lead: "The first antibiotic effective against tuberculosis was found in a soil microorganism. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Streptomycin",
        value: "1943",
        note: "His colleague Schatz extracted it, and it became a medicine effective against tuberculosis.",
      },
      {
        label: "Papers and books written",
        value: "More than 400 papers; 18 books",
        note: "He left many writings on soil microorganisms and antibiotics.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
