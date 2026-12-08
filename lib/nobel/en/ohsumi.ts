import type { NobelEn } from "./types";

// 大隅良典の英語版。日本語のページ（laureates/ohsumi.ts）の訳。新しい事実は足していない。

export const OHSUMI_EN: NobelEn = {
  tagline:
    "In “autophagy,” a cell breaks down its own contents and reuses them as material. He was the first to capture it under the microscope, in yeast, and he identified the genes involved.",
  data: [
    ["Born", "9 February 1945, Fukuoka"],
    ["Prize", "Nobel Prize in Physiology or Medicine 2016 (sole laureate)"],
    ["Affiliation at the time", "Tokyo Institute of Technology"],
    ["University", "Studied at the University of Tokyo. Doctorate in 1974"],
    [
      "Where he worked",
      "Several years at Rockefeller University, USA. Returned to the University of Tokyo and set up his own laboratory in 1988. National Institute for Basic Biology, Okazaki (1996). Tokyo Institute of Technology from 2009",
    ],
    [
      "Other honours",
      "Japan Academy Prize (2006); Kyoto Prize (2012); Canada Gairdner International Award and Person of Cultural Merit (2015), among others",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "“Autophagy” means “self” (auto) “eating” (phagy). It is the process by which a cell breaks down its own proteins and other contents back into amino acids, and it has been called the cell’s “recycling system.” The Belgian biochemist de Duve gave it its name, and it had been known for more than half a century. But for decades almost nothing was understood about how it works.",
    },
    {
      title: "How he thought about it",
      body: "In 1988 Ohsumi set up his own laboratory for the first time, at the University of Tokyo, and began studying the “vacuole” of yeast. At the time the vacuole was thought of as little more than the cell’s “garbage dump,” and no one paid attention to it. Ohsumi took yeast lacking the enzymes that break things down, starved them of nutrients and looked at them under the microscope. Inside the vacuole, small particles were moving about vigorously. Parts of the cytoplasm were being wrapped in membrane and carried into the vacuole one after another. In 1992 Ohsumi observed autophagy in yeast under the light microscope for the first time.",
    },
    {
      title: "How it was confirmed",
      body: "From the following year, 1993, Ohsumi and his colleagues identified the genes involved by searching for yeast in which autophagy does not occur. They found 14 main genes, called “ATG genes.” Later research put the total at 18. These genes are known to exist not only in yeast but also in human and plant cells.",
    },
  ],
  stories: [
    {
      title: "Because no one was paying attention",
      body: "Why did he choose the vacuole? According to an article by Tokyo Institute of Technology, the reason was that “no one was paying attention to it yet.” In plants the vacuole takes up about 90% of the whole cell, yet in the 1980s it was thought of as little more than a “garbage dump.”",
    },
    {
      title: "He kept watching for hours",
      body: "Ohsumi is said to have watched the particles moving about inside the vacuole for hours. The vacuole was a small organelle that could be seen with a light microscope.",
      imageAlt:
        "Several round cells on a grey background; some have a smaller cell attached to the parent cell",
      imageCaption: "Yeast (budding yeast) cells seen under a microscope",
    },
    {
      title: "We make more protein each day than we eat",
      body: "We take in about 70–80 g of protein a day from food. The amount of protein made in the body each day is far larger (about 200 g according to the Tokyo Institute of Technology article, and about 300 g according to Ohsumi’s press conference). The difference is covered by amino acids recycled by breaking down proteins inside the body.",
    },
    {
      title: "Mutants found by a student",
      body: "At his press conference Ohsumi said that a master’s student found many “yeast that cannot do autophagy” in a short time. This revealed, for the first time, the group of genes needed for autophagy.",
    },
  ],
  impact: {
    lead: "Autophagy offers clues to understanding how diseases work. The Nobel Foundation explains that Ohsumi’s discoveries laid the foundation for understanding how cells cope with starvation and infection.",
    items: [
      {
        label: "Understanding disease",
        value: "Inherited diseases, neurological diseases, cancer",
        note: "The Nobel Foundation explains that Ohsumi’s discoveries help in understanding the causes of certain inherited diseases, neurological diseases and cancer.",
      },
      {
        label: "Roles in the body",
        value: "Coping with starvation; cleaning the cell",
        note: "Tokyo Institute of Technology says it has become clear that autophagy is involved not only in adapting to starvation but also in suppressing cancer cells and ageing, removing pathogens and keeping the inside of the cell clean. A connection with Parkinson’s disease and other conditions has also been suggested.",
      },
    ],
    moneyNote:
      "We did not find any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
