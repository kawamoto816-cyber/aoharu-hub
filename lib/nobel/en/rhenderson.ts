import type { NobelEn } from "./types";

// リチャード・ヘンダーソンの英語版。日本語のページ（laureates/rhenderson.ts）の訳。新しい事実は足していない。

export const RHENDERSON_EN: NobelEn = {
  tagline:
    "A British scientist who first captured a 3D image of a protein at atomic resolution with an electron microscope. As a teenager he fixed up an old car.",
  data: [
    ["Born", "19 July 1945, Edinburgh, United Kingdom"],
    ["Prize", "Nobel Prize in Chemistry 2017 (one third each with Dubochet and Frank)"],
    ["Affiliation at the time", "MRC Laboratory of Molecular Biology (Cambridge, United Kingdom)"],
    ["Education", "University of Edinburgh; 1969 doctorate, University of Cambridge"],
    ["Career", "From 1970 Yale University; from 1973 MRC Laboratory of Molecular Biology"],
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
      title: "A children’s encyclopedia",
      body: "He read a children’s encyclopedia and especially loved its “Things to make and do” section.",
    },
    {
      title: "Fixing an old car",
      body: "As a teenager he and friends pooled money to buy an old car and learned about its engine by repairing it.",
    },
  ],
  impact: {
    lead: "Cryo-electron microscopy became an essential tool for seeing life’s molecules. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Atomic-resolution image",
        value: "1990",
        note: "He captured a 3D image of a protein at atomic resolution.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
