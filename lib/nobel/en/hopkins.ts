import type { NobelEn } from "./types";

// フレデリック・ゴーランド・ホプキンズの英語版。日本語のページ（laureates/hopkins.ts）の訳。新しい事実は足していない。

export const HOPKINS_EN: NobelEn = {
  tagline:
    "He showed that the body does not grow on carbohydrates, proteins and fats alone, and that it needs “mysterious substances” of which only a tiny amount is enough. They were later called “vitamins.”",
  photoAlt: "Black-and-white portrait photograph of a bearded man",
  photoCaption: "Frederick Gowland Hopkins",
  data: [
    ["Born", "20 June 1861, Eastbourne, United Kingdom"],
    ["Died", "16 May 1947 (aged 86)"],
    [
      "Prize",
      "Nobel Prize in Physiology or Medicine 1929 (one half each with Eijkman)",
    ],
    ["Affiliation at the time", "University of Cambridge"],
    [
      "Education",
      "University of London (B.Sc.); medical school of Guy’s Hospital (medical degree 1894)",
    ],
    [
      "Career",
      "1898: moved to the University of Cambridge; 1914: Professor of Biochemistry, University of Cambridge",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "The body needs nutrients such as carbohydrates, proteins and fats. But there were signs that these alone are not enough and that other substances are needed too.",
    },
    {
      title: "How he thought about it",
      body: "Hopkins fed young rats on pure nutrients only. The rats stopped growing.",
    },
    {
      title: "How it was confirmed",
      body: "When a very small amount of milk was added, the rats began to grow again. Around 1910 he reported that still-unknown substances are needed for life in small amounts. These substances later came to be called “vitamins.”",
    },
  ],
  stories: [
    {
      title: "Starting work at 17",
      body: "He left school at 17 and worked, among other things, as a clerk in an insurance office. He then went back to study chemistry and also took a medical degree. As a child he observed seashore creatures under a microscope and wrote poetry.",
    },
    {
      title: "Building up the science of biochemistry",
      body: "When he was invited to the University of Cambridge in 1898, biochemistry (the chemistry inside living things) was not yet recognised as a separate science. Hopkins greatly built up the field.",
    },
    {
      title: "Research on amino acids and muscle",
      body: "He found a way to isolate tryptophan, one of the amino acids. He also studied the lactic acid formed when muscle works, laying the ground for the later research of Hill and Meyerhof. In 1921 he also isolated a substance called glutathione.",
    },
  ],
  impact: {
    lead: "Research on vitamins became a foundation for thinking about the relationship between food and health. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Report on vitamins",
        value: "Around 1910",
        note: "He reported that there are substances needed for life in small amounts.",
      },
      {
        label: "President of the Royal Society",
        value: "1930–1935",
        note: "He served as president of the British society of scientists.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
