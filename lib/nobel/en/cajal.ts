import type { NobelEn } from "./types";

// カハールの英語版。日本語のページ（laureates/cajal.ts）の訳。新しい事実は足していない。

export const CAJAL_EN: NobelEn = {
  tagline:
    "Using the silver stain discovered by Golgi, he studied the brain and nerves and showed that each nerve cell is an independent unit. He shared the Nobel Prize in the same year with Golgi, who held that the nerves form a continuous network.",
  photoAlt: "Black-and-white portrait of a man with a beard",
  photoCaption: "Cajal (a portrait published in 1899)",
  data: [
    ["Born", "1 May 1852, Petilla de Aragón, Spain"],
    ["Died", "17 October 1934, Madrid"],
    ["Prize", "Nobel Prize in Physiology or Medicine 1906 (shared with Golgi)"],
    ["Affiliation at the time", "Madrid University"],
    [
      "Education",
      "Medicine at the University of Zaragoza. 1877: doctorate in Madrid",
    ],
    [
      "Career",
      "1883: professor of anatomy at the University of Valencia. Later professor at the University of Barcelona and Madrid University",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "How are the brain and nerves built? The cells are so finely intertwined that with an ordinary microscope their individual shapes could not be made out.",
    },
    {
      title: "How he thought about it",
      body: "In the 1870s Golgi, in Italy, found that nerve cells are stained by silver nitrate (the black reaction). It was a method by which even the processes and fine branches coming from a cell could be traced. Cajal used this method from 1887 and examined a great many nerves.",
    },
    {
      title: "How it was confirmed",
      body: "Cajal showed that each nerve cell is an independent unit, and that nerve signals pass to the next cell at the junctions between cells (synapses). Golgi held that nerve cells form a seamlessly connected network, and the debate between the two went on for a long time. The Nobel Foundation’s page says that in the end Cajal’s view was accepted.",
    },
  ],
  stories: [
    {
      title: "Art and medicine",
      body: "According to the Nobel Foundation’s page, Cajal had artistic talent but chose medicine under the influence of his father, who was a doctor.",
    },
    {
      title: "A laboratory in a kitchen",
      body: "When Golgi became chief medical officer of a hospital in 1872, he turned a small kitchen into a laboratory and began his research on nerves. He later became a professor at the University of Pavia and also did research on malaria.",
    },
    {
      title: "The name of a village",
      body: "Corteno, the village in Italy where Golgi was born, changed its name to “Corteno Golgi” in 1956.",
    },
    {
      title: "The award ceremony speech",
      body: "The award ceremony speech praised Golgi’s silver stain as a discovery that is the basis of the anatomy of the nerves, and said of Cajal that he gave the study of the nervous system its present form.",
    },
  ],
  impact: {
    lead: "Understanding how nerve cells are built became the starting point for research on the brain and nerves. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Golgi’s stain",
        value: "1870s",
        note: "He found that nerve cells are stained by silver nitrate. It was useful for tracing their processes and fine branches.",
      },
      {
        label: "Cajal’s discovery",
        value: "Each nerve cell independent",
        note: "He showed that nerve cells are independent units and that signals pass from cell to cell at synapses.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of research on the structure of the nerves. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
