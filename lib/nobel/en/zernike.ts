import type { NobelEn } from "./types";

// フリッツ・ゼルニケの英語版。日本語のページ（laureates/zernike.ts）の訳。新しい事実は足していない。

export const ZERNIKE_EN: NobelEn = {
  tagline:
    "He invented the “phase contrast microscope,” which uses shifts in light waves to show transparent, hard-to-see objects clearly. It proved very useful in research on living cells.",
  photoAlt:
    "Black-and-white photograph of a man in formal dress with a chain ornament around his neck",
  photoCaption: "Frits Zernike (1953)",
  data: [
    ["Born", "16 July 1888, Amsterdam, the Netherlands"],
    ["Died", "10 March 1966"],
    ["Prize", "Nobel Prize in Physics 1953 (sole laureate)"],
    ["Affiliation at the time", "University of Groningen (the Netherlands)"],
    ["Education", "University of Amsterdam (entered 1905; doctorate 1915)"],
    [
      "Career",
      "1913: assistant in astronomy, University of Groningen; 1915: lecturer; 1920: professor",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "When light passes through a transparent object, the position of the crests of the light waves (the phase) shifts slightly. But our eyes cannot see this shift. How can transparent objects be seen clearly?",
    },
    {
      title: "How he thought about it",
      body: "One evening in 1930, in a laboratory painted completely black, Zernike hit upon a way to make the shift in light waves visible. When the light that has passed through the object is combined with the light that has passed beside it, the waves reinforce or cancel one another.",
    },
    {
      title: "How it was confirmed",
      body: "In this way transparent objects came to stand out clearly from their surroundings. The “phase contrast microscope” became an important tool, especially in research on living cells, and thousands were later made.",
    },
  ],
  stories: [
    {
      title: "Experimental equipment from pocket money",
      body: "From childhood he carried out experiment after experiment with equipment bought with his pocket money or given to him by companies. He built a small observatory using the spring of an old record player and even photographed a comet.",
    },
    {
      title: "Money rather than a gold medal",
      body: "When he won a prize for his research in 1912, he chose money instead of the gold medal. His reason was that he had already received a gold medal before.",
    },
    {
      title: "A family of mathematicians",
      body: "Both his father and his mother were mathematics teachers. He enjoyed solving mathematical problems together with his parents.",
    },
  ],
  impact: {
    lead: "He created a microscope that makes transparent objects visible, greatly helping the study of living things. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "The phase contrast method",
        value: "1930",
        note: "He used the shift in light waves to make transparent objects visible.",
      },
      {
        label: "Microscopes made",
        value: "Thousands",
        note: "Several companies made phase contrast microscopes in large numbers.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
