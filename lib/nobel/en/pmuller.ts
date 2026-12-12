import type { NobelEn } from "./types";

// パウル・ミュラーの英語版。日本語のページ（laureates/pmuller.ts）の訳。新しい事実は足していない。

export const PMULLER_EN: NobelEn = {
  tagline:
    "A chemist who found that DDT kills insects effectively, opening the way to controlling diseases spread by insects, such as malaria. Later it was learned that DDT also has serious problems.",
  photoAlt:
    "Black-and-white photograph of a smiling man in a suit in front of a tree",
  photoCaption: "Paul Müller (1951)",
  data: [
    ["Born", "12 January 1899, Olten, Switzerland"],
    ["Died", "12 October 1965"],
    ["Prize", "Nobel Prize in Physiology or Medicine 1948 (sole laureate)"],
    [
      "Affiliation at the time",
      "Laboratory of the J. R. Geigy company (Basel, Switzerland)",
    ],
    ["Education", "University of Basel (doctorate 1925)"],
    [
      "Career",
      "1916: laboratory assistant at a chemical company; 1925: Geigy; 1946: deputy director of research on substances for plant protection",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Several serious diseases are spread by insects. Malaria, for example, is spread by mosquitoes, and typhus by lice living in clothing. Is there a substance that works well against insects?",
    },
    {
      title: "How he thought about it",
      body: "In 1935 Müller began research on a new kind of agent that acts on insects by contact alone (a contact insecticide). For four years he made and tested many substances, and arrived at the substance DDT.",
    },
    {
      title: "How it was confirmed",
      body: "DDT worked well not only against the housefly but against many insects, including lice, the Colorado beetle and mosquitoes. A Swiss patent was granted in 1940, and products using DDT went on sale in 1942. It helped to check the spread of malaria and typhus.",
    },
  ],
  stories: [
    {
      title: "A laboratory assistant at 17",
      body: "In 1916, at the age of 17, he began work as a laboratory assistant at a chemical company. He then qualified for university entrance and took his doctorate at the University of Basel.",
    },
    {
      title: "A substance first made nearly 70 years earlier",
      body: "DDT had first been made in 1873 by an Austrian student. At that time, however, it attracted no particular attention.",
    },
    {
      title: "Problems found later",
      body: "It was later found that DDT has serious effects. It becomes concentrated in the food chain and harmed other animals and people.",
    },
  ],
  impact: {
    lead: "While it showed the power to control diseases spread by insects, serious effects on the environment were also found. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Discovery of the effect of DDT",
        value: "1942",
        note: "He found that DDT is highly effective in killing insects (according to the facts page).",
      },
      {
        label: "Malaria",
        value: "Eliminated in many island areas",
        note: "DDT products played a major part in the fight against typhus and malaria, and malaria was eliminated in many island areas.",
      },
      {
        label: "Later problems",
        value: "Concentrates in the food chain",
        note: "It was found to harm other animals and people.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
