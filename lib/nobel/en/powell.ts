import type { NobelEn } from "./types";

// セシル・パウエルの英語版。日本語のページ（laureates/powell.ts）の訳。新しい事実は足していない。

export const POWELL_EN: NobelEn = {
  tagline:
    "By examining the tracks that particles leave in an emulsion like photographic film, he found the “pi-meson” that Hideki Yukawa had predicted.",
  data: [
    ["Born", "5 December 1903, Tonbridge, United Kingdom"],
    ["Died", "9 August 1969"],
    ["Prize", "Nobel Prize in Physics 1950 (sole laureate)"],
    ["Affiliation at the time", "Bristol University (United Kingdom)"],
    [
      "Education",
      "University of Cambridge (research at the Cavendish Laboratory under C. T. R. Wilson and Rutherford; doctorate 1927)",
    ],
    [
      "Career",
      "1927: research assistant, Bristol University; 1948: Professor of Physics, Bristol University",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Hideki Yukawa had predicted that there is a particle (the meson) that carries the force binding protons and neutrons firmly together in the atomic nucleus. Does this particle really exist?",
    },
    {
      title: "How he thought about it",
      body: "When a charged particle passes through a photographic emulsion, a track remains after development. From around 1938 Powell used this method to study cosmic rays. It also turned out that the length of a track gives an accurate measure of how far the particle travelled.",
    },
    {
      title: "How it was confirmed",
      body: "In 1947 he found that when cosmic ray particles collide with atomic nuclei in the emulsion, another, short-lived particle is produced. This was the “pi-meson” that Yukawa had predicted.",
    },
  ],
  stories: [
    {
      title: "A scholarship at 11",
      body: "From the local primary school he won a scholarship at the age of 11 to the Judd School in Tonbridge.",
    },
    {
      title: "He joined a volcano expedition too",
      body: "In 1936 he joined an expedition studying volcanic activity as its seismologist and went to the West Indies. He returned to Bristol in 1937.",
    },
    {
      title: "High into the sky by balloon",
      body: "In 1952 he led a joint European expedition for high-altitude balloon flights on the island of Sardinia, Italy. His pleasures were squash and tennis.",
    },
  ],
  impact: {
    lead: "By the method of studying particle tracks in photographic emulsion, he found the meson that Yukawa had predicted. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Discovery of the pi-meson",
        value: "1947",
        note: "He found a short-lived particle produced when cosmic ray particles collide with atomic nuclei in the emulsion.",
      },
      {
        label: "Studying cosmic rays with emulsion",
        value: "From around 1938",
        note: "He carried out cosmic ray experiments by the method of recording particle tracks directly.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
