import type { NobelEn } from "./types";

// ジョージ・ホイップルの英語版。日本語のページ（laureates/whipple.ts）の訳。新しい事実は足していない。

export const WHIPPLE_EN: NobelEn = {
  tagline:
    "He studied how food changes the way red blood cells are made. He showed that eating liver makes red blood cells form well, opening the way to the treatment of severe anaemia.",
  photoAlt: "Black-and-white portrait photograph of a man",
  photoCaption: "George Whipple (1934)",
  data: [
    ["Born", "28 August 1878, Ashland, New Hampshire, United States"],
    ["Died", "1 February 1976"],
    [
      "Prize",
      "Nobel Prize in Physiology or Medicine 1934 (one third each with Minot and Murphy)",
    ],
    ["Affiliation at the time", "University of Rochester"],
    [
      "Education",
      "Yale University (graduated 1900); Johns Hopkins University (M.D. 1905)",
    ],
    [
      "Career",
      "1914: Professor, University of California; 1921: Professor of Pathology and Dean of the medical school, University of Rochester",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Anaemia means having too few red blood cells in the blood. How can the body be made to produce many new red blood cells?",
    },
    {
      title: "How he thought about it",
      body: "At the beginning of the 1920s, Whipple and his colleagues studied how food changes the formation of new red blood cells. They found that red blood cells form well on a diet rich in liver, kidney, meat and apricots.",
    },
    {
      title: "How it was confirmed",
      body: "The most effective of all was raw liver itself. This result opened the way to treating people with severe anaemia (pernicious anaemia) by having them eat a large amount of liver every day.",
    },
  ],
  stories: [
    {
      title: "Born into a family of doctors",
      body: "His father and his paternal grandfather were both physicians. After Yale University he studied medicine at Johns Hopkins University.",
    },
    {
      title: "At a hospital in Panama",
      body: "After receiving his M.D., he worked for a year as a pathologist (a doctor who investigates the causes of disease) at Ancon Hospital in Panama.",
    },
    {
      title: "As dean of a medical school",
      body: "In 1921 he became Dean of the School of Medicine and Dentistry of the University of Rochester. Later he also served as a trustee of the Rockefeller Institute, among other posts.",
    },
  ],
  impact: {
    lead: "The discovery of liver therapy for anaemia led to the treatment of severe anaemia (pernicious anaemia). Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Research on food and red blood cells",
        value: "Early 1920s",
        note: "Red blood cells formed well on a diet rich in liver and similar foods.",
      },
      {
        label: "Shared by three",
        value: "One third each",
        note: "He received the prize in the same year as Minot and Murphy for liver therapy in anaemia.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
