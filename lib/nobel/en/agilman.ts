import type { NobelEn } from "./types";

// アルフレッド・ギルマンの英語版。日本語のページ（laureates/agilman.ts）の訳。新しい事実は足していない。

export const AGILMAN_EN: NobelEn = {
  tagline:
    "He isolated the “G protein,” a switch that passes messages arriving at the cell surface into the cell. As a child he planned to be an astronomer.",
  data: [
    ["Born", "1 July 1941, New Haven, Connecticut, United States"],
    ["Died", "23 December 2015, Dallas, Texas, United States"],
    ["Prize", "Nobel Prize in Physiology or Medicine 1994 (one half each with Rodbell)"],
    ["Affiliation at the time", "University of Texas Southwestern Medical Center (Dallas, United States)"],
    ["Education", "Taft School; Yale University (biochemistry); from 1962 Case Western Reserve University (combined medical and doctoral program)"],
    ["Career", "1969–71: US National Institutes of Health (Nirenberg’s laboratory); 1971: University of Virginia; from 1981 chair of pharmacology in Dallas"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "“Messages” such as hormones arrive at receptors on the cell surface. But how the news is passed into the cell was not known.",
    },
    {
      title: "How they thought about it",
      body: "Gilman studied special cells that did not respond even when they received messages. Those cells lacked the part that passes the message on. In 1980 he isolated that part, a protein. Because it binds a substance called GTP, it was named the “G protein.”",
    },
    {
      title: "How it was confirmed",
      body: "G proteins work like switches that turn messages on and off. The Nobel Foundation’s announcement says they are involved in seeing, smelling and tasting, and that in diseases such as cholera this switch gets stuck “on.”",
    },
  ],
  stories: [
    {
      title: "Wanting to be an astronomer",
      body: "In the early 1950s he planned to be an astronomer and often visited a planetarium. But when he learned astronomers do little stargazing, he turned to biology.",
    },
    {
      title: "A weekly essay",
      body: "In high school he wrote an essay every week. His English teacher said his writing still sounded like a lab report.",
    },
    {
      title: "Football",
      body: "He was on his high school football team, and joked that he was the smallest player.",
    },
  ],
  impact: {
    lead: "The discovery of G proteins greatly advanced understanding of how cells receive messages. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Isolating the G protein",
        value: "1980",
        note: "He isolated the protein that passes messages on (the G protein).",
      },
      {
        label: "Seeing, smelling, tasting",
        value: "Many kinds of G proteins",
        note: "The Nobel Foundation’s announcement says G proteins are also involved in sight, smell and taste.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
