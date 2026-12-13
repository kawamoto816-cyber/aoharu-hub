import type { NobelEn } from "./types";

// ジャック・デュボシェの英語版。日本語のページ（laureates/dubochet.ts）の訳。新しい事実は足していない。

export const DUBOCHET_EN: NobelEn = {
  tagline:
    "A Swiss scientist who found how to freeze water so fast that molecules are encased in glass-like ice. As a student he built his own telescope.",
  data: [
    ["Born", "8 June 1942, Aigle, Switzerland"],
    ["Prize", "Nobel Prize in Chemistry 2017 (one third each with Frank and Henderson)"],
    ["Affiliation at the time", "University of Lausanne (Switzerland)"],
    ["Education", "EPFL (physics); University of Geneva (molecular biology); 1973 doctorate"],
    ["Career", "1978–87 European Molecular Biology Laboratory; from 1987 professor, University of Lausanne"],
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
      title: "A homemade telescope",
      body: "As a schoolboy he built a 15 cm telescope from a book’s instructions.",
    },
    {
      title: "A talk on rockets",
      body: "Giving a class talk on rockets, he felt he would become a scientist.",
    },
    {
      title: "Birds at dawn",
      body: "He rose at dawn to watch birds and dug soil to count earthworms.",
    },
  ],
  impact: {
    lead: "Cryo-electron microscopy became an essential tool for seeing life’s molecules. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Glass-like ice",
        value: "Early 1980s",
        note: "He froze water so fast that molecules were trapped in their natural shape.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
