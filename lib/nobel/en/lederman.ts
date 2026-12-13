import type { NobelEn } from "./types";

// レオン・レーダーマンの英語版。日本語のページ（laureates/lederman.ts）の訳。新しい事実は足していない。

export const LEDERMAN_EN: NobelEn = {
  tagline:
    "A physicist who found a second kind of neutrino in neutrino-beam experiments. He later became director of Fermi National Accelerator Laboratory.",
  data: [
    ["Born", "15 July 1922, New York, United States"],
    ["Died", "3 October 2018, Rexburg, Idaho, United States"],
    ["Prize", "Nobel Prize in Physics 1988 (one third each with Schwartz and Steinberger)"],
    ["Affiliation at the time", "Fermi National Accelerator Laboratory (Illinois, United States)"],
    ["Education", "1943: City College of New York (chemistry); 1951: doctorate, Columbia University"],
    ["Career", "1951–79: Columbia University (professor 1958); from 1979: director of Fermi National Accelerator Laboratory; from 1989: University of Chicago"],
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
      title: "From chemistry to physics",
      body: "He studied chemistry at City College of New York but was drawn into physics by physicist friends.",
    },
    {
      title: "Building a cloud chamber",
      body: "In 1948 he joined a project at Columbia’s laboratory and built a cloud chamber (a device for seeing particle tracks) for his doctoral research.",
    },
    {
      title: "Horses and chickens at the lab",
      body: "Later, on the Fermilab grounds, he kept horses for riding and chickens for eggs.",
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
        label: "Director of Fermilab",
        value: "From 1979",
        note: "He served as director of a major US accelerator laboratory.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
