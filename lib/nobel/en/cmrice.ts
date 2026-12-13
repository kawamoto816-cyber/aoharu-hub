import type { NobelEn } from "./types";

// チャールズ・ライスの英語版。日本語のページ（laureates/cmrice.ts）の訳。新しい事実は足していない。

export const CMRICE_EN: NobelEn = {
  tagline:
    "An American scientist who confirmed that hepatitis C virus alone causes hepatitis. As a student he was amazed watching sea-urchin eggs develop.",
  data: [
    ["Born", "25 August 1952, Sacramento, California, United States"],
    ["Prize", "Nobel Prize in Physiology or Medicine 2020 (one third each with Alter and Houghton)"],
    ["Affiliation at the time", "Rockefeller University (United States)"],
    ["Education", "1974 UC Davis (zoology); 1981 doctorate, California Institute of Technology"],
    ["Career", "From 1986 Washington University School of Medicine, St. Louis; from 2001 Rockefeller University"],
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
      title: "A biology exam",
      body: "A take-home biology exam in his first year at university made him want to dig deeper into biology.",
    },
    {
      title: "A summer at 21",
      body: "He turned 21 during a summer course at a marine biology laboratory.",
    },
    {
      title: "Sea-urchin eggs",
      body: "Watching purple sea-urchin embryos develop under a microscope, he found it “amazing.”",
    },
  ],
  impact: {
    lead: "The discovery of hepatitis C virus has helped save many lives. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Virus alone causes hepatitis",
        value: "1997",
        note: "He confirmed hepatitis C virus alone causes hepatitis.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
