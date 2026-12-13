import type { NobelEn } from "./types";

// ヴィタリー・ギンツブルクの英語版。日本語のページ（laureates/ginzburg.ts）の訳。新しい事実は足していない。

export const GINZBURG_EN: NobelEn = {
  tagline:
    "A Russian physicist who built a theory of superconductivity in the 1950s. At about 15 he worked as an assistant in an X-ray lab.",
  data: [
    ["Born", "4 October 1916, Moscow, Russia"],
    ["Died", "8 November 2009"],
    ["Prize", "Nobel Prize in Physics 2003 (one third each with Abrikosov and Leggett)"],
    ["Affiliation at the time", "P.N. Lebedev Physical Institute (Moscow, Russia)"],
    ["Education", "From 1933 Moscow State University; 1940 doctorate"],
    ["Career", "From 1940 Lebedev Physical Institute; from 1945 also taught at Gorky University"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Some metals lose all electrical resistance when cooled to very low temperatures (superconductivity). Liquid helium, at very low temperature, enters a state called “superfluidity” with no viscosity at all. Theories were needed to explain why these happen.",
    },
    {
      title: "How he thought about it",
      body: "In the 1950s Ginzburg built a theory of superconductivity, and Abrikosov used it to explain that in “type II superconductors,” which stay superconducting in strong magnetic fields, the field enters in the form of vortices. In the 1970s Leggett explained theoretically how the atoms of liquid helium-3 pair up and become ordered.",
    },
    {
      title: "How it was confirmed",
      body: "The Nobel Foundation’s announcement says superconducting materials are used in hospital MRI (magnetic resonance imaging) machines and particle accelerators. Understanding superfluids gives insight into how matter behaves in its lowest, most ordered state.",
    },
  ],
  stories: [
    {
      title: "An assistant at 15",
      body: "At about 15 he worked as an assistant in an X-ray lab with older friends.",
    },
    {
      title: "One book",
      body: "Reading a popular book about the physics of his day, he decided to become a physicist.",
    },
    {
      title: "A kind mentor",
      body: "When as a young researcher he suggested an idea that was wrong, his mentor listened kindly and encouraged him.",
    },
  ],
  impact: {
    lead: "The theories of superconductivity and superfluidity became a foundation of low-temperature physics. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Theory of superconductivity",
        value: "1950s",
        note: "He built a theory explaining superconductivity.",
      },
      {
        label: "MRI and accelerators",
        value: "Today",
        note: "Superconducting materials are used in MRI and particle accelerators.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
