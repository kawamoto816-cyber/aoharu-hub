import type { NobelEn } from "./types";

// エルヴィン・ネーアーの英語版。日本語のページ（laureates/neher.ts）の訳。新しい事実は足していない。

export const NEHER_EN: NobelEn = {
  tagline:
    "Together with Sakmann, he developed a way to measure the extremely weak current flowing through the ion pathways on the surface of cells.",
  data: [
    ["Born", "20 March 1944, Landsberg, Germany"],
    ["Prize", "Nobel Prize in Physiology or Medicine 1991 (one half each with Sakmann)"],
    ["Affiliation at the time", "Max Planck Institute for Biophysical Chemistry (Göttingen, Germany)"],
    ["Education", "1963: graduated from the gymnasium in Mindelheim; physics at the Technical University of Munich; 1966–67 master’s at the University of Wisconsin, United States; doctoral research in biophysics in Munich"],
    ["Career", "From 1973 research with Sakmann in Göttingen; 1976: Yale University, United States; 1986: honorary professor at the University of Göttingen"],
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
      title: "Watching the garden",
      body: "As a child he spent hours watching plants and animals in his family’s large garden, and knew almost every pebble in it.",
    },
    {
      title: "Becoming a biophysicist",
      body: "At the gymnasium he liked physics and mathematics best, read about the theory of nerve signals, and decided to become a “biophysicist.”",
    },
    {
      title: "A master’s in America",
      body: "In 1966 he went to the University of Wisconsin on a scholarship and earned a master’s degree in about a year.",
    },
  ],
  impact: {
    lead: "Understanding ion channels advanced knowledge of how nerves and muscles work. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Recording a single ion channel",
        value: "1976",
        note: "With Sakmann he published the first recordings of a single ion pathway.",
      },
      {
        label: "Measuring weak currents",
        value: "Around 1980",
        note: "He developed a way to measure the extremely weak currents produced by moving ions.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
