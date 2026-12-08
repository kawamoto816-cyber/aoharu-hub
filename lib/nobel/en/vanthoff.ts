import type { NobelEn } from "./types";

// ファント・ホッフの英語版。日本語のページ（laureates/vanthoff.ts）の訳。新しい事実は足していない。

export const VANTHOFF_EN: NobelEn = {
  tagline:
    "He opened the way to thinking of molecules not as flat diagrams but in three dimensions, and showed that the osmotic pressure of dilute solutions can be expressed by an equation of the same form as the pressure of gases. He received the first Nobel Prize in Chemistry.",
  photoAlt: "Sepia photograph of a seated man resting his chin on his hand",
  photoCaption: "Van ’t Hoff (1904)",
  data: [
    ["Born", "30 August 1852, Rotterdam, the Netherlands"],
    ["Died", "1 March 1911, Steglitz, near Berlin"],
    ["Prize", "The first Nobel Prize in Chemistry, 1901 (sole laureate)"],
    ["Affiliation at the time", "Berlin University"],
    [
      "Education",
      "Delft Polytechnic; Bonn (Kekulé); Paris (Wurtz). 1874: doctorate at Utrecht",
    ],
    [
      "Career",
      "1878: professor at the University of Amsterdam (for 18 years); 1896: to Berlin (Prussian Academy of Sciences)",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Chemical structural formulas were drawn flat on paper. But there were substances made of the same atoms with different properties, and flat diagrams could not fully explain the difference.",
    },
    {
      title: "How he thought about it",
      body: "In 1874, a few months before his doctoral thesis, Van ’t Hoff published in a small book the idea of extending structural formulas into space (three dimensions). He supposed that the directions in which a carbon atom reaches out its bonds are fixed in space, and set out the idea of the “asymmetric carbon atom.” This was the beginning of stereochemistry.",
    },
    {
      title: "How it was confirmed",
      body: "In 1884 he published a book on how chemical reactions proceed (chemical dynamics). In 1885 he showed that the osmotic pressure of a sufficiently dilute solution is proportional to its concentration and temperature, and can be expressed by an equation of the same form as the pressure of a gas. The award ceremony speech praises him for showing that Avogadro’s law also applies to solutions.",
    },
  ],
  stories: [
    {
      title: "Not accepted at first",
      body: "The new idea of thinking in three dimensions was accepted at last only after the French book of 1875, and especially its German translation two years later, had appeared. Around the same time Le Bel, in France, had arrived independently at the same idea.",
    },
    {
      title: "In his own country",
      body: "According to the Nobel Foundation’s biography, in 1880 he was on the point of being elected a member of the Royal Netherlands Academy of Sciences, but fell short of votes and was passed over. He became a member in 1885.",
    },
    {
      title: "Wanting time for research",
      body: "In 1896 he moved to Berlin, largely because lecturing in Amsterdam kept him too busy to find time for research. In Berlin he also studied how the strata formed by deposits of sea salt came about.",
    },
  ],
  impact: {
    lead: "Stereochemistry and physical chemistry are important foundations of chemistry today. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Stereochemistry",
        value: "A small book of 1874",
        note: "He extended structural formulas into space and set out the idea of the asymmetric carbon atom. It set the development of stereochemistry in motion.",
      },
      {
        label: "Osmotic pressure",
        value: "An equation of the same form as for gases",
        note: "The osmotic pressure of a dilute solution is proportional to concentration and temperature, and can be expressed by an equation of the same form as the pressure of a gas (1885).",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of stereochemistry or physical chemistry. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
