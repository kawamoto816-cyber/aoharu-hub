import type { NobelEn } from "./types";

// カメルリング・オネスの英語版。日本語のページ（laureates/onnes.ts）の訳。新しい事実は足していない。

export const ONNES_EN: NobelEn = {
  tagline:
    "In 1908 he was the first to turn helium gas into a liquid. In 1911 he found “superconductivity,” in which the electrical resistance of mercury cooled still further disappears.",
  photoAlt:
    "Sepia portrait of a smiling man with a moustache, with a signature below",
  photoCaption: "Kamerlingh Onnes (1913)",
  data: [
    ["Born", "21 September 1853, Groningen, the Netherlands"],
    ["Died", "21 February 1926, Leiden"],
    ["Prize", "Nobel Prize in Physics 1913 (sole laureate)"],
    ["Affiliation at the time", "Leiden University"],
    [
      "Education",
      "University of Groningen; Heidelberg (under Bunsen and Kirchhoff). 1879: doctorate",
    ],
    [
      "Career",
      "1878: assistant at the polytechnic in Delft; 1882: professor of experimental physics at Leiden University",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "What properties does matter have when it is cooled to near absolute zero (the lowest temperature)? To find out, very low temperatures first had to be produced.",
    },
    {
      title: "How he thought about it",
      body: "To test van der Waals’s “law of corresponding states” over a wide range of temperatures, Onnes built a low-temperature laboratory in Leiden. With ingeniously devised apparatus, in 1908 he at last turned helium into a liquid. Later he cooled it to about 0.9 K (kelvin), the closest approach to absolute zero at that time.",
    },
    {
      title: "How it was confirmed",
      body: "When metals were cooled with liquid helium and their electrical resistance was measured, in 1911 the electrical resistance of mercury disappeared completely a few degrees above absolute zero. This phenomenon came to be called “superconductivity.” The same thing happened in pure metals such as tin and lead.",
    },
  ],
  stories: [
    {
      title: "A gold medal at 18",
      body: "In 1871, at the age of 18, he received a gold medal for a prize essay at the University of Utrecht.",
    },
    {
      title: "A school for training craftsmen",
      body: "In 1901 he founded a school to train instrument-makers, who build experimental apparatus, and glass-blowers. Excellent apparatus was indispensable for low-temperature research.",
    },
    {
      title: "His pupils carried it on",
      body: "His pupils Keesom and De Haas continued the research at still lower temperatures. The laboratory is now called the “Kamerlingh Onnes Laboratory.”",
    },
  ],
  impact: {
    lead: "The technique of producing very low temperatures and the discovery of superconductivity opened up the field of low-temperature physics. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Liquefaction of helium",
        value: "1908",
        note: "He turned helium into a liquid for the first time.",
      },
      {
        label: "Temperature reached",
        value: "About 0.9 K",
        note: "The closest approach to absolute zero at that time.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of low-temperature research or the discovery of superconductivity. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
