import type { NobelEn } from "./types";

// フリードリヒ・ベルギウスの英語版。日本語のページ（laureates/bergius.ts）の訳。新しい事実は足していない。

export const BERGIUS_EN: NobelEn = {
  tagline:
    "He developed a method of turning coal into liquid oil by adding hydrogen under high pressure. He also studied a way of making sugar from wood.",
  photoAlt: "Black-and-white portrait photograph of a man",
  photoCaption: "Friedrich Bergius (1931)",
  data: [
    ["Born", "11 October 1884, near Breslau, Germany (now Poland)"],
    ["Died", "30 March 1949, Buenos Aires, Argentina"],
    ["Prize", "Nobel Prize in Chemistry 1931 (one half each with Bosch)"],
    ["Affiliation at the time", "University of Heidelberg; I.G. Farbenindustrie"],
    ["Education", "University of Breslau; University of Leipzig (degree 1907)"],
    [
      "Career",
      "1910: set up his own laboratory in Hanover; 1914: moved to the laboratory of a company in Essen",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Coal is a hard solid. Could it be turned into liquid oil that can be used in cars and other machines?",
    },
    {
      title: "How he thought about it",
      body: "Bergius began high-pressure experiments in 1909. He reasoned that if hydrogen gas is added to coal under high pressure, hydrocarbons (the family of oils) should form.",
    },
    {
      title: "How it was confirmed",
      body: "In 1913 he developed a method of turning lignite, a kind of coal, into liquid oil. Scaling up from small experiments to factory size took many years, but in 1927 he completed his research on the liquefaction of coal. The method was used mainly to make fuel for cars.",
    },
  ],
  stories: [
    {
      title: "Learning in his father’s factory",
      body: "His father owned a chemical factory. While still at school, Bergius learned the work of chemical technology in his father’s factory.",
    },
    {
      title: "Sugar from wood",
      body: "He also studied a method of breaking down the cellulose of wood to make sugar. Handling very concentrated hydrochloric acid was difficult, and it took 15 years to build a plant.",
    },
    {
      title: "To Argentina",
      body: "In his later years he could not find work in Germany and moved to Argentina. He died in Buenos Aires in 1949.",
    },
  ],
  impact: {
    lead: "Research on making oil from coal became one of the important results of high-pressure chemistry. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Method of turning coal into oil",
        value: "1913",
        note: "He developed a method of turning lignite into liquid oil.",
      },
      {
        label: "Research on making sugar from wood",
        value: "15 years",
        note: "The time it took until a plant was built.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
