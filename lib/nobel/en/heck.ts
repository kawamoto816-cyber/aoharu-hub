import type { NobelEn } from "./types";

// リチャード・ヘックの英語版。日本語のページ（laureates/heck.ts）の訳。新しい事実は足していない。

export const HECK_EN: NobelEn = {
  tagline:
    "An American chemist who first began research on joining carbon atoms using palladium. He grew orchids from his early teens.",
  data: [
    ["Born", "15 August 1931, Springfield, Massachusetts, United States"],
    ["Died", "9 October 2015, Manila, Philippines"],
    ["Prize", "Nobel Prize in Chemistry 2010 (one third each with Ei-ichi Negishi and Akira Suzuki)"],
    ["Affiliation at the time", "University of Delaware (United States)"],
    ["Education", "1952 University of California, Los Angeles; 1954 doctorate, UCLA"],
    ["Career", "ETH Zurich; from 1956 a chemical company; from 1971 University of Delaware; retired 1989"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Many of the things around us, such as medicines and plastics, have a framework of carbon atoms joined together. To make new molecules, chemists want to join carbon to carbon exactly where they intend. But carbon is a stable element, and carbon atoms do not react with one another easily.",
    },
    {
      title: "How he thought about it",
      body: "The key was the metal palladium. When two carbon atoms meet on a palladium atom, they come close to each other and the reaction starts. Palladium speeds up the reaction but does not become part of the product. Heck began research on palladium at the end of the 1960s, and in 1977 Ei-ichi Negishi developed a method using zinc. Then, in 1979, Suzuki began using boron. The Nobel Foundation describes boron as the “mildest” and less toxic than zinc.",
    },
    {
      title: "How it was confirmed",
      body: "The reaction came to be used in laboratories and factories around the world. According to the Nobel Foundation, palladium-catalysed cross coupling is used in roughly a quarter of the reactions carried out in pharmaceutical companies. Suzuki’s reaction is also used to make a chemical that protects crops from fungi, in quantities of thousands of tonnes.",
    },
  ],
  stories: [
    {
      title: "Growing orchids",
      body: "Growing orchids in his early teens sparked his interest in chemistry. He still grows orchids.",
    },
    {
      title: "“See what would happen”",
      body: "His first palladium experiment, tried just to “see what would happen,” worked right away.",
    },
  ],
  impact: {
    lead: "Palladium-catalyzed cross coupling became an important tool for making medicines and materials. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Palladium research",
        value: "Late 1960s",
        note: "He began research on joining carbon atoms with palladium.",
      },
      {
        label: "A catalytic reaction",
        value: "1972",
        note: "He reported a reaction with palladium as the catalyst.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
