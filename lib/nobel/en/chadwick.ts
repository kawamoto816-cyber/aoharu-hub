import type { NobelEn } from "./types";

// ジェームズ・チャドウィックの英語版。日本語のページ（laureates/chadwick.ts）の訳。新しい事実は足していない。

export const CHADWICK_EN: NobelEn = {
  tagline:
    "He discovered the “neutron,” a particle without electric charge inside the atomic nucleus. In 1932 he proved that there is a particle with almost the same mass as the proton and no charge.",
  photoAlt: "Black-and-white photograph of a man sitting at a table",
  photoCaption: "James Chadwick (at the 1933 Solvay Conference)",
  data: [
    ["Born", "20 October 1891, United Kingdom"],
    ["Died", "24 July 1974"],
    ["Prize", "Nobel Prize in Physics 1935 (sole laureate)"],
    ["Affiliation at the time", "Liverpool University"],
    [
      "Education",
      "Manchester University (graduated 1911; M.Sc. 1913)",
    ],
    [
      "Career",
      "1923: Assistant Director of Research, Cavendish Laboratory; 1935: Professor of Physics, Liverpool University",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "In 1930 Becker and Bothe found that when alpha particles (helium nuclei) strike the metal beryllium, a radiation with strong power to pass through matter is given off. What was this radiation?",
    },
    {
      title: "How he thought about it",
      body: "Some thought the radiation was high-energy electromagnetic waves (a relative of light). Rutherford, on the other hand, had long thought that there might be a particle without charge inside the atomic nucleus.",
    },
    {
      title: "How it was confirmed",
      body: "In 1932 Chadwick proved that this radiation consists of particles with no charge and almost the same mass as the proton. The particle was named the “neutron.”",
    },
  ],
  stories: [
    {
      title: "Working under Rutherford",
      body: "After Manchester University he studied radioactivity under Rutherford. From 1919, at the University of Cambridge, he again worked with Rutherford on the structure of the atomic nucleus.",
    },
    {
      title: "To Geiger",
      body: "In 1913 he won a scholarship and went to Berlin, Germany, where he worked under Geiger.",
    },
    {
      title: "Gardening and fishing",
      body: "His hobbies were gardening and fishing.",
    },
  ],
  impact: {
    lead: "The discovery of the neutron greatly advanced research on the atomic nucleus. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Discovery of the neutron",
        value: "1932",
        note: "A particle with no charge and almost the same mass as the proton.",
      },
      {
        label: "The book “Radiations from Radioactive Substances”",
        value: "1930",
        note: "Written with Rutherford and Ellis.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
