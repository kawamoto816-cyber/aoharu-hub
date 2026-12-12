import type { NobelEn } from "./types";

// ジョン・エクルズの英語版。日本語のページ（laureates/eccles.ts）の訳。新しい事実は足していない。

export const ECCLES_EN: NobelEn = {
  tagline:
    "An Australian physiologist who showed how signals pass from nerve cell to nerve cell, by measuring the tiny electrical changes at the junctions (synapses).",
  data: [
    ["Born", "27 January 1903, Melbourne, Australia"],
    ["Died", "2 May 1997"],
    ["Prize", "Nobel Prize in Physiology or Medicine 1963 (one third)"],
    ["Affiliation at the time", "Australian National University (Canberra)"],
    [
      "Education",
      "1925: graduated in medicine, University of Melbourne; studied under Sherrington at the University of Oxford; doctorate 1929",
    ],
    [
      "Career",
      "1944–1951: University of Otago (New Zealand); 1952–1966: Professor of Physiology, Australian National University",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Nerves are made up of many nerve cells. Within a cell, signals are carried by small electric currents and chemical substances. How, then, do they pass from cell to cell?",
    },
    {
      title: "How he thought about it",
      body: "In 1951 Eccles and his colleagues for the first time inserted a very fine electrode into nerve cells of the brain and spinal cord and succeeded in recording the electrical responses that occur at the junctions (synapses).",
    },
    {
      title: "How it was confirmed",
      body: "There are synapses that “excite” the receiving cell and synapses that “inhibit” it. He showed that a single nerve cell receives signals from many synapses and that how it acts is decided by which kind predominates.",
    },
  ],
  stories: [
    {
      title: "The child of teachers",
      body: "Both his father and his mother were teachers. He said he owed much to the early teaching he received, especially from his father.",
    },
    {
      title: "The title of his doctoral thesis",
      body: "The title of the doctoral thesis he wrote at the University of Oxford in 1929 was Excitation and Inhibition, the same words as in the research for which he later won the prize.",
    },
    {
      title: "Even a mistake is a success",
      body: "In New Zealand he met the philosopher Popper and learned from him about the relation between a scientist and hypotheses. He became able to rejoice even when a cherished theory turned out to be wrong, seeing that too as a success of science.",
    },
  ],
  impact: {
    lead: "He clarified how signals pass at the junctions between nerve cells. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Recording with a fine electrode",
        value: "1951",
        note: "For the first time, a fine electrode was inserted into nerve cells of the brain and spinal cord to make recordings.",
      },
      {
        label: "The prize-winning research",
        value: "1953–1955",
        note: "He studied the physical properties of signal transmission at the synapse.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
