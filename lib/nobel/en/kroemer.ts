import type { NobelEn } from "./types";

// ハーバート・クレーマーの英語版。日本語のページ（laureates/kroemer.ts）の訳。新しい事実は足していない。

export const KROEMER_EN: NobelEn = {
  tagline:
    "A physicist who proposed heterostructure transistors and lasers. In high school he made a deal to stay quiet in class instead of doing homework.",
  data: [
    ["Born", "25 August 1928, Weimar, Germany"],
    ["Died", "8 March 2024"],
    ["Prize", "Nobel Prize in Physics 2000 (one quarter each with Alferov)"],
    ["Affiliation at the time", "University of California, Santa Barbara (United States)"],
    ["Education", "1947: finished gymnasium; University of Jena; 1952: doctorate in physics, University of Göttingen"],
    ["Career", "1954–57: RCA Laboratories; 1959–66: Varian Associates; 1968–76: professor, University of Colorado; then UC Santa Barbara"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Electronic devices are built by combining many small parts such as transistors. In 1959 Kilby and others showed that many parts could be grouped together on a single semiconductor board (the integrated circuit, or chip).",
    },
    {
      title: "How he thought about it",
      body: "In 1957 Kroemer proposed a transistor using a “heterostructure,” in which thin layers of different semiconductors are stacked. In 1963 Kroemer and Alferov each proposed a heterostructure laser. Heterostructures became the basis for fast, small electronic parts and parts that give off light.",
    },
    {
      title: "How it was confirmed",
      body: "The Nobel Foundation’s announcement says these are used in mobile phone base stations, lasers in internet fiber-optic cables, CD players and bar-code readers, LEDs in traffic lights, and in computers, cars, space probes and medical scanners.",
    },
  ],
  stories: [
    {
      title: "A deal with his teacher",
      body: "His physics teacher agreed he would get top grades without homework if he kept quiet in class. Later he was even asked to give a lesson himself.",
    },
    {
      title: "Grandmother on a straight line",
      body: "He still tells students a physicist’s joke that on a double-log plot even “my grandmother fits on a straight line.”",
    },
    {
      title: "Being bored gracefully",
      body: "A teacher told him one purpose of higher education is to learn to be bored gracefully.",
    },
  ],
  impact: {
    lead: "Semiconductor heterostructures and integrated circuits became the foundation of today’s information society. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Heterostructure transistor",
        value: "1957",
        note: "He proposed a transistor with layers of different semiconductors.",
      },
      {
        label: "Heterostructure laser",
        value: "1963",
        note: "A laser with layers of different semiconductors was proposed.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
