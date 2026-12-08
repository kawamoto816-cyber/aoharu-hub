import type { NobelEn } from "./types";

// 利根川進の英語版。日本語のページ（laureates/tonegawa.ts）の訳。新しい事実は足していない。

export const TONEGAWA_EN: NobelEn = {
  tagline:
    "How can the body make hundreds of millions of kinds of antibodies from a limited number of genes? He showed that the answer is the rearrangement of gene segments. He later turned to the study of memory.",
  data: [
    ["Born", "5 September 1939, Nagoya"],
    ["Died", "11 July 2026 (aged 86)"],
    ["Prize", "Nobel Prize in Physiology or Medicine 1987 (sole laureate)"],
    [
      "Affiliation at the time",
      "Massachusetts Institute of Technology (MIT), USA",
    ],
    [
      "Where he worked",
      "Member of the Basel Institute for Immunology, Switzerland (1971); professor in the Department of Biology, MIT (1981)",
    ],
    ["Paper reporting the discovery", "1976"],
    [
      "Later",
      "Moved on to research on memory and learning and directed a research institute at MIT. Director of the RIKEN Brain Science Institute, 2009–2017",
    ],
    [
      "Other honours",
      "Person of Cultural Merit (1983); Order of Culture (1984); Lasker Award for basic medical research (1987), among others",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Antibodies, which attach to invading bacteria and viruses and help destroy them, come in hundreds of millions of kinds. Yet humans have far fewer genes than that. How so many kinds of antibodies could be made from so few genes was a mystery.",
    },
    {
      title: "How he thought about it",
      body: "Tonegawa investigated whether antibody genes, instead of being fixed as single units from the start, are split into several segments that are rearranged as the cell matures.",
    },
    {
      title: "How it was confirmed",
      body: "In his 1976 research he showed that antibody genes are arranged differently in cells from mouse embryos and in cells that have begun to make antibodies. As antibody-producing cells (B cells) mature, they pick a few segments at a time and combine them, so a small number of genes yields an enormous number of combinations. The Nobel Foundation stated that this also helps in understanding vaccines, organ transplantation and autoimmune diseases.",
    },
  ],
  stories: [
    {
      title: "Like assembling cars",
      body: "According to the Nobel Foundation’s explanation, Tonegawa compared the mechanism to a car company that builds different models from combinations of the same parts. Even with few parts, the number of combinations makes the variety almost limitless.",
    },
    {
      title: "Not in Japan, but at laboratories overseas",
      body: "He did the prize-winning research while at the Basel Institute for Immunology in Switzerland, and his affiliation at the time of the prize was MIT in the United States. Some Japanese laureates did their work abroad.",
    },
    {
      title: "From immunity to the brain",
      body: "After the prize, Tonegawa moved on to research on how memory and learning work. RIKEN describes him as having pioneered research on engrams, the groups of nerve cells that hold a memory. He directed the RIKEN Brain Science Institute for a little over eight years from 2009.",
    },
  ],
  impact: {
    lead: "Understanding how antibodies are made became a foundation of research on immunity. Today, biopharmaceuticals such as “antibody drugs,” which use antibodies themselves as medicines, are widely used. (Tonegawa’s discovery did not directly create these drugs.)",
    items: [
      {
        label: "Among the world’s best-selling medicines",
        value: "45 of the top 100 were biopharmaceuticals (2019)",
        note: "This is the breakdown of the world’s top 100 medicines by sales in 2019, from material published by Japan’s Ministry of Health, Labour and Welfare. Biopharmaceuticals include antibody drugs. The number or value of antibody drugs alone could not be read from this material.",
      },
    ],
    moneyNote:
      "We did not find any official source that puts a monetary figure on the economic effect of Tonegawa’s discovery itself. Aoharu Learn does not invent figures; it lists only published numbers. No portrait is shown because we could not find one whose origin could be confirmed.",
  },
};
