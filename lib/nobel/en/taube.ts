import type { NobelEn } from "./types";

// ヘンリー・タウビーの英語版。日本語のページ（laureates/taube.ts）の訳。新しい事実は足していない。

export const TAUBE_EN: NobelEn = {
  tagline:
    "A chemist who showed that when electrons move between metal ions, a molecule acts as a “bridge.”",
  data: [
    ["Born", "30 November 1915, Neudorf, Saskatchewan, Canada"],
    ["Died", "16 November 2005, Stanford, California, United States"],
    ["Prize", "Nobel Prize in Chemistry 1983 (sole laureate)"],
    ["Affiliation at the time", "Stanford University (United States)"],
    ["Education", "1935: graduated from the University of Saskatchewan; 1937: master’s at the same university; 1940: doctorate, University of California, Berkeley"],
    ["Career", "1941–46: Cornell University; 1946–61: University of Chicago; 1962–86: professor at Stanford University"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Atoms become ions by gaining or giving up electrons. Metals such as chromium and cobalt can give up two or three electrons. Metal ions in water join with other ions and molecules to form “complexes,” and electrons move between the metals inside them. But how the electrons move was not known.",
    },
    {
      title: "How he thought about it",
      body: "Around 1950 Taube showed that electrons do not jump directly from metal to metal. Instead, a molecule first forms a “bridge” between the two metal ions, and the electron crosses that bridge.",
    },
    {
      title: "How it was confirmed",
      body: "Even when the bridge was made longer, electrons still moved. The Nobel Foundation’s announcement says Taube’s ideas have proved useful especially in the chemistry of living things (biochemistry), and that breathing, which uses oxygen, also involves electron transfers.",
    },
  ],
  stories: [
    {
      title: "Studying in Canada",
      body: "He studied at the University of Saskatchewan in Canada, graduating in 1935 and earning a master’s degree in 1937.",
    },
    {
      title: "A doctorate at Berkeley",
      body: "In 1940 he earned his doctorate at the University of California, Berkeley, in the United States.",
    },
    {
      title: "From Chicago to Stanford",
      body: "After serving as chair of chemistry at the University of Chicago, he became a professor at Stanford University in 1962.",
    },
  ],
  impact: {
    lead: "Research on how electrons move became a foundation for the chemistry of metal compounds and for biochemistry. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "The electron “bridge”",
        value: "Around 1950",
        note: "He showed that a molecule bridges two metal ions and the electron crosses it.",
      },
      {
        label: "Use in biochemistry",
        value: "About ten years before the prize",
        note: "The Nobel Foundation’s announcement says Taube’s ideas came to be widely used, especially in biochemistry.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
