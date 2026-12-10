import type { NobelEn } from "./types";

// シャルル・エドゥアール・ギヨームの英語版。日本語のページ（laureates/guillaume.ts）の訳。新しい事実は足していない。

export const GUILLAUME_EN: NobelEn = {
  tagline:
    "He found “Invar,” an alloy whose length hardly changes even when the temperature changes. It came to be widely used in precision instruments such as accurate clocks and measuring rods.",
  photoAlt: "Black-and-white portrait photograph of a man with a moustache and beard",
  photoCaption: "Charles Edouard Guillaume (1920)",
  data: [
    ["Born", "15 February 1861, Fleurier, Switzerland"],
    ["Died", "1938, Sèvres, France"],
    ["Prize", "Nobel Prize in Physics 1920 (sole laureate)"],
    ["Affiliation at the time", "International Bureau of Weights and Measures (Sèvres, France)"],
    ["Education", "Neuchâtel; Federal Polytechnic in Zurich (doctorate)"],
    [
      "Career",
      "1883: assistant at the International Bureau of Weights and Measures; 1902: deputy director; 1915–1936: director",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Metals expand when they warm up and contract when they cool. So metal measuring rods and clock pendulums change length when the temperature changes, and the results of measurements go off.",
    },
    {
      title: "How he thought about it",
      body: "At the International Bureau of Weights and Measures, Guillaume was studying the expansion and contraction of thermometers and of the measuring rods used as standards of length. One day he noticed by chance that an alloy of nickel and iron expanded in an unusual way. So he went on to study one alloy after another, changing the amount of nickel.",
    },
    {
      title: "How it was confirmed",
      body: "In 1896 he found an alloy of nickel and steel whose length and volume hardly change even when the temperature changes. This is “Invar.” Invar came to be widely used in precision instruments, such as temperature-control devices and the pendulums of observatory clocks.",
    },
  ],
  stories: [
    {
      title: "A family of watchmakers",
      body: "His grandfather left France around the time of the French Revolution and opened a watch shop in London. His father moved to Fleurier in Switzerland.",
    },
    {
      title: "“Elinvar,” an alloy for watches",
      body: "He also found “Elinvar,” an alloy whose stiffness (elasticity) hardly changes even when the temperature changes. Elinvar hairsprings reduced the errors of fine watches and of very accurate timepieces (chronometers).",
    },
    {
      title: "Measuring the land",
      body: "Invar also came to be used in surveying (geodesy), which measures distances on the land accurately, as a quick way of measuring.",
    },
  ],
  impact: {
    lead: "Invar reduced the errors of precision instruments. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Discovery of Invar",
        value: "1896",
        note: "An alloy whose length and volume hardly change even when the temperature changes.",
      },
      {
        label: "At the International Bureau of Weights and Measures",
        value: "1883–1936",
        note: "From assistant to director, he continued work on the standards of length and temperature.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of Invar. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
