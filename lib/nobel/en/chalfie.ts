import type { NobelEn } from "./types";

// マーティン・チャルフィーの英語版。日本語のページ（laureates/chalfie.ts）の訳。新しい事実は足していない。

export const CHALFIE_EN: NobelEn = {
  tagline:
    "A scientist who showed the jellyfish protein GFP could be used as a “tag” to make cells in other organisms glow. In grade school he misspelled “chemistry.”",
  data: [
    ["Born", "15 January 1947, Chicago, Illinois, United States"],
    ["Prize", "Nobel Prize in Chemistry 2008 (one third each with Osamu Shimomura and Tsien)"],
    ["Affiliation at the time", "Columbia University (New York, United States)"],
    ["Education", "1969 graduated from Harvard; 1977 doctorate, Harvard"],
    ["Career", "Taught high-school chemistry and math for two years; MRC Laboratory of Molecular Biology, Cambridge, UK; from 1982 Columbia University"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "The jellyfish Aequorea victoria contains a protein (GFP) that glows bright green under ultraviolet light. Osamu Shimomura first found it in 1962.",
    },
    {
      title: "How he thought about it",
      body: "From 1988 Chalfie showed that the GFP gene could be put into other organisms and used as a glowing “tag” for cells. By attaching GFP to a protein of interest, scientists can watch how it moves inside living cells.",
    },
    {
      title: "How it was confirmed",
      body: "In the 1990s Tsien worked out how GFP glows and changed it to glow in many colors besides green. The Nobel Foundation’s announcement says it is used to watch nerve cells develop in the brain, how cancer cells spread, and more.",
    },
  ],
  stories: [
    {
      title: "An animal scrapbook",
      body: "As a child he pasted animal facts cut from newspapers into a scrapbook, and at five or six tried to design a submarine with a friend.",
    },
    {
      title: "Spelling “chemistry”",
      body: "In a fifth-grade book report he misspelled “chemistry.”",
    },
    {
      title: "A chemistry club",
      body: "In his last year of high school his 11-student chemistry class formed a “Chemistry Advisory Board” club and got a yearbook photo.",
    },
  ],
  impact: {
    lead: "GFP became an essential life-science tool as a “glowing tag” for seeing inside living cells. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "GFP as a tag",
        value: "1988",
        note: "He began using GFP as a tag to make cells in other organisms glow.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
