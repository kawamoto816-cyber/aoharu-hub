import type { NobelEn } from "./types";

// アントニー・ヒューイッシュの英語版。日本語のページ（laureates/hewish.ts）の訳。新しい事実は足していない。

export const HEWISH_EN: NobelEn = {
  tagline:
    "Together with the graduate student Jocelyn Bell, he found “pulsars,” objects in space that give off bursts of radio waves at very regular intervals.",
  data: [
    ["Born", "11 May 1924, Fowey, Cornwall, United Kingdom"],
    ["Died", "13 September 2021"],
    [
      "Prize",
      "Nobel Prize in Physics 1974 (shared equally with Martin Ryle)",
    ],
    ["Affiliation at the time", "University of Cambridge (United Kingdom)"],
    [
      "Education",
      "King’s College (Taunton); University of Cambridge (graduated 1948; doctorate 1952)",
    ],
    [
      "Career",
      "1948: Ryle’s research group at the Cavendish Laboratory; 1961: Churchill College; 1971–89: Professor of Radio Astronomy; 1982–88: Head of the Mullard Radio Astronomy Observatory",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Radio waves reach us from all over the sky. To survey the sky widely, Hewish’s team built a large instrument made of many antennas laid out in rows. It was completed in 1967, and the survey of the sky began in July.",
    },
    {
      title: "How he thought about it",
      body: "Jocelyn Bell, a graduate student on the team, soon noticed a radio source that changed from week to week. Further observations showed that its radio waves were arriving as “pulses,” short signals, at very regular intervals.",
    },
    {
      title: "How it was confirmed",
      body: "Such objects were named “pulsars.” At the centre of a pulsar is a very small, tightly packed star, a neutron star. The discovery of pulsars made it possible to show that neutron stars really exist.",
    },
  ],
  stories: [
    {
      title: "Joining Ryle’s group",
      body: "In 1948 he joined Martin Ryle’s research group at the Cavendish Laboratory of the University of Cambridge. Later the two received the Nobel Prize in Physics together.",
    },
    {
      title: "The sea and boats",
      body: "In Newquay, where he spent his childhood, he came to love the sea and boats.",
    },
    {
      title: "Sharing by speaking",
      body: "For many years he put effort into public lectures. He also gave the Royal Institution Christmas Lectures.",
    },
  ],
  impact: {
    lead: "The discovery of pulsars showed that neutron stars, very small and tightly packed stars, really exist. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Discovery of pulsars",
        value: "1967",
        note: "With the graduate student Jocelyn Bell, he found objects that give off pulses of radio waves at regular intervals.",
      },
      {
        label: "Professor of Radio Astronomy",
        value: "1971–1989",
        note: "He served as Professor of Radio Astronomy at the University of Cambridge.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
