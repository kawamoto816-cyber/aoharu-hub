import type { NobelEn } from "./types";

// ハワード・フローリーの英語版。日本語のページ（laureates/florey.ts）の訳。新しい事実は足していない。

export const FLOREY_EN: NobelEn = {
  tagline:
    "A pathologist who, leading a research team together with Chain, showed that penicillin can be a “medicine” that defeats bacteria inside the body. He was born in Australia.",
  photoAlt:
    "Black-and-white photograph of a man in glasses and white clothing holding a glass dish",
  photoCaption: "Howard Florey (1930s)",
  data: [
    ["Born", "24 September 1898, Adelaide, Australia"],
    ["Died", "21 February 1968"],
    [
      "Prize",
      "Nobel Prize in Physiology or Medicine 1945 (one third each with Fleming and Chain)",
    ],
    ["Affiliation at the time", "University of Oxford (United Kingdom)"],
    [
      "Education",
      "University of Adelaide (graduated 1921); University of Oxford (Rhodes Scholar); University of Cambridge (doctorate 1927)",
    ],
    [
      "Career",
      "1931: Professor of Pathology, University of Sheffield; 1935: Professor of Pathology, University of Oxford; 1960: President of the Royal Society",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "In 1928 Fleming discovered penicillin. But penicillin breaks down easily and was hard to produce in pure form. Could it really become a medicine that cures disease?",
    },
    {
      title: "How he thought about it",
      body: "From 1938 Florey, together with Chain, systematically examined naturally occurring substances that act against bacteria. In 1939 the two led a team of British scientists.",
    },
    {
      title: "How it was confirmed",
      body: "The team succeeded in producing the medicine, a little at a time, from the liquid in which the penicillin mould grows. In a report in 1940 they showed that penicillin can be a medicine that defeats bacteria inside the body. Later it became possible to produce it in large quantities.",
    },
  ],
  stories: [
    {
      title: "From Australia to Britain",
      body: "After studying medicine at the University of Adelaide, he entered the University of Oxford as a Rhodes Scholar.",
    },
    {
      title: "His first interest was lysozyme",
      body: "His research with Chain began with an interest in the substance “lysozyme,” and later widened into research on what are now called antibiotics.",
    },
    {
      title: "President of the Royal Society",
      body: "From 1960 he was President of the Royal Society, the British society of scientists. He received honorary degrees from 17 universities.",
    },
  ],
  impact: {
    lead: "Showing that penicillin can be a medicine that defeats bacteria inside the body changed the treatment of infectious diseases. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Report showing it can be a medicine",
        value: "1940",
        note: "It showed that penicillin can be a medicine that defeats bacteria inside the body.",
      },
      {
        label: "Honorary degrees",
        value: "17 universities",
        note: "He received honorary degrees from many universities.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of the research on penicillin. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
