import type { NobelEn } from "./types";

// ジョージ・スムートの英語版。日本語のページ（laureates/smoot.ts）の訳。新しい事実は足していない。

export const SMOOT_EN: NobelEn = {
  tagline:
    "A physicist who used COBE to find tiny temperature variations in light from the early universe. As a child he wondered why the Moon followed the car.",
  data: [
    ["Born", "20 February 1945, Yukon, Florida, United States"],
    ["Died", "18 September 2025, Paris, France"],
    ["Prize", "Nobel Prize in Physics 2006 (one half each with Mather)"],
    ["Affiliation at the time", "University of California, Berkeley (United States)"],
    ["Education", "MIT (mathematics and physics); 1970 doctorate, MIT"],
    ["Career", "From 1970 Lawrence Berkeley Laboratory and UC Berkeley"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Light released early in the universe still reaches us from every direction as the “cosmic microwave background.” Studying it precisely was expected to reveal what the early universe was like.",
    },
    {
      title: "How he thought about it",
      body: "On 18 November 1989 the COBE satellite was launched. The team including Mather and Smoot showed that this light has the “blackbody” form predicted by theory, and that it contains tiny variations in temperature (anisotropy).",
    },
    {
      title: "How it was confirmed",
      body: "These tiny variations are clues to how matter clumped together to form galaxies and stars. The Nobel Foundation’s announcement says this made cosmology a precise science and led to later missions such as WMAP and Planck.",
    },
  ],
  stories: [
    {
      title: "The Moon that follows",
      body: "On a night drive he wondered why the Moon followed the car, and learned it is so far away that its direction barely changes.",
    },
    {
      title: "Find a mistake, win a trip",
      body: "In 1991, while checking COBE data, he promised two plane tickets anywhere in the world to anyone on the team who could prove a mistake.",
    },
  ],
  impact: {
    lead: "COBE’s observations opened the way to studying the beginning of the universe. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "COBE",
        value: "18 November 1989",
        note: "A satellite to study the cosmic microwave background was launched.",
      },
      {
        label: "Temperature variations",
        value: "1990s",
        note: "He showed tiny temperature variations in the cosmic microwave background.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
