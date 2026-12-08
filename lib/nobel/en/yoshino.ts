import type { NobelEn } from "./types";

// 吉野彰の英語版。日本語のページ（laureates/yoshino.ts）の訳。新しい事実は足していない。

export const YOSHINO_EN: NobelEn = {
  tagline:
    "Lithium-ion batteries power smartphones, laptops and electric cars. He turned them into a durable form that can be recharged again and again, and made them ready for the market.",
  data: [
    ["Born", "30 January 1948, Suita, Japan"],
    [
      "Prize",
      "Nobel Prize in Chemistry 2019 (shared with Goodenough and Whittingham, one third each)",
    ],
    ["Affiliation at the time", "Asahi Kasei Corporation and Meijo University"],
    [
      "University",
      "Studied engineering at Kyoto University. Doctorate from Osaka University, 2005",
    ],
    [
      "Where he worked",
      "Joined Asahi Kasei in 1972. Has led his own laboratory at Asahi Kasei since 2005. Professor at Meijo University since 2017",
    ],
    [
      "The battery he made",
      "1985: the first commercially viable lithium-ion battery",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "People wanted a battery that could be recharged again and again and was light and powerful. Around the time of the oil crisis in the 1970s, Whittingham created the basis of a new battery using lithium. It gave a little over 2 volts. But the metallic lithium used in the negative electrode is highly reactive; the battery was prone to exploding and could not be used as it was. In 1980 Goodenough showed that using cobalt oxide in the positive electrode could give as much as 4 volts. What remained was the question of the negative electrode.",
    },
    {
      title: "How he thought about it",
      body: "Yoshino was a researcher at a company, Asahi Kasei. Building on Goodenough’s positive electrode, he used petroleum coke, a carbon material, in the negative electrode in place of highly reactive metallic lithium. Lithium ions move back and forth between the positive and negative electrodes to store and release electricity. There is no need to use highly reactive metallic lithium in the negative electrode.",
    },
    {
      title: "How it was confirmed",
      body: "In 1985 Yoshino made the first commercially viable lithium-ion battery. It was light and durable and could be charged hundreds of times before its performance fell. Lithium-ion batteries went on sale in 1991 and are now used in everything from mobile phones to laptops and electric cars.",
    },
  ],
  stories: [
    {
      title: "A relay of three",
      body: "The lithium-ion battery was not one person’s invention. Whittingham laid the foundation, Goodenough found a powerful positive electrode, and Yoshino finished it into a battery the world could use. The three received one third of the Nobel Prize each.",
      imageAlt:
        "A metal can, a rolled-up sheet that goes inside it and a round cap, with a small coin behind them",
      imageCaption:
        "A cylindrical lithium-ion battery before it is sealed. The rolled sheets go into the metal can (the coin behind is for scale)",
    },
    {
      title: "As a company researcher",
      body: "Yoshino graduated from Kyoto University and joined Asahi Kasei in 1972. He has worked as a company researcher ever since. He received his doctorate in 2005.",
    },
    {
      title: "Storing electricity",
      body: "The Nobel Foundation explains that lithium-ion batteries can also store electricity generated from solar and wind power. It also writes that this makes a society that does not depend on fossil fuels possible.",
    },
  ],
  impact: {
    lead: "Lithium-ion batteries have greatly changed our lives. The Nobel Foundation lists where they are used.",
    items: [
      {
        label: "Where they are used",
        value: "Mobile phones, laptops, electric cars",
        note: "Lithium-ion batteries went on sale in 1991 and are now used in everything from mobile phones to laptops and electric cars.",
      },
      {
        label: "Energy",
        value: "Can store electricity from solar and wind power",
        note: "They can store electricity generated from solar and wind power, and are described as making possible a society that does not depend on fossil fuels.",
      },
    ],
    moneyNote:
      "The Nobel Foundation pages we read did not give monetary figures such as the size of the lithium-ion battery market. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
