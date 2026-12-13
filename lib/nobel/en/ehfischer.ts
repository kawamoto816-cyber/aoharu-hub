import type { NobelEn } from "./types";

// エドモンド・フィッシャーの英語版。日本語のページ（laureates/ehfischer.ts）の訳。新しい事実は足していない。

export const EHFISCHER_EN: NobelEn = {
  tagline:
    "A biochemist who, with Krebs, found the “phosphate switch” of proteins. He also studied piano at a music conservatory.",
  data: [
    ["Born", "6 April 1920, Shanghai, China"],
    ["Died", "27 August 2021, Seattle, Washington, United States"],
    ["Prize", "Nobel Prize in Physiology or Medicine 1992 (one half each with Krebs)"],
    ["Affiliation at the time", "University of Washington (Seattle, United States)"],
    ["Education", "From 1935 Collège de Calvin, Geneva; Geneva School of Chemistry (biology and chemistry, chemical engineer diploma)"],
    ["Career", "1950: taught the first enzymology course at the University of Geneva; after the California Institute of Technology, professor at the University of Washington"],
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
      title: "Piano at the conservatory",
      body: "Around 1935–39 he entered the Geneva Conservatory of Music and studied piano. But he decided to keep music as a pleasure rather than a career.",
    },
    {
      title: "A promise between friends",
      body: "At school he made a lifelong friend, and they promised that one would go into science and the other into medicine.",
    },
    {
      title: "Test tubes over microscopes",
      body: "He wanted to be a microbiologist, but a professor told him test tubes would be more useful than microscopes for modern microbiology, so he studied chemistry.",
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
        label: "Teaching at the University of Geneva",
        value: "1950",
        note: "He taught the first enzymology course at the University of Geneva.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
