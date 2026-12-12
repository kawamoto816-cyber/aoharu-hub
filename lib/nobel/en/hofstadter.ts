import type { NobelEn } from "./types";

// ロバート・ホフスタッターの英語版。日本語のページ（laureates/hofstadter.ts）の訳。新しい事実は足していない。

export const HOFSTADTER_EN: NobelEn = {
  tagline:
    "He fired electrons speeded up in an accelerator at atomic nuclei and, from the way they bounced off, showed that nuclei, and protons and neutrons too, have an internal structure.",
  photoAlt: "Black-and-white portrait photograph of a smiling man",
  photoCaption: "Robert Hofstadter (1961)",
  data: [
    ["Born", "5 February 1915, New York, United States"],
    ["Died", "17 November 1990"],
    ["Prize", "Nobel Prize in Physics 1961 (with Mössbauer; one half)"],
    ["Affiliation at the time", "Stanford University (United States)"],
    [
      "Education",
      "1935: City College of New York; 1938: doctorate, Princeton University",
    ],
    [
      "Career",
      "1939: University of Pennsylvania; later Assistant Professor, Princeton University; 1950: Stanford University",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Matter is made of atoms; at the centre of an atom is a small nucleus, surrounded by electrons. Hofstadter devised a tool for studying the structure inside the nucleus.",
    },
    {
      title: "How he thought about it",
      body: "With the linear accelerator at Stanford University he produced a beam of high-energy electrons and directed it at atomic nuclei. By examining how the electrons bounce off (scattering), one can find out how electric charge is distributed inside the nucleus.",
    },
    {
      title: "How it was confirmed",
      body: "By this method he determined the size of nuclei and the thickness of their surface. He also studied how electric charge and magnetism are distributed inside the proton and the neutron, and showed that the nucleus is not the same throughout but has an internal structure.",
    },
  ],
  stories: [
    {
      title: "Prizes in mathematics and physics",
      body: "He graduated from the City College of New York with very high honours and received prizes in mathematics and physics.",
    },
    {
      title: "A detector made of a light-emitting crystal",
      body: "In 1948 he found that a crystal of sodium iodide with thallium added gives off light when struck by radiation and can serve as a tool for counting radiation.",
    },
    {
      title: "A friend of many years",
      body: "At the University of Pennsylvania he met the physicist Schiff, who was his friend and colleague for many years.",
    },
  ],
  impact: {
    lead: "He opened the way to studying the structure inside nuclei, protons and neutrons by firing electrons at them. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Research on the proton and neutron",
        value: "1954–1957",
        note: "Many of the major results on the proton and neutron were obtained in this period.",
      },
      {
        label: "What was found",
        value: "There is an internal structure",
        note: "The nucleus was shown not to be the same throughout but to have an internal structure.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
