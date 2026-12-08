import type { NobelEn } from "./types";

// ラムゼーの英語版。日本語のページ（laureates/ramsay.ts）の訳。新しい事実は足していない。

export const RAMSAY_EN: NobelEn = {
  tagline:
    "One after another he found the unreactive gases hidden in the air (argon, helium, neon, krypton and xenon) and added a new “column” to the periodic table.",
  photoAlt:
    "Black-and-white photograph of a bearded man with his hand on a piece of glassware in front of experimental apparatus",
  photoCaption: "Ramsay in the laboratory",
  data: [
    ["Born", "2 October 1852, Glasgow, Scotland"],
    ["Died", "23 July 1916, High Wycombe, England"],
    ["Prize", "Nobel Prize in Chemistry 1904 (sole laureate)"],
    ["Affiliation at the time", "University College, London"],
    ["Education", "Glasgow; from 1870 Tübingen, Germany (doctorate)"],
    [
      "Career",
      "1880: University College, Bristol; 1887: professor of inorganic chemistry at University College, London (until 1913)",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Lord Rayleigh had noticed that the weight (density) of nitrogen taken from the air and of nitrogen taken from compounds differed very slightly. Might some still unknown gas be mixed into the air?",
    },
    {
      title: "How he thought about it",
      body: "Ramsay and Rayleigh experimented in separate laboratories and told each other their results almost every day. Then in 1894 they announced that they had found a new gas in the air, “argon.” In 1895 he found helium in a mineral, and in 1898, by separating liquefied air, he found neon, krypton and xenon.",
    },
    {
      title: "How it was confirmed",
      body: "The award ceremony speech explains that these five gases form a natural “group” that fills the place that had been empty between the halogens and the alkali metals in the periodic table. Ramsay not only found new elements but also determined their place in the periodic table.",
    },
  ],
  stories: [
    {
      title: "The Physics Prize and the Chemistry Prize in the same year",
      body: "Lord Rayleigh, who found argon together with him, received the Nobel Prize in Physics in the same year, 1904. According to the Nobel Foundation’s page, Ramsay began his research on gases after hearing a lecture by Rayleigh.",
    },
    {
      title: "Helium from radium",
      body: "In 1903 Ramsay, together with Soddy, found helium in what radium gives off.",
    },
    {
      title: "A doctorate in Germany",
      body: "After studying in Glasgow, Ramsay went to Germany, which then led the world in research, and took a doctorate in organic chemistry at Tübingen.",
    },
  ],
  impact: {
    lead: "With Ramsay’s discoveries a new column was added to the periodic table. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Gases found",
        value: "Five elements",
        note: "Argon (with Rayleigh, 1894), helium (1895), neon, krypton and xenon (1898).",
      },
      {
        label: "The periodic table",
        value: "A new group",
        note: "The award ceremony speech explains that the five gases form a natural group that fills the gap between the halogens and the alkali metals.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of the discovery of the noble gases. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
