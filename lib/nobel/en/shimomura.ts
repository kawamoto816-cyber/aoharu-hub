import type { NobelEn } from "./types";

// 下村脩の英語版。日本語のページ（laureates/shimomura.ts）の訳。新しい事実は足していない。

export const SHIMOMURA_EN: NobelEn = {
  tagline:
    "He found GFP, a protein that glows green, in a luminous jellyfish. GFP came to be used in research all over the world as a “tag” for seeing what happens inside living cells.",
  photoAlt: "Portrait of Osamu Shimomura in a suit and tie",
  photoCaption:
    "Osamu Shimomura (December 2008, at a press conference in Stockholm)",
  data: [
    ["Born", "27 August 1928, Fukuchiyama, Kyoto Prefecture"],
    ["Died", "19 October 2018, Nagasaki"],
    [
      "Prize",
      "Nobel Prize in Chemistry 2008 (shared with Chalfie and Tsien, one third each)",
    ],
    [
      "Affiliation at the time",
      "Marine Biological Laboratory, Woods Hole, and Boston University Medical School, USA",
    ],
    [
      "Where he studied",
      "Graduated from a pharmacy school in Nagasaki in 1951. Research student in the Hirata laboratory at Nagoya University from 1955. Doctorate from Nagoya University, 1960",
    ],
    [
      "Where he worked",
      "Princeton University (1960); associate professor at Nagoya University (1963); Marine Biological Laboratory, Woods Hole, from 1981 (retired 2001)",
    ],
    ["Jellyfish collected", "About 850,000 on 19 trips between 1961 and 1988"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "The jellyfish Aequorea victoria, which drifts in the sea off the west coast of the United States, has light organs and glows green. Why does it glow, and what substance produces the light? No one knew. In the summer of 1961 Shimomura went to Friday Harbor and began collecting and studying the jellyfish.",
    },
    {
      title: "How he thought about it",
      body: "The protein Shimomura extracted from the jellyfish’s light organs glowed blue, not green. Since the jellyfish glows green, another protein must be involved. He looked for it and found one. It did not glow on its own, but under ultraviolet light it glowed bright green. This was GFP, the green fluorescent protein. The Nobel Foundation gives 1962 as the year GFP was first observed.",
    },
    {
      title: "How it was confirmed",
      body: "Later, Chalfie showed that GFP can be used as a “glowing tag” inside living organisms; in an early experiment he coloured six cells in a roundworm. Tsien worked out how GFP glows and made it glow in colours other than green. By attaching GFP to a protein of interest, researchers can watch where that protein is in the cell and how it moves, while the cell is still alive.",
    },
  ],
  stories: [
    {
      title: "About 850,000 jellyfish on 19 trips",
      body: "According to his own autobiography, at Friday Harbor they collected and processed about 3,000 jellyfish a day. On 19 trips between 1961 and 1988 he collected about 850,000 Aequorea.",
      imageAlt:
        "A transparent jellyfish drifting in blue water, with thin tentacles trailing from the edge of its bell",
      imageCaption: "The jellyfish Aequorea victoria",
    },
    {
      title: "He was after the blue one",
      body: "What Shimomura first pursued was aequorin, the protein that glows blue. By February 1962 he had about 5 milligrams of nearly pure aequorin. GFP was a protein purified alongside it.",
    },
    {
      title: "Ten months on the sea-firefly",
      body: "In the Hirata laboratory at Nagoya University he worked on the light-emitting substance (luciferin) of the sea-firefly. By his own account, extracting, purifying and crystallizing it took ten months of hard work. Afterwards a letter of invitation arrived from Johnson at Princeton University, and he went to the United States in 1960.",
    },
    {
      title: "Colour-coding the brain",
      body: "As an experiment using GFP and its relatives, the Nobel Foundation describes nerve cells in a mouse brain colour-coded in many different colours, made by combining three fluorescent proteins (cyan, yellow and red).",
    },
  ],
  impact: {
    lead: "GFP spread as a research “tool.” The Nobel Foundation describes GFP as one of the most important tools in today’s life sciences.",
    items: [
      {
        label: "What became visible",
        value: "Events inside living cells",
        note: "The Nobel Foundation’s press release gives as examples the development of nerve cells in the brain and the spread of cancer cells. It says researchers can also follow how nerve cells are damaged in Alzheimer’s disease and how insulin-producing cells are formed in the pancreas.",
      },
      {
        label: "More colours",
        value: "Cyan, blue, yellow and others besides green",
        note: "The work of Tsien and others produced proteins that glow in colours other than green. With more colours, several events can be told apart at the same time.",
      },
    ],
    moneyNote:
      "We did not find any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
