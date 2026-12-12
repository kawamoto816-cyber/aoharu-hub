import type { NobelEn } from "./types";

// カール・ボッシュの英語版。日本語のページ（laureates/bosch.ts）の訳。新しい事実は足していない。

export const BOSCH_EN: NobelEn = {
  tagline:
    "He made the method of producing ammonia from the nitrogen in the air usable in large factories. Fertiliser could then be made in large quantities, supporting the world’s agriculture.",
  photoAlt: "Black-and-white portrait photograph of a man",
  photoCaption: "Carl Bosch (around 1929)",
  data: [
    ["Born", "27 August 1874, Cologne, Germany"],
    ["Died", "26 April 1940"],
    ["Prize", "Nobel Prize in Chemistry 1931 (one half each with Bergius)"],
    ["Affiliation at the time", "University of Heidelberg; I.G. Farbenindustrie"],
    [
      "Education",
      "Metallurgy and mechanical engineering at the technical university in Berlin; chemistry at the University of Leipzig (graduated 1898)",
    ],
    [
      "Career",
      "1899: chemist at BASF; 1919: head of BASF; 1935: chairman of I.G. Farbenindustrie",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Haber had found a way to make ammonia from the nitrogen in the air and hydrogen. Ammonia is the basis of fertiliser. But turning a laboratory method into one that works in a large factory was very difficult.",
    },
    {
      title: "How he thought about it",
      body: "Making nitrogen and hydrogen react requires high pressure and high temperature. Bosch built equipment that could withstand them by using several kinds of steel with different resistance to pressure and heat. He also found a way to replace the expensive catalyst with pure iron to which other substances were added.",
    },
    {
      title: "How it was confirmed",
      body: "In 1913 a nitrogen plant opened at Oppau, and in 1917 the even larger plant at Leuna opened. The method of making nitrogen fertiliser in factories was established, and agricultural fertiliser could be supplied to almost every country.",
    },
  ],
  stories: [
    {
      title: "At home in both machinery and chemistry",
      body: "He first studied metallurgy and mechanical engineering in Berlin, and then chemistry in Leipzig.",
    },
    {
      title: "From indigo to ammonia",
      body: "He joined BASF in 1899 and first took part in work on making the blue dye indigo synthetically. He then took up research on using the nitrogen in the air.",
    },
    {
      title: "Spreading to other industries",
      body: "High-pressure methods were also used in other chemical industries. At the Leuna plant, the synthesis of methanol and the hydrogenation of oil also came to be carried out.",
    },
  ],
  impact: {
    lead: "High-pressure chemistry became the basis for making fertiliser and many other products in factories. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Nitrogen plant at Oppau",
        value: "1913",
        note: "Ammonia began to be made in a large factory.",
      },
      {
        label: "Leuna plant",
        value: "1917",
        note: "An even larger plant. It also carried out the synthesis of methanol and more.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
