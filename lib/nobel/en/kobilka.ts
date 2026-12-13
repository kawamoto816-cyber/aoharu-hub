import type { NobelEn } from "./types";

// ブライアン・コビルカの英語版。日本語のページ（laureates/kobilka.ts）の訳。新しい事実は足していない。

export const KOBILKA_EN: NobelEn = {
  tagline:
    "An American physician-scientist who isolated the adrenaline receptor gene and captured a 3D image of the receptor at work. At 14 he made a long bicycle trip.",
  data: [
    ["Born", "30 May 1955, Little Falls, Minnesota, United States"],
    ["Prize", "Nobel Prize in Chemistry 2012 (one half each with Lefkowitz)"],
    ["Affiliation at the time", "Stanford University School of Medicine (United States)"],
    ["Education", "From 1973 University of Minnesota Duluth; 1981 medical degree, Yale University"],
    ["Career", "Hospital training in St. Louis; from 1984 Lefkowitz’s lab at Duke University; from 1989 Stanford University"],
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
      title: "Biking to Yellowstone",
      body: "At 14 he and a friend cycled about 1,400 miles from his town to Yellowstone and back, and saw a huge moose by the road.",
    },
    {
      title: "Learning to read",
      body: "He had trouble learning to read in grade school but overcame it, and by high school loved math, physics and chemistry.",
    },
    {
      title: "Success after two years",
      body: "His first months in the lab brought failure after failure, but after nearly two years he finally obtained the whole receptor gene.",
    },
  ],
  impact: {
    lead: "Research on cell receptors became a foundation for understanding how medicines work. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "The receptor gene",
        value: "1980s",
        note: "He isolated the adrenaline receptor gene.",
      },
      {
        label: "Image of a working receptor",
        value: "2011",
        note: "A 3D image of the receptor at work was captured.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
