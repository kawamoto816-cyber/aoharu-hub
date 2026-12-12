import type { NobelEn } from "./types";

// パーシー・ブリッジマンの英語版。日本語のページ（laureates/bridgman.ts）の訳。新しい事実は足していない。

export const BRIDGMAN_EN: NobelEn = {
  tagline:
    "While repairing a broken piece of apparatus, he hit on a new device that prevents leaks. Applying pressures 100,000 times that of the atmosphere, he studied the properties of more than 100 substances.",
  photoAlt:
    "Black-and-white photograph of a man in glasses standing at a lectern decorated with flowers",
  photoCaption: "Percy Bridgman (December 1946)",
  data: [
    ["Born", "21 April 1882, Cambridge, Massachusetts, United States"],
    ["Died", "20 August 1961"],
    ["Prize", "Nobel Prize in Physics 1946 (sole laureate)"],
    ["Affiliation at the time", "Harvard University (United States)"],
    ["Education", "Harvard University (graduated 1904; doctorate 1908)"],
    [
      "Career",
      "Taught at Harvard University from 1908; 1926: Professor of Mathematics and Natural Philosophy; 1950: University Professor (Higgins Professor)",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "In 1905 Bridgman set out to study how light behaves under high pressure. But the experimental apparatus broke. How can very high pressures be applied?",
    },
    {
      title: "How he thought about it",
      body: "While repairing the apparatus, he hit on a new device for sealing the gap. It worked better than expected and became a way of eliminating leaks. When still higher pressures were needed, he also adopted a method of supporting the vessel from the outside.",
    },
    {
      title: "How it was confirmed",
      body: "At pressures up to 100,000 times that of the atmosphere, he studied more than 100 substances: how much they are compressed, how well they conduct electricity and heat, their viscosity and more. It became possible to observe how the structure and properties of substances change under high pressure.",
    },
  ],
  stories: [
    {
      title: "From a broken apparatus",
      body: "His research on high pressures began with an idea that came to him while he was repairing a broken apparatus.",
    },
    {
      title: "Valuing what can be measured",
      body: "He strongly supported the position that ideas in physics have no meaning unless they are thought of in a form that can be observed. In 1927 he wrote the book “The Logic of Modern Physics.”",
    },
    {
      title: "Born and educated in Cambridge",
      body: "He was born in Cambridge, Massachusetts, and in 1900 entered Harvard University in the same town. From 1908 he taught at Harvard.",
    },
  ],
  impact: {
    lead: "He opened the way to studying the behaviour of matter under high pressure. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Pressure applied",
        value: "Up to 100,000 atmospheres",
        note: "He studied the properties of substances at pressures up to 100,000 atmospheres.",
      },
      {
        label: "Substances studied",
        value: "More than 100",
        note: "He studied compressibility, the conduction of electricity and heat, tensile strength, viscosity and more.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
