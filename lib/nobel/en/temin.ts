import type { NobelEn } from "./types";

// ハワード・テミンの英語版。日本語のページ（laureates/temin.ts）の訳。新しい事実は足していない。

export const TEMIN_EN: NobelEn = {
  tagline:
    "Independently of Baltimore, he found that the genetic material of viruses made of RNA can enter a cell’s DNA.",
  data: [
    ["Born", "10 December 1934, Philadelphia, Pennsylvania, United States"],
    ["Died", "9 February 1994, Madison, Wisconsin, United States"],
    [
      "Prize",
      "Nobel Prize in Physiology or Medicine 1975 (one third each with Dulbecco and Baltimore)",
    ],
    ["Affiliation at the time", "University of Wisconsin (United States)"],
    [
      "Education",
      "1955: graduated from Swarthmore College (biology); 1959: doctorate, California Institute of Technology (Dulbecco’s laboratory)",
    ],
    [
      "Career",
      "1959–60: Dulbecco’s laboratory; 1960: McArdle Laboratory, University of Wisconsin",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Dulbecco had shown that the genetic material (DNA) of tumour viruses can enter the genes of a cell. Could viruses whose genetic material is made of RNA also enter a cell’s DNA?",
    },
    {
      title: "How he thought about it",
      body: "Temin and Baltimore, working independently, found that RNA viruses can also enter a cell’s DNA. The enzyme that acts at that point is called “reverse transcriptase.”",
    },
    {
      title: "How it was confirmed",
      body: "Genetic information had been thought to flow in only one direction, from DNA to RNA. The finding that it can pass from RNA to DNA meant this idea had to be reconsidered.",
    },
  ],
  stories: [
    {
      title: "Summers at a laboratory in high school",
      body: "From 1949 to 1952 he attended a laboratory in a summer programme for high-school students and was drawn to biological research.",
    },
    {
      title: "To Dulbecco’s laboratory",
      body: "At graduate school at the California Institute of Technology he first studied embryology, but moved to research on animal viruses in Dulbecco’s laboratory.",
    },
    {
      title: "In Wisconsin",
      body: "From 1960 he continued his research at the McArdle Laboratory of the University of Wisconsin.",
    },
  ],
  impact: {
    lead: "The discovery of reverse transcriptase prompted a rethinking of how genetic information flows. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "The action of reverse transcriptase",
        value: "Prize in 1975",
        note: "He found that RNA viruses can also enter a cell’s DNA through the action of reverse transcriptase.",
      },
      {
        label: "University of Wisconsin",
        value: "From 1960",
        note: "He served as a professor of cancer research at the McArdle Laboratory.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
