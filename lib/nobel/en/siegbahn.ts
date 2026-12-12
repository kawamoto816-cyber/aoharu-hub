import type { NobelEn } from "./types";

// マンネ・シーグバーンの英語版。日本語のページ（laureates/siegbahn.ts）の訳。新しい事実は足していない。

export const SIEGBAHN_EN: NobelEn = {
  tagline:
    "He built instruments and methods that measured the “wavelengths” of the X-rays given off by elements with an accuracy never reached before. He made clear which energy levels the electrons in an atom occupy.",
  photoAlt: "Black-and-white portrait photograph of a man with a moustache",
  photoCaption: "Manne Siegbahn (1924)",
  data: [
    ["Born", "3 December 1886, Örebro, Sweden"],
    ["Died", "26 September 1978, Stockholm, Sweden"],
    [
      "Prize",
      "Nobel Prize in Physics 1924 (sole laureate; actually presented in 1925)",
    ],
    ["Affiliation at the time", "Uppsala University"],
    ["Education", "Lund University (doctorate 1911)"],
    [
      "Career",
      "1920: Professor, Lund University; 1923: Professor, Uppsala University; 1937: head of the physics department of the Nobel Institute",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Barkla had found that each element has its own X-rays (characteristic X-rays). Then exactly how long are the wavelengths of those X-rays? Knowing that should reveal what goes on inside the atom.",
    },
    {
      title: "How he thought about it",
      body: "Siegbahn improved the tubes that give off strong X-rays and the pumps that remove the air, and built many spectrographs (instruments for measuring spectra). He kept the spectrographs at a constant temperature and read the angles very finely, greatly raising the accuracy of measurement.",
    },
    {
      title: "How it was confirmed",
      body: "He found many new series in the characteristic X-rays of the elements. As a result, the energies of the electrons in the atom became almost completely known.",
    },
  ],
  stories: [
    {
      title: "A stationmaster’s son",
      body: "His father was a stationmaster on the state railways. He studied at Lund University and began research as assistant to the physicist Rydberg.",
    },
    {
      title: "In the same chair as his father",
      body: "His son Kai Siegbahn also became a physicist, held the same professor’s chair at Uppsala University as his father, and received the Nobel Prize in Physics in 1981.",
    },
    {
      title: "A cyclotron too",
      body: "From 1937, at the Nobel Institute in Stockholm, he built a cyclotron for research on the atomic nucleus, an electron microscope and other instruments.",
    },
  ],
  impact: {
    lead: "Accurate measurement in X-ray spectroscopy became a foundation for understanding the structure of the atom. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Research in X-ray spectroscopy",
        value: "1912–1937",
        note: "The period in which he mainly studied X-ray spectra.",
      },
      {
        label: "Father and son, both Nobel laureates",
        value: "1924 and 1981",
        note: "The father, Manne, and the son, Kai, each received the Nobel Prize in Physics.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of the research in X-ray spectroscopy. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
