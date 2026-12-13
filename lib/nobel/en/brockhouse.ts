import type { NobelEn } from "./types";

// バートラム・ブロックハウスの英語版。日本語のページ（laureates/brockhouse.ts）の訳。新しい事実は足していない。

export const BROCKHOUSE_EN: NobelEn = {
  tagline:
    "A physicist who developed a way to study how atoms inside materials vibrate, using neutrons. When young, he repaired radios for a living.",
  data: [
    ["Born", "15 July 1918, Lethbridge, Alberta, Canada"],
    ["Died", "13 October 2003, Hamilton, Ontario, Canada"],
    ["Prize", "Nobel Prize in Physics 1994 (one half each with Shull)"],
    ["Affiliation at the time", "McMaster University (Hamilton, Canada)"],
    ["Education", "Schools in Vancouver; from 1945 the University of British Columbia (physics and mathematics); doctorate from the University of Toronto (1950)"],
    ["Career", "1950–62: Chalk River Laboratories, Canada; from 1962: professor at McMaster University"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "We want to know how atoms are arranged inside materials and how they move. Neutrons (particles with no electric charge) from a research reactor bounce off the atoms when aimed at a material. By examining how the neutrons’ direction and speed change, the state of the atoms should be revealed.",
    },
    {
      title: "How he thought about it",
      body: "In the 1950s Brockhouse built equipment to measure in detail how the speed (energy) of neutrons changes when they hit a material. With it he studied how atoms vibrate together (phonons) and more. He first presented results in 1955.",
    },
    {
      title: "How it was confirmed",
      body: "The Nobel Foundation’s announcement sums up that Shull developed a way to study “where atoms are” and Brockhouse “what atoms do,” and says the methods are used in research on new superconducting materials, catalysts that clean exhaust, the structure of viruses, materials for computer memory and more.",
    },
  ],
  stories: [
    {
      title: "Reading without lessons",
      body: "He could read and do simple sums so early that he did not remember being taught.",
    },
    {
      title: "Repairing radios",
      body: "In the 1930s he learned to repair and build radios at night school and ran a small radio-repair business. This, and his skill at mathematics, led him toward physics.",
    },
    {
      title: "An insight in 1951",
      body: "In early 1951 he realized that atomic vibrations could be studied from the way neutrons bounce off.",
    },
  ],
  impact: {
    lead: "Methods using neutrons became important tools for studying atoms inside materials. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Neutron spectroscopy",
        value: "1950s",
        note: "He developed a way to study atomic vibrations from changes in neutron speed.",
      },
      {
        label: "First presentation",
        value: "1955",
        note: "He presented results measuring how atoms vibrate together.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
