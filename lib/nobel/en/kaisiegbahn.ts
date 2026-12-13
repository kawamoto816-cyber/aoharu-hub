import type { NobelEn } from "./types";

// カイ・シーグバーンの英語版。日本語のページ（laureates/kaisiegbahn.ts）の訳。新しい事実は足していない。

export const KAISIEGBAHN_EN: NobelEn = {
  tagline:
    "He created a method (ESCA) of studying atoms precisely by shining light on a substance and measuring the energy of the electrons that fly out.",
  data: [
    ["Born", "20 April 1918, Lund, Sweden"],
    ["Died", "20 July 2007, Ängelholm, Sweden"],
    ["Prize", "Nobel Prize in Physics 1981 (one half of the prize)"],
    ["Affiliation at the time", "Uppsala University (Sweden)"],
    ["Education", "1936–42: Uppsala University (physics, mathematics and chemistry)"],
    [
      "Career",
      "1942–51: Nobel Institute for Physics; 1951–54: professor at the Royal Institute of Technology, Stockholm; from 1954: professor at Uppsala University",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Electrons in atoms sit on fixed energy steps. According to Einstein’s idea, when light with enough energy strikes an atom, an electron flies out of it (the photoelectric effect). Could these electrons be used to study atoms more precisely?",
    },
    {
      title: "How he thought about it",
      body: "In the 1950s Siegbahn and his colleagues built an instrument that could measure in very fine detail. By shining light (such as X-rays) and measuring the energy of the electrons that flew out, he determined the energy levels of atoms very precisely.",
    },
    {
      title: "How it was confirmed",
      body: "The energy of the electrons changes slightly depending on what molecule or crystal the atom is in. So one can learn not only which atoms are present but also their surroundings. The method is called ESCA (electron spectroscopy for chemical analysis) and is used in research on the surfaces of materials (such as rust).",
    },
  ],
  stories: [
    {
      title: "Studying at Uppsala",
      body: "From 1936 to 1942 he studied physics, mathematics and chemistry at Uppsala University.",
    },
    {
      title: "At the Nobel Institute for Physics",
      body: "From 1942 to 1951 he did research at the Nobel Institute for Physics in Stockholm.",
    },
    {
      title: "Back to Uppsala",
      body: "In 1954 he became professor of physics at Uppsala University, where he had studied, and led the Department of Physics.",
    },
  ],
  impact: {
    lead: "Electron spectroscopy came to be widely used as a tool for studying the atoms inside materials. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "High-resolution electron spectroscopy",
        value: "1950s",
        note: "He created a method of determining atomic energy levels precisely by measuring the energy of electrons that fly out.",
      },
      {
        label: "Uses of ESCA",
        value: "Surface chemistry",
        note: "The Nobel Foundation’s announcement says it is used in research on the chemistry of surfaces, such as catalysts and corrosion, and that many laboratories have the instruments.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
