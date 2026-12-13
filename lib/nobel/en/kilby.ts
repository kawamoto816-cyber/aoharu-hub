import type { NobelEn } from "./types";

// ジャック・キルビーの英語版。日本語のページ（laureates/kilby.ts）の訳。新しい事実は足していない。

export const KILBY_EN: NobelEn = {
  tagline:
    "An engineer who took part in inventing the integrated circuit (the “chip”), which puts many electronic parts on one semiconductor board.",
  data: [
    ["Born", "8 November 1923, Jefferson City, Missouri, United States"],
    ["Died", "20 June 2005, Dallas, Texas, United States"],
    ["Prize", "Nobel Prize in Physics 2000 (one half of the prize)"],
    ["Affiliation at the time", "Texas Instruments (Dallas, United States)"],
    ["Education", "1947: University of Illinois (electrical engineering); master’s degree through evening classes, University of Wisconsin"],
    ["Career", "An electronics maker in Milwaukee; from 1958: Texas Instruments; from 1978: professor, Texas A&M University"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Electronic devices are built by combining many small parts such as transistors. In 1959 Kilby and others showed that many parts could be grouped together on a single semiconductor board (the integrated circuit, or chip).",
    },
    {
      title: "How he thought about it",
      body: "In 1957 Kroemer proposed a transistor using a “heterostructure,” in which thin layers of different semiconductors are stacked. In 1963 Kroemer and Alferov each proposed a heterostructure laser. Heterostructures became the basis for fast, small electronic parts and parts that give off light.",
    },
    {
      title: "How it was confirmed",
      body: "The Nobel Foundation’s announcement says these are used in mobile phone base stations, lasers in internet fiber-optic cables, CD players and bar-code readers, LEDs in traffic lights, and in computers, cars, space probes and medical scanners.",
    },
  ],
  stories: [
    {
      title: "Big Band music",
      body: "He loved the Big Band radio music of the 1940s.",
    },
    {
      title: "Morning coffee",
      body: "On the morning he heard about the prize, he had started his coffee very early as usual.",
    },
    {
      title: "Inventors Hall of Fame",
      body: "His name is in the National Inventors Hall of Fame beside Edison and the Wright Brothers.",
    },
  ],
  impact: {
    lead: "Semiconductor heterostructures and integrated circuits became the foundation of today’s information society. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Integrated circuit",
        value: "1959",
        note: "He showed that many parts could be grouped on one semiconductor board.",
      },
      {
        label: "Chips everywhere",
        value: "Today",
        note: "Chips are used in computers, washing machines, cars, space probes and medical scanners.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
