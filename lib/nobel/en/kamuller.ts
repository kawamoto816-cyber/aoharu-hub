import type { NobelEn } from "./types";

// アレックス・ミュラーの英語版。日本語のページ（laureates/kamuller.ts）の訳。新しい事実は足していない。

export const KAMULLER_EN: NobelEn = {
  tagline:
    "A Swiss physicist who, together with Bednorz, found superconductivity in a ceramic. As a boy he loved building radios and skiing.",
  data: [
    ["Born", "20 April 1927, Basel, Switzerland"],
    ["Died", "9 January 2023, Zurich, Switzerland"],
    ["Prize", "Nobel Prize in Physics 1987 (one half each with Bednorz)"],
    ["Affiliation at the time", "IBM Zurich Research Laboratory (Rüschlikon, Switzerland)"],
    ["Education", "School in Schiers, Switzerland; physics and mathematics at ETH Zurich (doctorate 1958)"],
    ["Career", "From 1958: Battelle Memorial Institute, Geneva; from 1963: IBM Zurich Research Laboratory (IBM Fellow 1982); professor at the University of Zurich from 1970"],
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
      title: "Radios and skiing",
      body: "At school he loved skiing and other sports, built radios in his free time and wanted to be an electrical engineer. His chemistry teacher persuaded him to study physics.",
    },
    {
      title: "Amazing lectures",
      body: "At ETH Zurich he was captivated by the demonstrations in Professor Scherrer’s physics course. He also attended Pauli’s lectures.",
    },
    {
      title: "Meeting a material",
      body: "Around 1956 he was advised to study a newly made oxide (strontium titanate), which became a major theme of his research.",
    },
  ],
  impact: {
    lead: "The discovery of superconductivity in ceramics set off a great wave of research around the world. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Superconductivity in a ceramic",
        value: "1986",
        note: "With Bednorz he found superconductivity in a copper-oxide ceramic.",
      },
      {
        label: "IBM Fellow",
        value: "1982",
        note: "He led physics groups at IBM Zurich Research Laboratory and became an IBM Fellow.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
