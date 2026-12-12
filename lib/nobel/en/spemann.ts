import type { NobelEn } from "./types";

// ハンス・シュペーマンの英語版。日本語のページ（laureates/spemann.ts）の訳。新しい事実は足していない。

export const SPEMANN_EN: NobelEn = {
  tagline:
    "He discovered that, as a body forms from a single cell, the embryo contains a region, the “organizer,” that directs the surrounding cells and tells them what to become.",
  photoAlt: "Black-and-white portrait photograph of a bearded man",
  photoCaption: "Hans Spemann (1935)",
  data: [
    ["Born", "27 June 1869, Stuttgart, Germany"],
    ["Died", "September 1941"],
    ["Prize", "Nobel Prize in Physiology or Medicine 1935 (sole laureate)"],
    ["Affiliation at the time", "University of Freiburg"],
    [
      "Education",
      "Universities of Heidelberg, Munich and Würzburg (degree 1895)",
    ],
    [
      "Career",
      "1908: Professor, University of Rostock; 1919: Professor of Zoology, University of Freiburg",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "A living thing starts from a single cell, which divides again and again to become an “embryo.” From the embryo, the brain, mouth, bones, intestine and other parts form. How is it decided where each part of the body will form?",
    },
    {
      title: "How he thought about it",
      body: "Around 1920 Spemann used fine glass tubes and tiny loops made from a child’s hair to move various parts of frog embryos and study them. He found that some cells change to fit their surroundings, while others have the power to “organise” their surroundings.",
    },
    {
      title: "How it was confirmed",
      body: "In 1924, together with Hilde Mangold, he found that the embryo contains a region that organises the surrounding cells and makes them form the beginnings of a new body. Spemann named this region the “organizer.”",
    },
  ],
  stories: [
    {
      title: "From bookseller to researcher",
      body: "His father ran a publishing house. After leaving school he helped in his father’s business and worked in a bookshop before beginning to study medicine at university.",
    },
    {
      title: "He also learned from Röntgen",
      body: "At the University of Würzburg he studied zoology, botany and physics. Among his teachers when he took his degree was Röntgen, the discoverer of X-rays.",
    },
    {
      title: "The front makes the head, the back the tail",
      body: "It was also found that the front part of the organizer tends to produce parts of the head and the back part tends to produce parts of the tail. In 1938 he wrote the book “Embryonic Development and Induction.”",
    },
  ],
  impact: {
    lead: "The discovery of the organizer greatly advanced research on how the body takes shape in the embryo. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Discovery of the organizer",
        value: "1924",
        note: "Found together with Hilde Mangold.",
      },
      {
        label: "Experiments moving parts of embryos",
        value: "Around 1920",
        note: "His tools were fine glass tubes and loops of a child’s hair.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
