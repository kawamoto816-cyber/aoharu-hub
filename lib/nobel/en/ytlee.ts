import type { NobelEn } from "./types";

// 李遠哲の英語版。日本語のページ（laureates/ytlee.ts）の訳。新しい事実は足していない。

export const YTLEE_EN: NobelEn = {
  tagline:
    "A Taiwan-born chemist who greatly extended the molecular beam method he learned under Herschbach, making it possible to study reactions in burning and in the atmosphere.",
  data: [
    ["Born", "19 November 1936, Hsinchu, Taiwan"],
    ["Prize", "Nobel Prize in Chemistry 1986 (one third each with Herschbach and Polanyi)"],
    ["Affiliation at the time", "University of California, Berkeley (United States)"],
    ["Education", "1959: graduated from National Taiwan University; master’s at National Tsing Hua University; 1965: doctorate, University of California, Berkeley"],
    ["Career", "1967: Harvard University (under Herschbach); 1968: University of Chicago; from 1974: University of California, Berkeley; 1994–2006: President of Academia Sinica, Taiwan"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "In a chemical reaction, molecules collide and new molecules form. But exactly what happens at the moment of collision was not known in detail.",
    },
    {
      title: "How he thought about it",
      body: "From 1967 he did research under Herschbach and then greatly improved the molecular beam apparatus. Two streams of molecules with fixed energy (molecular beams) are made to cross, and reactions happen where they meet. By measuring the motion, mass and energy of the molecules produced, the course of the reaction was mapped. Lee made it possible to study reactions of larger molecules as well.",
    },
    {
      title: "How it was confirmed",
      body: "A new field called “reaction dynamics,” which studies the instant when a reaction happens, was born. The Nobel Foundation’s announcement says it helps in understanding the chemistry of burning and of the atmosphere.",
    },
  ],
  stories: [
    {
      title: "A biography of Marie Curie",
      body: "As a child he read a biography of Marie Curie and, admiring her dedication to science, decided to become a scientist.",
    },
    {
      title: "Table tennis and trombone",
      body: "In elementary school he played baseball and table tennis, and his table tennis team won a championship in Taiwan. In high school he played tennis and the trombone in the marching band.",
    },
    {
      title: "Choosing chemistry in his first year",
      body: "He entered National Taiwan University in 1955 and decided on chemistry by the end of his first year.",
    },
  ],
  impact: {
    lead: "Methods for studying the instant of reaction greatly advanced understanding of chemical reactions. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Extending the molecular beam method",
        value: "From the late 1960s",
        note: "He extended molecular beams to reactions of larger molecules and studied reactions in combustion and atmospheric chemistry.",
      },
      {
        label: "Academia Sinica, Taiwan",
        value: "1994–2006",
        note: "He served as president of Taiwan’s Academia Sinica.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
