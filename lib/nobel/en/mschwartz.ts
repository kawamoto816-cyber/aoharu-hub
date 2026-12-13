import type { NobelEn } from "./types";

// メルヴィン・シュワーツの英語版。日本語のページ（laureates/mschwartz.ts）の訳。新しい事実は足していない。

export const MSCHWARTZ_EN: NobelEn = {
  tagline:
    "A physicist who came up with the idea of making a neutrino beam during discussions over coffee.",
  data: [
    ["Born", "2 November 1932, New York, United States"],
    ["Died", "28 August 2006, Twin Falls, Idaho, United States"],
    ["Prize", "Nobel Prize in Physics 1988 (one third each with Lederman and Steinberger)"],
    ["Affiliation at the time", "Digital Pathways, Inc. (California, United States)"],
    ["Education", "Bronx High School of Science; from 1949 Columbia University"],
    ["Career", "Columbia University (professor 1963); from 1966: Stanford University; founded his own company in the 1970s; 1991: Brookhaven National Laboratory"],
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
      title: "A science high school at 12",
      body: "At about 12 he entered the Bronx High School of Science, where his interest in physics began. His classmates stimulated him too.",
    },
    {
      title: "A wonderful physics department",
      body: "He entered Columbia University in 1949. He said its physics department at the time was unmatched.",
    },
    {
      title: "An idea at coffee time",
      body: "According to the Nobel Foundation’s announcement, the idea of a neutrino beam was proposed by Schwartz during discussions over coffee at Columbia.",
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
        label: "The idea of the beam",
        value: "Late 1950s",
        note: "The Nobel Foundation’s announcement says it was Schwartz who proposed using a neutrino beam.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
