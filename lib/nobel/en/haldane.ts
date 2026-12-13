import type { NobelEn } from "./types";

// ダンカン・ホールデンの英語版。日本語のページ（laureates/haldane.ts）の訳。新しい事実は足していない。

export const HALDANE_EN: NobelEn = {
  tagline:
    "A British-born physicist who explained chains of tiny magnets using the mathematics of topology.",
  data: [
    ["Born", "14 September 1951, London, United Kingdom"],
    ["Prize", "Nobel Prize in Physics 2016 (one quarter each with Kosterlitz)"],
    ["Affiliation at the time", "Princeton University (United States)"],
    ["Education", "St Paul’s School, London; from 1970 University of Cambridge; 1978 doctorate, Cambridge"],
    ["Career", "Institut Laue-Langevin, France; University of Southern California; Bell Laboratories; UC San Diego; from 1990 Princeton University"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Superconductivity and superfluidity were thought impossible in very thin layers. Also, some strange behaviors of matter changed not gradually but in “steps.”",
    },
    {
      title: "How he thought about it",
      body: "In the early 1970s Kosterlitz and Thouless showed that superconductivity can occur in thin layers at low temperature, and how it disappears as temperature rises. In the 1980s Thouless explained why conductance changes in whole-number steps, and Haldane explained chains of tiny magnets, using the mathematics of “topology.”",
    },
    {
      title: "How it was confirmed",
      body: "Topology is mathematics for properties that change only in steps, not gradually. The Nobel Foundation’s announcement says the work raises hopes for new electronics, superconductors and future quantum computers.",
    },
  ],
  stories: [
    {
      title: "A backpacking journey",
      body: "After school, with his savings and a backpack, he spent months traveling overland to India and Nepal.",
    },
  ],
  impact: {
    lead: "Thinking about matter with topology greatly expanded research on new materials. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Chains of magnets",
        value: "1980s",
        note: "He explained chains of tiny magnets with topology.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
