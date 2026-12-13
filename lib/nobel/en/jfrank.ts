import type { NobelEn } from "./types";

// ヨアヒム・フランクの英語版。日本語のページ（laureates/jfrank.ts）の訳。新しい事実は足していない。

export const JFRANK_EN: NobelEn = {
  tagline:
    "A German-born scientist who developed a way to build sharp 3D shapes from many blurry images. As a child he built tiny radios that fit in soap boxes.",
  data: [
    ["Born", "12 September 1940, Siegen, Germany"],
    ["Prize", "Nobel Prize in Chemistry 2017 (one third each with Dubochet and Henderson)"],
    ["Affiliation at the time", "Columbia University (United States)"],
    ["Education", "Universities of Freiburg and Munich; 1970 doctorate, Technical University of Munich"],
    ["Career", "Several institutions in the US and Europe; from 2008 Columbia University"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Electron microscopes can see far smaller things than light microscopes. But they need a vacuum, which makes wet biological molecules collapse, so seeing their natural shape was difficult.",
    },
    {
      title: "How he thought about it",
      body: "From 1975 to 1986 Frank developed a way to combine many blurry 2D images into a sharp 3D structure. In the early 1980s Dubochet found how to freeze water so fast that it forms glass-like ice around molecules. In 1990 Henderson captured a 3D image of a protein at atomic resolution.",
    },
    {
      title: "How it was confirmed",
      body: "By 2013 atomic resolution had become routine. The Nobel Foundation’s announcement says this method (cryo-electron microscopy) is decisive for understanding life’s chemistry and developing medicines.",
    },
  ],
  stories: [
    {
      title: "Soap-box radios",
      body: "He bought parts with his savings and built radios small enough to fit in soap boxes.",
    },
    {
      title: "From the first notes",
      body: "He learned to recognize many classical symphonies from their first few notes.",
    },
    {
      title: "A 20-volume encyclopedia",
      body: "As a child he pored over a 20-volume encyclopedia.",
    },
  ],
  impact: {
    lead: "Cryo-electron microscopy became an essential tool for seeing life’s molecules. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Combining images",
        value: "1975–86",
        note: "He developed a way to build 3D shapes from blurry 2D images.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
