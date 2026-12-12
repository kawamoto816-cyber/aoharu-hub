import type { NobelEn } from "./types";

// ニコライ・バソフの英語版。日本語のページ（laureates/basov.ts）の訳。新しい事実は足していない。

export const BASOV_EN: NobelEn = {
  tagline:
    "A physicist of the Soviet Union (now Russia) who built a “molecular oscillator” using ammonia molecules, and a semiconductor laser.",
  data: [
    ["Born", "14 December 1922, Usman (near Voronezh, now Russia)"],
    ["Died", "1 July 2001"],
    ["Prize", "Nobel Prize in Physics 1964 (one quarter)"],
    ["Affiliation at the time", "Lebedev Physical Institute (Moscow)"],
    [
      "Education",
      "Studied physics at the Moscow Engineering Physics Institute; 1956: doctoral thesis on the molecular oscillator",
    ],
    [
      "Career",
      "From 1950: Lebedev Physical Institute; later Deputy Director and head of the Laboratory of Quantum Radiophysics",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "When a particle of light (a photon) strikes an atom, an electron may drop to a lower energy level and another photon of the same energy be emitted. This is called “stimulated emission.” Could it be put to practical use?",
    },
    {
      title: "How he thought about it",
      body: "From 1952 Basov, together with Prokhorov, set out to build an oscillator, first in theory and then by experiment. His doctoral thesis of 1956 dealt with a “molecular oscillator” using a beam of ammonia molecules.",
    },
    {
      title: "How it was confirmed",
      body: "At the beginning of 1963 he built a semiconductor laser using a crystal of gallium arsenide. A maser gives out coherent microwaves, and a laser coherent light.",
    },
  ],
  stories: [
    {
      title: "A father who studied forests",
      body: "His father was a professor at the Voronezh Forest Institute who devoted his life to studying the effect of forest belts on underground water and surface drainage.",
    },
    {
      title: "A couple of physicists",
      body: "He married in 1950. His wife, Ksenia, was also a physicist.",
    },
    {
      title: "Editor-in-chief of journals",
      body: "He served as editor-in-chief of the science journals Priroda (Nature) and Quantum Electronics.",
    },
  ],
  impact: {
    lead: "His work helped turn the principles of the maser and laser into actual oscillators and amplifiers. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "The molecular oscillator",
        value: "1956",
        note: "His doctoral thesis dealt with a molecular oscillator using a beam of ammonia molecules.",
      },
      {
        label: "The semiconductor laser",
        value: "Beginning of 1963",
        note: "He built a semiconductor laser using a crystal of gallium arsenide.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
