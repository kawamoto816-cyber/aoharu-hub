import type { NobelEn } from "./types";

// 福井謙一の英語版。日本語のページ（laureates/fukui.ts）の訳。新しい事実は足していない。

export const FUKUI_EN: NobelEn = {
  tagline:
    "He saw that the course of a chemical reaction is decided by the outermost electrons in a molecule. He was the first Japanese Nobel laureate in Chemistry.",
  photoAlt: "Black-and-white portrait of Kenichi Fukui wearing glasses",
  photoCaption: "Kenichi Fukui (1981, Nobel Foundation photo)",
  data: [
    ["Born", "4 October 1918, Nara"],
    ["Died", "9 January 1998, Kyoto"],
    [
      "Prize",
      "Nobel Prize in Chemistry 1981 (shared with Roald Hoffmann of the United States)",
    ],
    ["Affiliation at the time", "Kyoto University"],
    [
      "University",
      "Graduated from Kyoto Imperial University in 1941 (Department of Industrial Chemistry)",
    ],
    [
      "Where he worked",
      "Department of Fuel Chemistry, Kyoto Imperial University: lecturer (1943), assistant professor (1945), professor (1951)",
    ],
    ["Frontier orbital theory", "First paper in 1952"],
    [
      "Other",
      "Japan Academy prize (1962); Order of Culture (1981). President of Kyoto Institute of Technology, 1982–1988",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "When molecules react, why does the reaction happen at certain sites and not at others? There was no simple yardstick for predicting in advance how a reaction would proceed.",
    },
    {
      title: "How he thought about it",
      body: "Fukui reasoned that, among a molecule’s electrons, two orbitals decide the reaction: the one holding the most loosely bound electrons, and the empty one that electrons can most easily enter. He named these “frontier orbitals.” In 1952 he showed, for molecules made of carbon and hydrogen, that the density of electrons in this orbital corresponds to how readily each site reacts.",
    },
    {
      title: "How it was confirmed",
      body: "At first the idea drew little attention. In the mid-1960s Fukui and Hoffmann, working independently, showed that the symmetry of frontier orbitals explains the course of reactions that had been hard to account for. The Nobel Foundation stated that the two theories are also used by chemists who make new medicines, among others.",
    },
  ],
  stories: [
    {
      title: "Chemistry was not his favourite subject",
      body: "According to his own biography, chemistry was not his favourite subject in high school. His father consulted Professor Gen-itsu Kita of Kyoto Imperial University, and on Kita’s advice Fukui entered the Department of Industrial Chemistry. That is how he came to chemistry.",
    },
    {
      title: "Notes marked “HO” and “LV”",
      body: "In research materials kept at Kyoto University, his laboratory notebooks from the 1960s and early 1970s refer to the frontier orbitals as “HO” and “LV.” These later became “HOMO” and “LUMO,” the names used in textbooks today.",
    },
    {
      title: "His graduation thesis was not theoretical",
      body: "According to Kyoto University’s materials, his graduation thesis was a study of reactions between antimony pentachloride and hydrocarbons, and his doctoral thesis was on the temperature distribution inside equipment in chemical plants. Neither was quantum-chemical theory. He started from practical problems in industrial chemistry and arrived at theory.",
    },
    {
      title: "Asia’s first Chemistry laureate",
      body: "The chemistry departments of Kyoto University introduce Fukui as the first Nobel laureate in Chemistry from Asia. His research materials include a notebook in which he worked through the problems in Hideki Yukawa’s “Introduction to Quantum Mechanics.”",
    },
  ],
  impact: {
    lead: "The frontier-orbital way of thinking is a basis for designing molecules, reactions and materials. The Nobel Foundation stated that it is also used by chemists who make new medicines.",
    imageAlt:
      "A stone monument under a tree, engraved in Japanese to commemorate Professor Kenichi Fukui’s Nobel Prize in Chemistry",
    imageCaption:
      "The monument to Kenichi Fukui’s Nobel Prize in Chemistry at Kyoto University",
    items: [
      {
        label: "A research centre that bears his name",
        value: "Fukui Institute for Fundamental Chemistry, Kyoto University",
        note: "The Institute for Fundamental Chemistry, founded to commemorate the 1981 prize, became a Kyoto University facility in 2002. It also runs training in which company researchers learn the basic theory needed to design molecules, reactions and materials.",
      },
      {
        label: "Research materials made public",
        value: "927 folders and 16 manuscripts",
        note: "In 2023 Kyoto University released Fukui’s letters and research notes (1936–1988), including notes outlining frontier orbital theory.",
      },
    ],
    moneyNote:
      "We did not find any official source that puts a monetary figure on the economic effect of frontier orbital theory. Aoharu Learn does not invent figures; it lists only published numbers.",
  },
};
