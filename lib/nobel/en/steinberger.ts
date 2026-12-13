import type { NobelEn } from "./types";

// ジャック・スタインバーガーの英語版。日本語のページ（laureates/steinberger.ts）の訳。新しい事実は足していない。

export const STEINBERGER_EN: NobelEn = {
  tagline:
    "A physicist who found a second kind of neutrino in neutrino-beam experiments and later led big experiments at CERN. He cycled to work every day.",
  data: [
    ["Born", "25 May 1921, Bad Kissingen, Germany"],
    ["Died", "12 December 2020, Geneva, Switzerland"],
    ["Prize", "Nobel Prize in Physics 1988 (one third each with Lederman and Schwartz)"],
    ["Affiliation at the time", "CERN (European Organization for Nuclear Research, Geneva, Switzerland)"],
    ["Education", "1942: University of Chicago (chemistry); later graduate research at Chicago under Fermi"],
    ["Career", "From 1950: Columbia University; from 1968: CERN (retired 1986)"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Neutrinos are tiny particles that hardly ever interact with anything. They come out when certain particles decay, and when they hit matter an electron sometimes comes out. Is there only one kind of neutrino?",
    },
    {
      title: "How they thought about it",
      body: "The three devised a way to make a beam (stream) of neutrinos using an accelerator. In 1962, in experiments with this beam, they found that sometimes a muon, about 200 times heavier than an electron, came out instead of an electron.",
    },
    {
      title: "How it was confirmed",
      body: "This showed that there is another kind of neutrino that pairs with the muon (the muon neutrino). Electrons, muons, neutrinos and their relatives (leptons) were found to fall into groups, like families. The Nobel Foundation’s announcement says neutrino beams also became a tool for probing the inside of protons.",
    },
  ],
  stories: [
    {
      title: "Research suggested by Fermi",
      body: "At the University of Chicago, on Fermi’s suggestion, he studied muons from cosmic rays and completed the work in summer 1948.",
    },
    {
      title: "Flute and sports",
      body: "He played the flute (“not very well,” he said) and enjoyed tennis, mountaineering and sailing.",
    },
    {
      title: "By bicycle every day",
      body: "He cycled the 10 kilometers to CERN every day.",
    },
  ],
  impact: {
    lead: "The discovery of the muon neutrino clarified how the basic particles of matter are grouped. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Discovery of the muon neutrino",
        value: "1962",
        note: "In neutrino-beam experiments he found the neutrino that pairs with the muon.",
      },
      {
        label: "Research at CERN",
        value: "From 1968",
        note: "At CERN, the European laboratory, he led a large experimental collaboration.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
