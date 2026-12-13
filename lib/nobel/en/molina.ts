import type { NobelEn } from "./types";

// マリオ・モリーナの英語版。日本語のページ（laureates/molina.ts）の訳。新しい事実は足していない。

export const MOLINA_EN: NobelEn = {
  tagline:
    "A Mexican-born chemist who, with Rowland, showed that CFCs used in spray cans and elsewhere destroy the ozone layer. He also played the violin.",
  data: [
    ["Born", "19 March 1943, Mexico City, Mexico"],
    ["Died", "7 October 2020"],
    ["Prize", "Nobel Prize in Chemistry 1995 (one third each with Crutzen and Rowland)"],
    ["Affiliation at the time", "Massachusetts Institute of Technology (United States)"],
    ["Education", "From 1960 National Autonomous University of Mexico (chemical engineering); Freiburg, Germany; 1972: doctorate, University of California, Berkeley"],
    ["Career", "From 1973: University of California, Irvine (under Rowland); 1982: Jet Propulsion Laboratory; from 1989: Massachusetts Institute of Technology"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "The ozone layer high in the sky absorbs most of the sun’s harmful ultraviolet rays. Compressed to ground-level pressure, it would be only about 3 millimeters thick. What makes ozone, and what destroys it?",
    },
    {
      title: "How they thought about it",
      body: "In 1974 Molina and Rowland showed that gases used in spray cans and refrigerators (CFCs) rise high into the sky, are broken by ultraviolet light and release chlorine, and that the chlorine destroys ozone.",
    },
    {
      title: "How it was confirmed",
      body: "In 1985 an “ozone hole,” where ozone had greatly decreased, was found over Antarctica. It was mainly caused by chlorine and bromine from industrial gases. In 1987 the Montreal Protocol was signed, restricting gases that destroy ozone. The Nobel Foundation’s announcement says it will take at least 100 years for the ozone layer to recover fully.",
    },
  ],
  stories: [
    {
      title: "A toy microscope",
      body: "As a child he was fascinated by watching paramecia and amoebae through a toy microscope, and spent hours with chemistry sets.",
    },
    {
      title: "The violin",
      body: "He played the violin and seriously considered a career in music.",
    },
    {
      title: "The least familiar topic",
      body: "In 1973, from research topics Rowland offered, he chose the one he knew least about: what happens to CFCs in the sky.",
    },
  ],
  impact: {
    lead: "Research on the ozone layer led to worldwide restrictions on gases that destroy ozone. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "CFCs and ozone",
        value: "1974",
        note: "He showed that CFCs destroy ozone high in the sky.",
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
