import type { NobelEn } from "./types";

// ゲオルク・ベドノルツの英語版。日本語のページ（laureates/bednorz.ts）の訳。新しい事実は足していない。

export const BEDNORZ_EN: NobelEn = {
  tagline:
    "Together with Müller, he found that a ceramic becomes superconducting at a higher temperature than anything before.",
  data: [
    ["Born", "16 May 1950, Neuenkirchen, West Germany (now Germany)"],
    ["Prize", "Nobel Prize in Physics 1987 (one half each with Müller)"],
    ["Affiliation at the time", "IBM Zurich Research Laboratory (Rüschlikon, Switzerland)"],
    ["Education", "From 1968 chemistry, later crystallography, at the University of Münster; from 1977 doctoral research at ETH Zurich"],
    ["Career", "1972: summer student at IBM Zurich Research Laboratory; from 1982: IBM; from 1983: research with Müller"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "“Superconductivity,” in which electrical resistance drops to zero when something is cooled a great deal, had been known since 1911. But it needed cooling with liquid helium (minus 269 °C), and from 1973 the record temperature for superconductivity had not risen.",
    },
    {
      title: "How they thought about it",
      body: "In 1986 Bednorz and Müller found that a ceramic made of copper oxide mixed with lanthanum and barium became superconducting at a temperature 12 degrees higher than the previous record.",
    },
    {
      title: "How it was confirmed",
      body: "This discovery set hundreds of laboratories around the world studying similar materials. By early 1987, materials that become superconducting more than 90 degrees above absolute zero had been found, so they could be cooled with cheap liquid nitrogen. The Nobel Foundation’s announcement lists uses such as powerful magnets and electronic parts.",
    },
  ],
  stories: [
    {
      title: "Violin and trumpet",
      body: "At about 13 he took up the violin, and later played trumpet in the school orchestra.",
    },
    {
      title: "Chemistry, where you do experiments",
      body: "He became interested in science through chemistry rather than physics, because in chemistry he could do experiments himself.",
    },
    {
      title: "A summer placement set his path",
      body: "In summer 1972 he spent three months as a summer student at IBM Zurich Research Laboratory. He said this set the course of his future.",
    },
  ],
  impact: {
    lead: "The discovery of superconductivity in ceramics set off a great wave of research around the world. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Superconductivity in a ceramic",
        value: "1986",
        note: "He found that a copper-oxide ceramic becomes superconducting at a higher temperature than before.",
      },
      {
        label: "Cooled by liquid nitrogen",
        value: "Early 1987",
        note: "The Nobel Foundation’s announcement says superconductivity more than 90 degrees above absolute zero was found in similar materials.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
