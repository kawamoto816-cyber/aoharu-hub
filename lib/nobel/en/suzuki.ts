import type { NobelEn } from "./types";

// 鈴木章の英語版。日本語のページ（laureates/suzuki.ts）の訳。新しい事実は足していない。

export const SUZUKI_EN: NobelEn = {
  tagline:
    "He developed a way of using boron in reactions that join carbon to carbon. It is widely used to make medicines, crop-protection chemicals and materials for thin displays.",
  data: [
    ["Born", "12 September 1930, Mukawa, Japan"],
    [
      "Prize",
      "Nobel Prize in Chemistry 2010 (shared with Heck and Ei-ichi Negishi, one third each)",
    ],
    ["Affiliation at the time", "Hokkaido University, Sapporo"],
    ["University", "Doctorate from Hokkaido University, 1959"],
    ["Title at the time of the prize", "Professor emeritus"],
    ["Reaction developed", "1979: began using boron (the Suzuki reaction)"],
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
      title: "Carbon atoms are slow to meet",
      body: "The Nobel Foundation describes the role of palladium by saying that the carbon atoms “meet” on a palladium atom. Being brought close together starts a reaction that does not readily happen otherwise.",
    },
    {
      title: "Thin displays and solar cells",
      body: "Suzuki’s reaction is widely used in research as well. The Nobel Foundation gives the examples of researchers in Germany who made light-emitting polymers for extremely thin OLED displays, and researchers in Sweden who are making light-capturing molecules with the aim of flat solar cells.",
    },
    {
      title: "Against bacteria that resist medicines",
      body: "The Nobel Foundation also notes that Suzuki’s reaction is used in research that modifies the antibiotic vancomycin, aiming for versions that work against bacteria on which medicines have little effect (MRSA).",
    },
  ],
  impact: {
    lead: "This reaction is used not only in laboratories but also in factories. The Nobel Foundation gives specific examples of where it is used.",
    items: [
      {
        label: "Making medicines",
        value: "About a quarter of reactions in pharmaceutical companies",
        note: "Palladium-catalysed cross coupling (the three laureates’ reactions taken together) is said to be used in roughly a quarter of the reactions carried out in pharmaceutical companies.",
      },
      {
        label: "Agriculture",
        value: "On a scale of thousands of tonnes",
        note: "Suzuki’s reaction is used to produce industrially, in quantities of thousands of tonnes, a chemical that protects crops from fungi.",
      },
    ],
    moneyNote:
      "We did not find any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
