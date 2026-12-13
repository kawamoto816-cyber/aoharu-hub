import type { NobelEn } from "./types";

// ハーベイ・オルターの英語版。日本語のページ（laureates/halter.ts）の訳。新しい事実は足していない。

export const HALTER_EN: NobelEn = {
  tagline:
    "An American physician-scientist who showed that some transfusion hepatitis was neither type A nor B. As a child he loved buying comic books.",
  data: [
    ["Born", "12 September 1935, New York, United States"],
    ["Prize", "Nobel Prize in Physiology or Medicine 2020 (one third each with Houghton and Rice)"],
    ["Affiliation at the time", "National Institutes of Health (Bethesda, United States)"],
    ["Education", "University of Rochester; University of Rochester Medical School"],
    ["Career", "From 1961 National Institutes of Health; from 1969 its transfusion-medicine department"],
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
      title: "Pink balls",
      body: "He collected pink rubber balls and enjoyed buying comic books at the candy store.",
    },
    {
      title: "Wanting to be a butcher",
      body: "As a child, fascinated by how butchers trimmed meat, he briefly wanted to be a butcher.",
    },
  ],
  impact: {
    lead: "The discovery of hepatitis C virus has helped save many lives. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "An unknown agent",
        value: "1970s",
        note: "He showed an unknown agent was transmitted by transfusion.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
