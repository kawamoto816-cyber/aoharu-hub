import type { NobelEn } from "./types";

// ロジャー・チェンの英語版。日本語のページ（laureates/rtsien.ts）の訳。新しい事実は足していない。

export const RTSIEN_EN: NobelEn = {
  tagline:
    "A chemist who explained how GFP glows and changed it to glow in many colors. As a child he loved drawing maps of imaginary cities.",
  data: [
    ["Born", "1 February 1952, New York, United States"],
    ["Died", "24 August 2016, Eugene, Oregon, United States"],
    ["Prize", "Nobel Prize in Chemistry 2008 (one third each with Osamu Shimomura and Chalfie)"],
    ["Affiliation at the time", "University of California, San Diego and Howard Hughes Medical Institute (United States)"],
    ["Education", "Entered Harvard in 1968; from 1972 University of Cambridge, UK; 1977 doctorate"],
    ["Career", "University of Cambridge; UC Berkeley; from 1989 UC San Diego"],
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
      title: "Maps of imaginary cities",
      body: "As a child he loved drawing maps of imaginary cities with roads crossing over and under each other.",
    },
    {
      title: "First prize",
      body: "In high school he won first prize in a national science talent search, though he felt his project was weak.",
    },
    {
      title: "Copying a library book",
      body: "He hand-copied drawings from a library book on chemistry experiments, such as colorful crystal “gardens.”",
    },
  ],
  impact: {
    lead: "GFP became an essential life-science tool as a “glowing tag” for seeing inside living cells. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "GFP in many colors",
        value: "1990s",
        note: "He explained how GFP glows and changed it to glow in many colors.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
