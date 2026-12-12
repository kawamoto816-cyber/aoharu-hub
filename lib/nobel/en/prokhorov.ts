import type { NobelEn } from "./types";

// アレクサンドル・プロホロフの英語版。日本語のページ（laureates/prokhorov.ts）の訳。新しい事実は足していない。

export const PROKHOROV_EN: NobelEn = {
  tagline:
    "An Australian-born physicist of the Soviet Union (now Russia) who proposed ruby as a laser material and devised the “open resonator” for lasers.",
  data: [
    ["Born", "11 July 1916, Atherton, Australia"],
    ["Died", "8 January 2002"],
    ["Prize", "Nobel Prize in Physics 1964 (one quarter)"],
    ["Affiliation at the time", "Lebedev Physical Institute (Moscow)"],
    [
      "Education",
      "1934: entered the Physics Department of Leningrad University; graduated 1939; doctorate 1951",
    ],
    [
      "Career",
      "From 1954: head of the Oscillation Laboratory of the Lebedev Physical Institute; Professor, Moscow University",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "When a particle of light (a photon) strikes an atom, an electron may drop to a lower energy level and another photon of the same energy be emitted (stimulated emission). Could this be put to practical use?",
    },
    {
      title: "How he thought about it",
      body: "Together with Basov he built a molecular oscillator working on ammonia. In 1955 he studied the properties of ruby, and in 1957 he proposed using ruby as a laser material.",
    },
    {
      title: "How it was confirmed",
      body: "In 1958 he devised a new type of cavity for lasers in the far infrared. It was later called the “open resonator.” Its construction was the same as that of an optical measuring instrument called the Fabry–Pérot interferometer.",
    },
  ],
  stories: [
    {
      title: "Born in Australia",
      body: "He was born in Australia and moved to the Soviet Union with his parents in 1923.",
    },
    {
      title: "A geographer wife",
      body: "He married in 1941. His wife was a geographer.",
    },
    {
      title: "Laboratories born from a laboratory",
      body: "From Prokhorov’s Oscillation Laboratory, a laboratory of radio astronomy split off in 1959 and a laboratory of quantum radiophysics, headed by Basov, in 1962.",
    },
  ],
  impact: {
    lead: "His work helped turn the principles of the maser and laser into actual oscillators and amplifiers. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Ruby as a laser material",
        value: "1957",
        note: "He studied the properties of ruby and proposed using it as a laser material.",
      },
      {
        label: "The open resonator",
        value: "1958",
        note: "He devised a new type of cavity for lasers in the far infrared.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
