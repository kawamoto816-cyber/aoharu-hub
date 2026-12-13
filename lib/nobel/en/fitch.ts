import type { NobelEn } from "./types";

// ヴァル・フィッチの英語版。日本語のページ（laureates/fitch.ts）の訳。新しい事実は足していない。

export const FITCH_EN: NobelEn = {
  tagline:
    "Born on a Nebraska ranch, this physicist found, together with Cronin, that the symmetry under swapping matter and antimatter is broken.",
  data: [
    [
      "Born",
      "10 March 1923, Merriman, Nebraska, United States (a ranch in Cherry County)",
    ],
    ["Died", "5 February 2015, Princeton, New Jersey, United States"],
    ["Prize", "Nobel Prize in Physics 1980 (one half each with Cronin)"],
    ["Affiliation at the time", "Princeton University (United States)"],
    [
      "Education",
      "McGill University (Canada); doctorate at Columbia University (under Rainwater)",
    ],
    [
      "Career",
      "About 20 years studying K mesons at Princeton University; chair of the Department of Physics from 1976",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "For a long time physicists believed that nature has “symmetries.” It was thought that the laws of physics should stay the same even in a “mirror world” where left and right are swapped and matter and antimatter are swapped. It was already known that left–right symmetry can be broken.",
    },
    {
      title: "How they thought about it",
      body: "In 1964 Cronin and Fitch studied how particles called neutral K mesons decay, and found that the symmetry between matter and antimatter is broken.",
    },
    {
      title: "How it was confirmed",
      body: "The experiment also showed that the symmetry under which things stay the same when time is reversed does not hold. A reaction run with time reversed is not exactly the same as the reaction run forward.",
    },
  ],
  stories: [
    {
      title: "Memories of the ranch",
      body: "He was born on a ranch in Nebraska. His memories of the ranch, he said, were less about looking after cattle than about oiling windmills and mending fences.",
    },
    {
      title: "Under Rainwater",
      body: "At Columbia University he did his doctoral research under James Rainwater, who later won a Nobel Prize.",
    },
    {
      title: "Twenty years of K meson research",
      body: "At Princeton University he studied K mesons for about 20 years.",
    },
  ],
  impact: {
    lead: "The discovery that symmetry is broken greatly advanced understanding of the basic workings of nature. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Discovery of symmetry breaking",
        value: "1964",
        note: "From the way neutral K mesons decay, he found that the symmetry between matter and antimatter is broken.",
      },
      {
        label: "Chair of physics at Princeton University",
        value: "From 1976",
        note: "He served as chair of the Department of Physics at Princeton University.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
