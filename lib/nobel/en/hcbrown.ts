import type { NobelEn } from "./types";

// ハーバート・ブラウンの英語版。日本語のページ（laureates/hcbrown.ts）の訳。新しい事実は足していない。

export const HCBROWN_EN: NobelEn = {
  tagline:
    "A chemist who created methods for making many kinds of carbon compounds using compounds that contain boron. They are used in making medicines and other things.",
  data: [
    [
      "Born",
      "22 May 1912, London, United Kingdom (later grew up in Chicago, United States)",
    ],
    ["Died", "19 December 2004, Lafayette, Indiana, United States"],
    ["Prize", "Nobel Prize in Chemistry 1979 (one half each with Wittig)"],
    ["Affiliation at the time", "Purdue University (United States)"],
    [
      "Education",
      "1935: graduated from Wright Junior College; 1936: graduated from the University of Chicago; 1938: doctorate, University of Chicago",
    ],
    [
      "Career",
      "1939: research assistant to Schlesinger at the University of Chicago; then Wayne University; from 1947: professor at Purdue University",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "In chemical reactions, molecules become new compounds. So even compounds not found in nature can be made in the laboratory. How, then, can the carbon compounds one wants be made well?",
    },
    {
      title: "How he thought about it",
      body: "In the late 1950s Brown created a method of reacting compounds that contain boron with carbon compounds to make other carbon compounds.",
    },
    {
      title: "How it was confirmed",
      body: "With this method, many kinds of carbon compounds could be made. The reaction is used in making medicines and other things.",
    },
  ],
  stories: [
    {
      title: "A child who loved books",
      body: "He did well at school and skipped grades several times. He loved reading.",
    },
    {
      title: "The humor column of the school newspaper",
      body: "In high school he was in charge of the newspaper’s humor column and won a national prize.",
    },
    {
      title: "From electrical engineering to chemistry",
      body: "At first he was thinking of electrical engineering, but at junior college he became absorbed in chemistry. His interest in boron began with a book about compounds of boron and hydrogen.",
    },
  ],
  impact: {
    lead: "Reactions using boron greatly advanced organic synthesis for making medicines and other things. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Reactions using boron",
        value: "Late 1950s",
        note: "He created methods for making many kinds of carbon compounds with compounds containing boron.",
      },
      {
        label: "Purdue University",
        value: "From 1947",
        note: "He served as a professor of inorganic chemistry at Purdue University.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
