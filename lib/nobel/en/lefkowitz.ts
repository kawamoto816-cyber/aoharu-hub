import type { NobelEn } from "./types";

// ロバート・レフコウィッツの英語版。日本語のページ（laureates/lefkowitz.ts）の訳。新しい事実は足していない。

export const LEFKOWITZ_EN: NobelEn = {
  tagline:
    "An American physician-scientist who used labeled substances to find the receptor that receives adrenaline. As a child he devoured library books.",
  data: [
    ["Born", "15 April 1943, New York, United States"],
    ["Prize", "Nobel Prize in Chemistry 2012 (one half each with Kobilka)"],
    ["Affiliation at the time", "Howard Hughes Medical Institute and Duke University Medical Center (United States)"],
    ["Education", "1956–59 Bronx High School of Science; 1962 Columbia University; 1966 medical degree, Columbia"],
    ["Career", "1968–70 US National Institutes of Health; 1970–73 Massachusetts General Hospital; from 1973 Duke University"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Body cells receive signals such as hormones through “receptors” on their surface. Adrenaline, for example, makes the heart beat faster, but the receptor that receives its signal was long unknown.",
    },
    {
      title: "How he thought about it",
      body: "From 1968 Lefkowitz used labeled substances to find the adrenaline receptor. In the 1980s Kobilka isolated its gene, revealing a large family of similar receptors (G-protein–coupled receptors). In 2011 a 3D image of the receptor at work was captured.",
    },
    {
      title: "How it was confirmed",
      body: "The Nobel Foundation’s announcement says about 1,000 genes code for these receptors, and about half of all medicines act through them.",
    },
  ],
  stories: [
    {
      title: "Six library books",
      body: "He always borrowed the maximum six library books and loved reading so much he wanted to read all day.",
    },
    {
      title: "A toy microscope",
      body: "With a toy microscope he looked at hairs and insect parts.",
    },
    {
      title: "A Yankees fan",
      body: "A big New York Yankees fan, he can still recite early-1950s batting orders and uniform numbers.",
    },
  ],
  impact: {
    lead: "Research on cell receptors became a foundation for understanding how medicines work. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Finding the receptor",
        value: "From 1968",
        note: "He found the adrenaline receptor using labeled substances.",
      },
      {
        label: "About half of medicines",
        value: "Today",
        note: "About half of all medicines act through these receptors.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
