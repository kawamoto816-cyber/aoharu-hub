import type { NobelEn } from "./types";

// ルイス・イグナロの英語版。日本語のページ（laureates/ignarro.ts）の訳。新しい事実は足していない。

export const IGNARRO_EN: NobelEn = {
  tagline:
    "A pharmacologist who showed that the substance relaxing blood vessels is nitric oxide. At eight he got a chemistry set and did many experiments.",
  data: [
    ["Born", "31 May 1941, Brooklyn, New York, United States"],
    ["Prize", "Nobel Prize in Physiology or Medicine 1998 (one third each with Furchgott and Murad)"],
    ["Affiliation at the time", "University of California School of Medicine, Los Angeles (United States)"],
    ["Education", "1962 Columbia University (chemistry and pharmacy); doctorate, University of Minnesota"],
    ["Career", "US National Institutes of Health; from 1968 a pharmaceutical company; from 1973 Tulane University; from 1985 UCLA"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Blood vessels relax and tighten to control blood flow. In 1980 Furchgott found that vessels relax only when the cells lining their inside are present. He thought those cells release something.",
    },
    {
      title: "How he thought about it",
      body: "In 1986 Furchgott and Ignarro showed that this “something” is a gas, nitric oxide. In 1977 Murad had found that the heart medicine nitroglycerin releases nitric oxide. A gas carrying signals from cell to cell was an entirely new principle.",
    },
    {
      title: "How it was confirmed",
      body: "The Nobel Foundation’s announcement says the discovery led to new heart and blood-vessel drugs, inhaled nitric oxide to lower lung blood pressure in infants, and diagnosis of asthma.",
    },
  ],
  stories: [
    {
      title: "Sand castles",
      body: "As a child he built castles from wet sand at the beach.",
    },
    {
      title: "A chemistry set at eight",
      body: "At eight he got a chemistry set and did dozens of experiments.",
    },
    {
      title: "Taking things apart",
      body: "He loved taking things apart and putting them back together.",
    },
  ],
  impact: {
    lead: "The nitric oxide discovery advanced understanding and treatment of heart and blood-vessel disease. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Nitric oxide signal",
        value: "1986",
        note: "The substance that relaxes blood vessels was found to be the gas nitric oxide.",
      },
      {
        label: "UCLA",
        value: "From 1985",
        note: "He continued his research at UCLA.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
