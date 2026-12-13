import type { NobelEn } from "./types";

// エドウィン・クレブスの英語版。日本語のページ（laureates/egkrebs.ts）の訳。新しい事実は足していない。

export const EGKREBS_EN: NobelEn = {
  tagline:
    "A biochemist who, with Fischer, found the “phosphate switch” of proteins. As a boy he loved hiking and stamp collecting.",
  data: [
    ["Born", "6 June 1918, Lansing, Iowa, United States"],
    ["Died", "21 December 2009, Seattle, Washington, United States"],
    ["Prize", "Nobel Prize in Physiology or Medicine 1992 (one half each with Fischer)"],
    ["Affiliation at the time", "University of Washington (Seattle, United States)"],
    ["Education", "1936–40: University of Illinois; 1940–43: Washington University School of Medicine, St. Louis; later the Coris’ laboratory"],
    ["Career", "1948: University of Washington (Seattle); 1968: University of California, Davis; from 1977 chair of pharmacology at the University of Washington"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Muscles and the liver store sugar as “glycogen,” which the body breaks down for energy. How does the enzyme that breaks it down (phosphorylase) switch between working and resting?",
    },
    {
      title: "How they thought about it",
      body: "In the mid-1950s Fischer and Krebs found that the protein starts working when a phosphate group is attached and stops when it is removed. Attaching and removing the phosphate is also done by other enzymes.",
    },
    {
      title: "How it was confirmed",
      body: "This phosphate switch turned out to be a mechanism that regulates many functions in the body. The Nobel Foundation’s announcement says it is involved in a medicine that suppresses transplant rejection, the understanding of a certain leukemia, and the development of medicines for blood pressure and inflammation.",
    },
  ],
  stories: [
    {
      title: "Hiking and stamps",
      body: "As a child he loved hiking, sandlot baseball, fishing and stamp collecting, and often read historical novels about the American West.",
    },
    {
      title: "Radio to talk with a friend",
      body: "As a teenager he took up amateur radio to talk with a friend who had moved to Chicago.",
    },
    {
      title: "The first fun class",
      body: "Around 1939–40, in his fourth year of university, he did research in organic chemistry. He said it was probably the first “course” that seemed like fun.",
    },
  ],
  impact: {
    lead: "The discovery of the phosphate switch greatly advanced understanding of how the body regulates its functions. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "The phosphate switch",
        value: "Mid-1950s",
        note: "He found the mechanism by which a protein works when phosphate is attached and stops when it is removed.",
      },
      {
        label: "Enzymes that add phosphate",
        value: "Later research",
        note: "He identified several of the enzymes (kinases) that attach phosphate.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
