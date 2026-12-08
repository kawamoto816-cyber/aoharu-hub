import type { NobelEn } from "./types";

// エミール・フィッシャーの英語版。日本語のページ（laureates/efischer.ts）の訳。新しい事実は足していない。

export const EFISCHER_EN: NobelEn = {
  tagline:
    "In the laboratory he made one after another the sugars, such as glucose, and the “purines,” the family to which caffeine belongs, and made clear how they are built (their structure). He laid the foundations of biochemistry, the chemistry of living bodies.",
  photoAlt: "Black-and-white portrait of a man with glasses and a beard",
  photoCaption: "Emil Fischer (around 1895)",
  data: [
    ["Born", "9 October 1852, Euskirchen, Germany (near Cologne)"],
    ["Died", "15 July 1919, Berlin"],
    ["Prize", "Nobel Prize in Chemistry 1902 (sole laureate)"],
    ["Affiliation at the time", "Berlin University"],
    [
      "Education",
      "1871: University of Bonn; 1872: University of Strasbourg (under Baeyer). 1874: doctorate",
    ],
    [
      "Career",
      "1881: University of Erlangen; 1888: University of Würzburg; 1892: professor of chemistry at Berlin University (until 1919)",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "How are the sugars that matter to living things, such as glucose and fructose, built? There were many very similar sugars, and the structure of each molecule was not yet clear.",
    },
    {
      title: "How he thought about it",
      body: "Using a substance he had discovered himself, phenylhydrazine, Fischer converted sugars into forms that were easier to tell apart and studied their structure. In 1890 he made glucose, fructose and mannose artificially from glycerol, and in 1891–1894 he made clear the three-dimensional shapes of all the known sugars.",
    },
    {
      title: "How it was confirmed",
      body: "According to the award ceremony speech, Fischer made about 30 kinds of sugar. He also showed that uric acid, caffeine and others share the same skeleton, “purine,” and made about 150 members of the purine family (purine itself he made in 1898). The speech explains that the shape of a molecule matters, from the fact that yeast does not act on sugars whose shape differs only very slightly.",
    },
  ],
  stories: [
    {
      title: "Chemistry rather than the family business",
      body: "His father wanted him to take over the timber business, but Fischer wanted to study natural science. In 1871 his father let him study chemistry at the University of Bonn.",
    },
    {
      title: "The constituents of tea and coffee",
      body: "During his time at the University of Erlangen he studied the main constituents of tea, coffee and cocoa, confirmed the structures of caffeine and theobromine, and made them artificially.",
    },
    {
      title: "On to proteins",
      body: "From 1899 to 1908 he joined together amino acids, the building blocks of proteins, to make peptides artificially. In the end he even made one of 18 amino acids joined together.",
    },
    {
      title: "The university rather than a company",
      body: "In 1883 the chemical company BASF asked him to become its director of research, but he chose research at the university.",
    },
  ],
  impact: {
    lead: "The research on sugars, purines and proteins became a foundation for understanding the chemistry of living bodies. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Sugars made",
        value: "About 30 kinds",
        note: "The award ceremony speech says he made about 30 kinds of sugar, including glucose and fructose.",
      },
      {
        label: "Members of the purine family",
        value: "About 150 kinds",
        note: "The members of the purine family made in Fischer’s research number about 150.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of the research on sugars and purines. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
