import type { NobelEn } from "./types";

// ジョレス・アルフョーロフの英語版。日本語のページ（laureates/alferov.ts）の訳。新しい事実は足していない。

export const ALFEROV_EN: NobelEn = {
  tagline:
    "A physicist who built the basis for lasers and fast electronics with “heterostructures,” thin stacked layers of different semiconductors.",
  data: [
    ["Born", "15 March 1930, Vitebsk, Belarus"],
    ["Died", "1 March 2019, St. Petersburg, Russia"],
    ["Prize", "Nobel Prize in Physics 2000 (one quarter each with Kroemer)"],
    ["Affiliation at the time", "A.F. Ioffe Physico-Technical Institute (St. Petersburg, Russia)"],
    ["Education", "1952: graduated from the Leningrad Electrotechnical Institute; 1970: doctorate, Ioffe Institute"],
    ["Career", "From 1953: Ioffe Physico-Technical Institute; director from 1987"],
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
      title: "A class that held everyone",
      body: "His high-school physics teacher lectured so well that the students listened quietly. The teacher’s advice shaped his choice of college.",
    },
    {
      title: "A lab notebook",
      body: "He kept the lab notebook from 5 March 1953, the day his team made its first transistor.",
    },
    {
      title: "A favorite adventure book",
      body: "At about ten he read the adventure book Two Captains and took from it a motto about searching again and again.",
    },
  ],
  impact: {
    lead: "Semiconductor heterostructures and integrated circuits became the foundation of today’s information society. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Heterostructure laser",
        value: "1963",
        note: "A laser with layers of different semiconductors was proposed.",
      },
      {
        label: "Institute director",
        value: "From 1987",
        note: "He served as director of the Ioffe Institute.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
