import type { NobelEn } from "./types";

// フェリド・ムラドの英語版。日本語のページ（laureates/murad.ts）の訳。新しい事実は足していない。

export const MURAD_EN: NobelEn = {
  tagline:
    "A physician-scientist who found that the heart medicine nitroglycerin works by releasing nitric oxide. From middle school he wanted to be a doctor.",
  data: [
    ["Born", "14 September 1936, Whiting, Indiana, United States"],
    ["Died", "4 September 2023, Menlo Park, United States"],
    ["Prize", "Nobel Prize in Physiology or Medicine 1998 (one third each with Furchgott and Ignarro)"],
    ["Affiliation at the time", "University of Texas Medical School at Houston (United States)"],
    ["Education", "1958 DePauw University; 1965: medical degree and doctorate, Western Reserve University"],
    ["Career", "Massachusetts General Hospital; US National Institutes of Health; from 1970 University of Virginia; from 1981 Stanford University; from 1997 University of Texas at Houston"],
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
      title: "Three dreams in eighth grade",
      body: "In eighth grade his top three career picks were physician, teacher and pharmacist. He became a physician.",
    },
    {
      title: "Leading roles",
      body: "In his last year of high school he took the lead in several school operettas.",
    },
    {
      title: "Good at mental math",
      body: "As a teenager he memorized many customers’ orders and totaled their bills in his head.",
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
        label: "How nitroglycerin works",
        value: "1977",
        note: "He found that the heart medicine nitroglycerin releases nitric oxide.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
