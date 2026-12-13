import type { NobelEn } from "./types";

// シャーウッド・ローランドの英語版。日本語のページ（laureates/rowland.ts）の訳。新しい事実は足していない。

export const ROWLAND_EN: NobelEn = {
  tagline:
    "A chemist who, with Molina, showed that CFCs destroy the ozone layer. As a boy he kept the records at his town’s weather station.",
  data: [
    ["Born", "28 June 1927, Delaware, Ohio, United States"],
    ["Died", "10 March 2012, Corona del Mar, California, United States"],
    ["Prize", "Nobel Prize in Chemistry 1995 (one third each with Crutzen and Molina)"],
    ["Affiliation at the time", "University of California, Irvine (United States)"],
    ["Education", "1943: finished high school at 15; Ohio Wesleyan University; 1952: doctorate in chemistry, University of Chicago"],
    ["Career", "1952: Princeton University; 1956: University of Kansas; from 1964: University of California, Irvine (first chair of chemistry)"],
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
      title: "Skipping a grade",
      body: "He started school at 5, skipped fourth grade and entered high school at 12.",
    },
    {
      title: "The town weather station",
      body: "In his early teens, while his science teacher was on vacation, he recorded temperatures and rainfall at the town weather station. It was his first experience of careful data collection.",
    },
    {
      title: "A meeting on a train",
      body: "In 1970, partly thanks to someone he met on a train after a meeting, he began research on the atmosphere.",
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
