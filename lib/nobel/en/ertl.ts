import type { NobelEn } from "./types";

// ゲルハルト・エルトルの英語版。日本語のページ（laureates/ertl.ts）の訳。新しい事実は足していない。

export const ERTL_EN: NobelEn = {
  tagline:
    "A German chemist who revealed in detail how chemical reactions proceed on metal surfaces. As a student he played piano in a band.",
  data: [
    ["Born", "10 October 1936, Bad Cannstatt, Germany"],
    ["Prize", "Nobel Prize in Chemistry 2007 (sole laureate)"],
    ["Affiliation at the time", "Fritz Haber Institute of the Max Planck Society (Berlin, Germany)"],
    ["Education", "From 1955 Technical University of Stuttgart; 1965 doctorate, Technical University of Munich"],
    ["Career", "Professor at TU Hannover; from 1973 University of Munich; later director of the Fritz Haber Institute; retired 2004"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Many chemical reactions happen on the surfaces of solids such as metals, including making ammonia for fertilizer and cleaning car exhaust. But studying what happens on those surfaces was very difficult.",
    },
    {
      title: "How he thought about it",
      body: "From the 1960s Ertl prepared extremely clean metal surfaces in vacuum chambers and combined several methods to study in detail how reactions proceed on surfaces.",
    },
    {
      title: "How it was confirmed",
      body: "Ertl revealed the mechanism of making ammonia with an iron catalyst (the Haber–Bosch process) and how carbon monoxide reacts on platinum in car catalysts. The Nobel Foundation’s announcement says this also helps us understand fuel cells, rusting iron and ozone destruction in the stratosphere.",
    },
  ],
  stories: [
    {
      title: "Piano in a band",
      body: "As a student he played piano in a band that performed at parties.",
    },
    {
      title: "A mentor’s advice",
      body: "His mentor told him little was known about the solid–gas interface and promised him full freedom to study it.",
    },
    {
      title: "A 50-year puzzle",
      body: "At a conference he learned that how ammonia forms was still a puzzle after fifty years, and he took it on.",
    },
  ],
  impact: {
    lead: "Surface chemistry underpins many technologies around us. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Mechanism of ammonia synthesis",
        value: "1970s–80s",
        note: "He revealed how ammonia forms on iron catalyst surfaces.",
      },
      {
        label: "Car catalysts",
        value: "Today",
        note: "He revealed how carbon monoxide reacts on platinum.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
