import type { NobelEn } from "./types";

// バルーク・ブランバーグの英語版。日本語のページ（laureates/blumberg.ts）の訳。新しい事実は足していない。

export const BLUMBERG_EN: NobelEn = {
  tagline:
    "While studying the blood of people from many parts of the world, he unexpectedly found a clue leading to the hepatitis B virus. It led to a vaccine and to screening tests.",
  data: [
    ["Born", "28 July 1925, New York, United States"],
    ["Died", "5 April 2011, Moffett Field, California, United States"],
    ["Prize", "Nobel Prize in Physiology or Medicine 1976 (one half)"],
    [
      "Affiliation at the time",
      "Institute for Cancer Research (Philadelphia, United States)",
    ],
    [
      "Education",
      "Union College (physics); 1947: Columbia University medical school; 1955–57: doctorate in biochemistry, University of Oxford",
    ],
    [
      "Career",
      "1951–53: Bellevue Hospital; 1957–64: US National Institutes of Health (NIH); 1964: Institute for Cancer Research, Philadelphia",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Jaundice (a yellowing of the skin and other parts) comes from inflammation of the liver and is one symptom of several kinds of hepatitis. What, then, causes hepatitis, and how does it spread?",
    },
    {
      title: "How he thought about it",
      body: "Around 1969 Blumberg was studying the proteins in the blood of people from many parts of the world. In the course of this he unexpectedly found the agent that transmits hepatitis B.",
    },
    {
      title: "How it was confirmed",
      body: "Blumberg linked it to a previously unknown kind of virus. Some people who carry this virus do not fall ill. This discovery led to a vaccine and to tests that prevent the disease from spreading through blood transfusions.",
    },
  ],
  stories: [
    {
      title: "From physics to medicine",
      body: "At college he studied physics and then went on to graduate study in mathematics. From 1947 he studied at Columbia University’s medical school.",
    },
    {
      title: "Research around the world",
      body: "Starting with research in Suriname in South America as a medical student, he did research in many parts of the world, including Nigeria, India, Japan and Australia.",
    },
    {
      title: "Running and hiking",
      body: "He enjoyed middle-distance running, squash, canoeing and hiking.",
    },
  ],
  impact: {
    lead: "The discovery of the hepatitis B virus led to a vaccine and to screening of blood for transfusion. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Finding the agent of hepatitis B",
        value: "Around 1969",
        note: "From research on blood proteins, he found the agent that transmits hepatitis B, leading to a vaccine and tests.",
      },
      {
        label: "Institute for Cancer Research, Philadelphia",
        value: "From 1964",
        note: "He led a research group at the Institute for Cancer Research.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
