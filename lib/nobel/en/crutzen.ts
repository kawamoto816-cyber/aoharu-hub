import type { NobelEn } from "./types";

// パウル・クルッツェンの英語版。日本語のページ（laureates/crutzen.ts）の訳。新しい事実は足していない。

export const CRUTZEN_EN: NobelEn = {
  tagline:
    "A meteorologist who showed that nitrogen oxides destroy ozone. A newspaper ad led him from building bridges to atmospheric research.",
  data: [
    ["Born", "3 December 1933, Amsterdam, Netherlands"],
    ["Died", "28 January 2021, Mainz, Germany"],
    ["Prize", "Nobel Prize in Chemistry 1995 (one third each with Molina and Rowland)"],
    ["Affiliation at the time", "Max Planck Institute for Chemistry (Mainz, Germany)"],
    ["Education", "Schools in Amsterdam; technical school (civil engineering); 1963: master’s-level degree, Stockholm University; 1973: doctorate in meteorology from the same university"],
    ["Career", "Bridge construction bureau of the City of Amsterdam; from 1959 computer programmer at Stockholm University; 1977–80: US National Center for Atmospheric Research; from 1980: Max Planck Institute for Chemistry"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "The ozone layer high in the sky absorbs most of the sun’s harmful ultraviolet rays. Compressed to ground-level pressure, it would be only about 3 millimeters thick. What makes ozone, and what destroys it?",
    },
    {
      title: "How he thought about it",
      body: "In 1970 Crutzen showed that nitrogen oxides speed up the reaction that turns ozone into ordinary oxygen.",
    },
    {
      title: "How it was confirmed",
      body: "In 1985 an “ozone hole,” where ozone had greatly decreased, was found over Antarctica. It was mainly caused by chlorine and bromine from industrial gases. In 1987 the Montreal Protocol was signed, restricting gases that destroy ozone. The Nobel Foundation’s announcement says it will take at least 100 years for the ozone layer to recover fully.",
    },
  ],
  stories: [
    {
      title: "Skating on canals",
      body: "At school his greatest joy was long-distance skating on Dutch canals and lakes. He also played chess.",
    },
    {
      title: "A love of books",
      body: "He read many books on travel, astronomy, and bridges and tunnels.",
    },
    {
      title: "From a newspaper ad",
      body: "In 1958 he saw a newspaper ad for a computer programmer in Stockholm. He had no experience but applied, was chosen, and moved to Stockholm in 1959.",
    },
  ],
  impact: {
    lead: "Research on the ozone layer led to worldwide restrictions on gases that destroy ozone. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Nitrogen oxides and ozone",
        value: "1970",
        note: "He showed that nitrogen oxides speed up reactions that destroy ozone.",
      },
      {
        label: "The Montreal Protocol",
        value: "1987",
        note: "An international agreement restricting gases that destroy ozone was signed.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
