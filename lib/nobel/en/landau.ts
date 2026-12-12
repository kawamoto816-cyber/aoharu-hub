import type { NobelEn } from "./types";

// レフ・ランダウの英語版。日本語のページ（laureates/landau.ts）の訳。新しい事実は足していない。

export const LANDAU_EN: NobelEn = {
  tagline:
    "A Soviet theoretical physicist who used quantum ideas to explain the puzzle of “superfluidity,” in which very cold helium flows without friction.",
  data: [
    ["Born", "22 January 1908, Baku (now Azerbaijan)"],
    ["Died", "1 April 1968"],
    ["Prize", "Nobel Prize in Physics 1962 (sole laureate)"],
    ["Affiliation at the time", "Academy of Sciences of the USSR (Moscow)"],
    [
      "Education",
      "Graduated from the Physics Department of Leningrad University at the age of 19",
    ],
    [
      "Career",
      "1929–1931: research in Europe (including under Bohr in Copenhagen); 1932–1937: Ukrainian Physico-Technical Institute, Kharkov; 1937: Institute for Physical Problems, Moscow",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "When certain substances are cooled to very low temperatures, their properties change greatly. At a temperature only a few degrees above absolute zero, helium becomes “superfluid” and flows without friction. Kapitsa discovered this in 1938, but why it happens was not understood.",
    },
    {
      title: "How he thought about it",
      body: "According to the “Facts” page, in 1941 Landau applied quantum theory to the motion of superfluid helium. He introduced a way of thinking of sound vibrations and vortices as particle-like “quasiparticles.”",
    },
    {
      title: "How it was confirmed",
      body: "With this idea he built a theory that explains superfluidity. According to the biographical page, in papers of 1941–1947 he developed the theory of the “Bose-type” quantum liquid of helium-4, and in 1956–1958 the theory of the “Fermi-type” quantum liquid of helium-3.",
    },
  ],
  stories: [
    {
      title: "A university graduate at 19",
      body: "He was born to a father who was an engineer and a mother who was a physician, and graduated from the Physics Department of Leningrad University at the age of 19.",
    },
    {
      title: "Under Bohr",
      body: "In 1929–1931 he did research in Germany, Switzerland and England, and especially under Bohr in Copenhagen.",
    },
    {
      title: "Textbooks of theoretical physics",
      body: "Together with Lifshitz he created the textbook series Course of Theoretical Physics.",
    },
  ],
  impact: {
    lead: "He opened the way to explaining the strange behaviour of very cold liquids with quantum ideas. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Theory of superfluidity",
        value: "1941",
        note: "He explained superfluidity by treating sound vibrations and vortices as “quasiparticles.”",
      },
      {
        label: "Two kinds of quantum liquid",
        value: "Bose-type and Fermi-type",
        note: "He developed theories of the quantum liquids of helium-4 and helium-3 respectively.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
