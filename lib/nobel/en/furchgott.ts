import type { NobelEn } from "./types";

// ロバート・ファーチゴットの英語版。日本語のページ（laureates/furchgott.ts）の訳。新しい事実は足していない。

export const FURCHGOTT_EN: NobelEn = {
  tagline:
    "A pharmacologist who found that the cells lining blood vessels send a signal that relaxes them. As a child he loved collecting shells and watching birds.",
  data: [
    ["Born", "4 June 1916, Charleston, South Carolina, United States"],
    ["Died", "19 May 2009, Seattle, Washington, United States"],
    ["Prize", "Nobel Prize in Physiology or Medicine 1998 (one third each with Ignarro and Murad)"],
    ["Affiliation at the time", "SUNY Health Science Center (Brooklyn, New York)"],
    ["Education", "University of North Carolina at Chapel Hill (chemistry); 1940: doctorate, Northwestern University"],
    ["Career", "Cornell University; from 1949 Washington University (St. Louis); from 1956 SUNY Brooklyn"],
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
      title: "Shells and birds",
      body: "Growing up in Charleston he was an avid shell collector and bird watcher.",
    },
    {
      title: "Red blood cells on glass",
      body: "He noticed red blood cells change shape on a glass slide and traced it to a substance that stuck to the glass.",
    },
    {
      title: "Sunlight through a window",
      body: "By chance he noticed his blood-vessel strips relaxed when sunlight through a window reached them.",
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
        label: "The role of the lining cells",
        value: "1980",
        note: "He found vessels relax only when the lining cells are present.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
