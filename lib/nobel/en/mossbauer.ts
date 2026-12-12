import type { NobelEn } from "./types";

// ルドルフ・メスバウアーの英語版。日本語のページ（laureates/mossbauer.ts）の訳。新しい事実は足していない。

export const MOSSBAUER_EN: NobelEn = {
  tagline:
    "A German physicist who found that when atoms are embedded in a crystal, the “recoil” that occurs when they emit gamma rays disappears. This is called the “Mössbauer effect.”",
  data: [
    ["Born", "31 January 1929, Munich, Germany"],
    ["Died", "14 September 2011"],
    ["Prize", "Nobel Prize in Physics 1961 (with Hofstadter; one half)"],
    [
      "Affiliation at the time",
      "Technical University of Munich (Germany); California Institute of Technology (United States)",
    ],
    [
      "Education",
      "1949: began studying physics at the Technical University of Munich; January 1958: doctorate",
    ],
    [
      "Career",
      "1955–1957: Max Planck Institute for Medical Research, Heidelberg; 1960: California Institute of Technology; 1965: Professor, Technical University of Munich",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "In quantum physics, the energy of an atomic nucleus can take only certain fixed levels. When a nucleus moves between energy levels, gamma rays, which are high-energy particles of light, are emitted or absorbed.",
    },
    {
      title: "How he thought about it",
      body: "An atom in a gas recoils when it emits a particle of light. Mössbauer studied how matter absorbs gamma rays, concentrating in particular on the phenomenon of resonance absorption by nuclei.",
    },
    {
      title: "How it was confirmed",
      body: "In 1958 he found that when atoms are embedded in a crystal, the recoil disappears (according to the biographical page, he first observed this in his research in Heidelberg in 1955–1957). This opened the way to studying the energy levels of nuclei and how they change with their surroundings.",
    },
  ],
  stories: [
    {
      title: "From school to a company laboratory",
      body: "After leaving school in Munich, he worked for a year in a company laboratory before beginning to study physics at university.",
    },
    {
      title: "News in the middle of the night",
      body: "He moved to the California Institute of Technology at the strong urging of Feynman. He received the news of the 1961 Nobel Prize in Pasadena in the middle of the night.",
    },
    {
      title: "Hiking, piano, photography",
      body: "His hobbies were hiking, classical piano and photography. He later also worked on neutrino research.",
    },
  ],
  impact: {
    lead: "He opened the way to studying the energy levels of nuclei in detail, together with their surroundings. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "The Mössbauer effect",
        value: "1958",
        note: "For atoms in a crystal, the recoil on emitting gamma rays disappears.",
      },
      {
        label: "Later research",
        value: "Neutrinos",
        note: "After returning to Munich in 1965 he moved to neutrino research.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
