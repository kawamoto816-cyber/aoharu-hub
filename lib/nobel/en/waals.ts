import type { NobelEn } from "./types";

// ファン・デル・ワールスの英語版。日本語のページ（laureates/waals.ts）の訳。新しい事実は足していない。

export const WAALS_EN: NobelEn = {
  tagline:
    "Taking into account the size of molecules and the force with which molecules attract one another, he made an equation (the equation of state) that applies to both gases and liquids. He showed that gas and liquid are the same thing, joined continuously.",
  photoAlt:
    "Black-and-white portrait of an elderly man with glasses and a white beard",
  photoCaption: "Van der Waals",
  data: [
    ["Born", "23 November 1837, Leiden, the Netherlands"],
    ["Died", "8 March 1923, Amsterdam"],
    ["Prize", "Nobel Prize in Physics 1910 (sole laureate)"],
    ["Affiliation at the time", "University of Amsterdam"],
    [
      "Education",
      "While working as a schoolteacher, studied at Leiden University, 1862–65. 1873: doctorate (on the continuity of the gaseous and liquid states)",
    ],
    [
      "Career",
      "1864: schoolteacher in Deventer; 1866: head of a school in The Hague; 1876: the first professor of physics at the University of Amsterdam",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "When a gas is strongly compressed, it departs from the gas laws known until then. And in 1869 Andrews’s experiments showed that above a certain temperature (the critical temperature) a liquid changes continuously into a gas. What is the relation between gas and liquid?",
    },
    {
      title: "How he thought about it",
      body: "Van der Waals put into the equation the fact that each molecule has a size (volume), and that there is a force by which molecules attract one another. Today this force is called the “van der Waals force.”",
    },
    {
      title: "How it was confirmed",
      body: "In his doctoral thesis of 1873 he gave an equation of state that applies to both gases and liquids, and stated that the two states are continuous and are at root the same thing. In 1880 he published the “law of corresponding states,” which made it possible to calculate the behaviour of other substances once the values at the critical point are known.",
    },
  ],
  stories: [
    {
      title: "No classical languages, so no examination",
      body: "Because he had not learned the classical languages required to enter university, at first he could not sit the university examinations. He attended university lectures while working as a schoolteacher, and later the law changed so that he could take the examinations.",
    },
    {
      title: "A great pressure inside water",
      body: "According to the award ceremony speech, he calculated the pressure due to the attraction between molecules in water at ordinary temperature and put it at more than 10,000 atmospheres. This is said to be about ten times the water pressure at the deepest known place in the sea.",
    },
    {
      title: "A guide to liquefying helium",
      body: "According to the biographical page, the law of corresponding states served as a guide for the experiments in which Dewar liquefied hydrogen in 1898 and Kamerlingh Onnes liquefied helium in 1908.",
    },
  ],
  impact: {
    lead: "The idea of capturing gas and liquid in a single equation became a foundation for the technology of cooling gases into liquids. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Equation of state",
        value: "1873",
        note: "In his doctoral thesis he gave an equation of state that applies to both gases and liquids.",
      },
      {
        label: "Pressure inside water",
        value: "Over 10,000 atmospheres",
        note: "The pressure due to the attraction between molecules, calculated for water at ordinary temperature.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of the research on the equation of state. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
