import type { NobelEn } from "./types";

// 硤合憲三の英語版。日本語のページ（laureates/soai.ts）の訳。新しい事実は足していない。

export const SOAI_EN: NobelEn = {
  tagline:
    "A molecule, once formed, helps make more molecules of its own form. He discovered the “Soai reaction,” in which the slightest imbalance grows until almost only one form is left.",
  data: [
    ["Born", "1950, Hiroshima"],
    [
      "Prize",
      "Nobel Prize in Chemistry 2026 (shared with Kagan of France; the prize money of SEK 12 million divided equally)",
    ],
    [
      "Affiliation at the time",
      "Tokyo University of Science (professor emeritus)",
    ],
    [
      "University",
      "Graduated from the University of Tokyo. Doctorate from the University of Tokyo, 1979 (studied under Teruaki Mukaiyama)",
    ],
    [
      "Where he worked",
      "University of North Carolina, USA, 1979–1981. Tokyo University of Science: lecturer (1981), associate professor (1986), professor (1991), professor emeritus (2017)",
    ],
    [
      "Other honours",
      "Medal with Purple Ribbon (2012); Japan Academy Prize (2025)",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Some molecules come in two “mirror-image” forms that have the same shape but cannot be laid on top of each other, like a right and a left hand. In an ordinary chemical reaction the two forms are produced in equal numbers. Yet living things use only one. The amino acids that make up proteins are of just one of the two forms, and so are the sugars in DNA. Why did it come to be only one? In 1953 Frank in the United Kingdom showed in theory that it would be enough to have a mechanism in which “the reaction makes its own catalyst, increasing one form and suppressing the other.” But no such reaction had actually been found.",
    },
    {
      title: "How he thought about it",
      body: "In 1986 Kagan in France found that the imbalance in a catalyst and the imbalance in the molecules produced are sometimes not proportional (the non-linear effect). The product can have a larger imbalance than the catalyst. At the beginning of the 1990s Soai was comparing the “catalyst” and the “product” of a reaction in which this effect is strong, and he wondered: could there be a reaction in which the product itself is the catalyst? The molecule that is formed helps make molecules of its own form. That is “asymmetric autocatalysis.” Autocatalytic reactions were known, but none yet increased only one of the mirror-image forms.",
    },
    {
      title: "How it was confirmed",
      body: "In 1995 Soai and his colleagues published their first experiment. In a reaction using a molecule called 5-pyrimidyl alkanol, they started with one form in an excess of just 2% and increased it to an excess of 87%. In 2003 they demonstrated a more advanced reaction. A very slight initial imbalance spreads through the whole reaction, and in the end 99.99% of the product can be of one form. Which form increases is decided by chance. The mechanism Frank had shown in theory was realized as an actual chemical reaction.",
    },
  ],
  stories: [
    {
      title: "He heard the news while out shopping",
      body: "According to an article by the Royal Society of Chemistry, Soai heard the news of the prize while he was out shopping. He is reported to have said, in substance, that it was the most exciting day of his life and that he was very happy to share the prize with Professor Kagan.",
    },
    {
      title: "The name “Soai reaction”",
      body: "Tokyo University of Science’s announcement says that, while at the university, Soai was the first in the world to find “asymmetric autocatalysis,” in which the product itself acts as the catalyst that drives the same reaction, and that this reaction is known as the “Soai reaction.”",
    },
    {
      title: "Keys and keyholes",
      body: "The Nobel Foundation’s explanation compares mirror-image molecules to keys. The keys you ordered arrive as a pair of mirror images. Only one fits the keyhole. Molecules in the body are the same, which is why the technology to make only one form matters when making medicines.",
    },
    {
      title: "It began with Pasteur",
      body: "The Nobel Foundation’s explanation says research on mirror-image molecules began with Pasteur’s work on tartaric acid in the mid-1800s. In 1857 it was also found that bacteria ferment only one form of tartaric acid.",
      imageAlt: "Handwritten notes in French in brown ink on old paper",
      imageCaption:
        "Pasteur’s handwritten lecture notes (for lectures on crystal structure, tartaric acid and other topics)",
    },
  ],
  impact: {
    lead: "This research connects to the chemistry of making molecules of only one form and to research on the origin of life. Only published facts stated in the sources are listed here.",
    items: [
      {
        label: "How the imbalance grows",
        value: "2% → 87% (1995); 99.99% (2003)",
        note: "In the 1995 experiment, an excess of 2% of one form became an excess of 87%. In the 2003 reaction, 99.99% of the final product can be of one form, according to the Nobel Foundation’s explanation.",
      },
      {
        label: "Fields where it is used",
        value: "Medicines, fragrances, new materials, agricultural chemicals",
        note: "Reactions that make only one form are used in making medicines, flavour and fragrance ingredients, new materials and agricultural chemicals. The non-linear effect is used to tune reactions so as to obtain one form as pure as possible.",
      },
      {
        label: "Research on the origin of life",
        value: "A one-handed world can arise",
        note: "The Soai reaction showed that a state with only one form can arise from a chemical reaction. Researchers are aiming to make amino acids and sugars of only one form.",
      },
    ],
    moneyNote:
      "We did not find any source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published. The “weight of the prize money” is also not shown, because the Nobel Foundation’s table of prize amounts (converted to 2021 value) does not include 2026.",
  },
};
