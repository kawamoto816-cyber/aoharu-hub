import type { NobelEn } from "./types";

// クリフォード・シャルの英語版。日本語のページ（laureates/shull.ts）の訳。新しい事実は足していない。

export const SHULL_EN: NobelEn = {
  tagline:
    "A physicist who developed a way to find where atoms are inside materials using neutrons. It can even find hydrogen atoms, which are hard to see with X-rays.",
  data: [
    ["Born", "23 September 1915, Pittsburgh, Pennsylvania, United States"],
    ["Died", "31 March 2001, Medford, Massachusetts, United States"],
    ["Prize", "Nobel Prize in Physics 1994 (one half each with Brockhouse)"],
    ["Affiliation at the time", "Massachusetts Institute of Technology (United States)"],
    ["Education", "Schenley High School, Pittsburgh; 1933–37 Carnegie Institute of Technology; 1941: doctorate in physics, New York University"],
    ["Career", "From 1941: an oil company’s research laboratory; 1946–55: the laboratory at Oak Ridge; 1955–86: Massachusetts Institute of Technology"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "We want to know how atoms are arranged inside materials and how they move. Neutrons (particles with no electric charge) from a research reactor bounce off the atoms when aimed at a material. By examining how the neutrons’ direction and speed change, the state of the atoms should be revealed.",
    },
    {
      title: "How he thought about it",
      body: "From 1946 Shull used the fact that neutrons behave like waves and form patterns (diffraction) when they hit regularly arranged atoms to develop a way of finding where atoms are. He could locate hydrogen atoms, which are hard to see with X-rays, and the directions of atomic magnets.",
    },
    {
      title: "How it was confirmed",
      body: "The Nobel Foundation’s announcement sums up that Shull developed a way to study “where atoms are” and Brockhouse “what atoms do,” and says the methods are used in research on new superconducting materials, catalysts that clean exhaust, the structure of viruses, materials for computer memory and more.",
    },
  ],
  stories: [
    {
      title: "Ball games and roller skates",
      body: "As a child he had ordinary, happy days playing with friends on the ball field and on roller skates.",
    },
    {
      title: "A physics teacher",
      body: "In his last year of high school he met a physics teacher who loved showing experiments and explaining why they worked, and he decided to become a physicist.",
    },
    {
      title: "An electron experiment",
      body: "In graduate school at New York University he helped run accelerators and earned his doctorate with an experiment on the properties of electrons.",
    },
  ],
  impact: {
    lead: "Methods using neutrons became important tools for studying atoms inside materials. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Neutron diffraction",
        value: "From 1946",
        note: "He developed a way to find where atoms are from the patterns neutrons make.",
      },
      {
        label: "Seeing hydrogen atoms",
        value: "Hard to see with X-rays",
        note: "The Nobel Foundation’s announcement says it located hydrogen atoms in ice and in metals.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
