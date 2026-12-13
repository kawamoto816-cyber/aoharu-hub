import type { NobelEn } from "./types";

// ベルト・ザクマンの英語版。日本語のページ（laureates/sakmann.ts）の訳。新しい事実は足していない。

export const SAKMANN_EN: NobelEn = {
  tagline:
    "Together with Neher, he developed the patch clamp method for studying the ion pathways of cells. As a child he loved building model ships and planes.",
  data: [
    ["Born", "12 June 1942, Stuttgart, Germany"],
    ["Prize", "Nobel Prize in Physiology or Medicine 1991 (one half each with Neher)"],
    ["Affiliation at the time", "Max Planck Institute for Medical Research (Heidelberg, Germany)"],
    ["Education", "Gymnasium in Stuttgart; medicine at the University of Tübingen and elsewhere; doctoral research in Munich"],
    ["Career", "From 1966: Max Planck Society; 1970–73: University College London (Katz’s department); 16 years of research with Neher in Göttingen; later Heidelberg"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Charged atoms (ions) are always moving in and out across the surface of cells. This is very important for nerves and muscles to pass signals. But where the ions pass through could not be measured, because the currents are so weak.",
    },
    {
      title: "How they thought about it",
      body: "From the late 1970s to around 1980, Neher and Sakmann developed a method (patch clamp) of pressing a fine glass tube tightly against the cell surface and measuring the extremely weak current flowing through that tiny patch. In 1976 they published the first recordings of a single ion pathway.",
    },
    {
      title: "How it was confirmed",
      body: "The measurements showed that ions pass through molecular pathways on the cell surface called “ion channels,” which open and close. With this method, the channels of almost any kind of cell could be studied.",
    },
  ],
  stories: [
    {
      title: "Absorbed in models",
      body: "As a child he spent his time at home building model motorboats and sailing ships and radio-controlled planes. At school, physics was the only lesson he truly liked.",
    },
    {
      title: "Thinking of life like a machine",
      body: "In his last school year he learned about cybernetics, which tries to understand living things in engineering terms, and was fascinated.",
    },
    {
      title: "In Katz’s laboratory",
      body: "In 1970–73 he did research in Katz’s laboratory in London.",
    },
  ],
  impact: {
    lead: "Understanding ion channels advanced knowledge of how nerves and muscles work. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Recording a single ion channel",
        value: "1976",
        note: "With Neher he published the first recordings of a single ion pathway.",
      },
      {
        label: "Studying any cell",
        value: "Developing the patch clamp",
        note: "With colleagues he extended the method so the channels of almost any cell could be studied.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
