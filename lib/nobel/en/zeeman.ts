import type { NobelEn } from "./types";

// ゼーマンの英語版。日本語のページ（laureates/zeeman.ts）の訳。新しい事実は足していない。

export const ZEEMAN_EN: NobelEn = {
  tagline:
    "He found that when a light source is placed in the force of a magnet, the lines of the light’s spectrum split into several. The electron theory of his teacher, Lorentz, explained it, and the link between light and electricity and magnetism became clear.",
  photoAlt: "Black-and-white portrait of a young man wearing glasses",
  photoCaption: "Zeeman (1902, portrait at the time of the Nobel Prize)",
  data: [
    ["Born", "25 May 1865, Zonnemaire, Zeeland, the Netherlands"],
    ["Died", "9 October 1943, Amsterdam"],
    ["Prize", "Nobel Prize in Physics 1902 (shared with Lorentz)"],
    ["Affiliation at the time", "Amsterdam University"],
    [
      "Education",
      "1885: Leiden University (studied under Kamerlingh Onnes and Lorentz). 1893: doctorate",
    ],
    [
      "Career",
      "1890: assistant to Lorentz; 1897: lecturer at the University of Amsterdam; 1908: director of the Physical Laboratory",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Faraday had found that magnetism rotates the direction of polarization of light, and Maxwell regarded light as an electromagnetic wave. Then does magnetism affect the very “source” that gives off light? This experiment, the last that Faraday worked on, had not succeeded.",
    },
    {
      title: "How he thought about it",
      body: "In the summer of 1896, guided by Maxwell’s theory, Zeeman took up Faraday’s last experiment once more. After many failures he found that when the light of a source placed in a magnetic field is spread into a spectrum, a single line splits into several lines. This is the “Zeeman effect.”",
    },
    {
      title: "How it was confirmed",
      body: "His teacher Lorentz explained the phenomenon with the electron theory he had published in 1892. What is more, he predicted even fine points that Zeeman had not yet noticed (the direction of vibration of the light of the split lines), and Zeeman later confirmed them. The award ceremony speech praises it as a splendid example of how important theory is to experiment.",
    },
  ],
  stories: [
    {
      title: "Teacher and assistant",
      body: "Zeeman studied under Lorentz at Leiden University and became Lorentz’s assistant in 1890. The Nobel Foundation’s page calls Lorentz Zeeman’s “mentor.”",
    },
    {
      title: "Lorentz and the “electron”",
      body: "The Nobel Foundation’s biography says that the idea of the electron goes back to Lorentz. In 1878, at the age of 24, Lorentz became professor of theoretical physics at Leiden University.",
    },
    {
      title: "The road to the theory of relativity",
      body: "The “Lorentz transformation” that Lorentz set out in 1904, which supposes that a moving body contracts slightly, opened the way to Einstein’s special theory of relativity, the biography says.",
    },
    {
      title: "The Zeeman Laboratory",
      body: "In 1923 a new laboratory was built for Zeeman. It is now the Zeeman Laboratory of the University of Amsterdam.",
    },
  ],
  impact: {
    lead: "The Zeeman effect became a clue for investigating the nature of whatever gives off light. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "The particles that give off light",
        value: "They carry negative charge",
        note: "Zeeman’s discovery showed that the particles that give off light carry negative charge, and that the ratio of their charge to their mass is larger than expected.",
      },
      {
        label: "Later explanation",
        value: "On to atomic and quantum theory",
        note: "The more complicated splitting found later (the anomalous Zeeman effect) was explained by Bohr’s atomic theory, quantum theory and the idea of electron spin.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of the Zeeman effect. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
