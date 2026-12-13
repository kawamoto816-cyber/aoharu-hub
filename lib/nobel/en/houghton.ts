import type { NobelEn } from "./types";

// マイケル・ホートンの英語版。日本語のページ（laureates/houghton.ts）の訳。新しい事実は足していない。

export const HOUGHTON_EN: NobelEn = {
  tagline:
    "A British-born scientist who isolated the genome of hepatitis C virus. At 17 he was inspired by reading about Pasteur.",
  data: [
    ["Born", "1949, United Kingdom"],
    ["Prize", "Nobel Prize in Physiology or Medicine 2020 (one third each with Alter and Rice)"],
    ["Affiliation at the time", "University of Alberta (Edmonton, Canada)"],
    ["Education", "1972 University of East Anglia (biological sciences); 1977 doctorate in biochemistry, King’s College London"],
    ["Career", "1977–82 a pharmaceutical research lab; 1982–2000 Chiron; from 2010 University of Alberta"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Some blood-borne hepatitis was caused neither by hepatitis A nor B. Long-lasting hepatitis can lead to cirrhosis and liver cancer.",
    },
    {
      title: "How he thought about it",
      body: "In the 1970s Alter showed an unknown agent was transmitted by transfusion. In 1989 Houghton’s team isolated the virus’s genome, naming it hepatitis C virus. In 1997 Rice’s team confirmed that the virus alone causes hepatitis.",
    },
    {
      title: "How it was confirmed",
      body: "The Nobel Foundation’s announcement says the discovery enabled highly sensitive blood tests that have essentially eliminated transfusion hepatitis in many parts of the world, and the disease can now be cured with drugs.",
    },
  ],
  stories: [
    {
      title: "Inspired by Pasteur",
      body: "At 17 he was inspired by reading about Pasteur, and watched early-Sunday TV programs about the DNA double helix.",
    },
    {
      title: "Cricket and squash",
      body: "At university he played on the cricket and squash teams.",
    },
  ],
  impact: {
    lead: "The discovery of hepatitis C virus has helped save many lives. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Hepatitis C virus",
        value: "1989",
        note: "He isolated the virus’s genome and named it hepatitis C virus.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
