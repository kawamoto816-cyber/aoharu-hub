import type { NobelEn } from "./types";

// ネヴィル・モットの英語版。日本語のページ（laureates/mott.ts）の訳。新しい事実は足していない。

export const MOTT_EN: NobelEn = {
  tagline:
    "He explained how, through interactions between electrons, certain crystals switch between conducting and not conducting electricity.",
  data: [
    ["Born", "30 September 1905, Leeds, United Kingdom"],
    ["Died", "8 August 1996, Milton Keynes, United Kingdom"],
    [
      "Prize",
      "Nobel Prize in Physics 1977 (one third each with Anderson and Van Vleck)",
    ],
    ["Affiliation at the time", "University of Cambridge (United Kingdom)"],
    [
      "Education",
      "Clifton College; University of Cambridge (mathematics and theoretical physics)",
    ],
    [
      "Career",
      "1933: Professor of Theoretical Physics, University of Bristol; 1954–71: Cavendish Professor, University of Cambridge",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "How a material gets its electrical and magnetic properties depends on how electrons move in relation to atomic nuclei and to other electrons. How, then, is it decided whether a material conducts electricity or not?",
    },
    {
      title: "How he thought about it",
      body: "In 1949 Mott explained how, through interactions between electrons, certain crystals switch between conducting electricity (conductors) and not conducting it (insulators).",
    },
    {
      title: "How it was confirmed",
      body: "Mott also put forward ways of understanding disordered solids, in which the atoms are not neatly arranged.",
    },
  ],
  stories: [
    {
      title: "Under researchers around the world",
      body: "He did research under Fowler in Cambridge, Niels Bohr in Copenhagen and Max Born in Göttingen.",
    },
    {
      title: "With Bragg and Rutherford",
      body: "At the University of Manchester he was a lecturer under Bragg, and in Cambridge he did research at Rutherford’s laboratory.",
    },
    {
      title: "President of an international physics body",
      body: "From 1951 to 1957 he served as President of the International Union of Pure and Applied Physics (IUPAP).",
    },
  ],
  impact: {
    lead: "His research on interactions between electrons deepened understanding of whether materials conduct electricity. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Switching between conductor and insulator",
        value: "1949",
        note: "He explained how interactions between electrons switch a crystal between conducting and not conducting.",
      },
      {
        label: "Cavendish Professor",
        value: "1954–1971",
        note: "He served as Cavendish Professor at the University of Cambridge.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
