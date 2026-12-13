import type { NobelEn } from "./types";

// E・ドナル・トーマスの英語版。日本語のページ（laureates/edthomas.ts）の訳。新しい事実は足していない。

export const EDTHOMAS_EN: NobelEn = {
  tagline:
    "A physician who developed bone marrow transplantation, moving blood-making marrow cells from another person, and changed the treatment of leukemia and other diseases.",
  data: [
    ["Born", "15 March 1920, Mart, Texas, United States"],
    ["Died", "20 October 2012, Seattle, Washington, United States"],
    ["Prize", "Nobel Prize in Physiology or Medicine 1990 (one half each with Murray)"],
    ["Affiliation at the time", "Fred Hutchinson Cancer Research Center (Seattle, United States)"],
    ["Education", "1941 and 1943: University of Texas at Austin (chemistry and chemical engineering); 1946: Harvard Medical School"],
    ["Career", "From 1955: a hospital in Cooperstown, New York; from 1963: Seattle; from 1975: Fred Hutchinson Cancer Research Center"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "If an organ such as a kidney stops working, a person cannot live normally. But even if another person’s organ is transplanted, the body’s immune system drives it out as “foreign,” so transplants were thought to be very difficult.",
    },
    {
      title: "How he thought about it",
      body: "Blood cells are made in the marrow deep inside bones. From the mid-1950s Thomas developed a method of destroying diseased marrow with radiation and medicines, then giving another person’s marrow cells through a vein so the body can make new blood. He also found ways to suppress the reaction in which the transplanted cells attack the body.",
    },
    {
      title: "How it was confirmed",
      body: "The Nobel Foundation’s announcement says that by the time of the prize about 80 percent of kidney transplants were successful, and that bone marrow transplants could cure diseases such as leukemia.",
    },
  ],
  stories: [
    {
      title: "A class of fifteen",
      body: "His high school class had about 15 students, and he was not an outstanding student. He entered the University of Texas in 1937 and came to love chemistry and chemical engineering.",
    },
    {
      title: "His first laboratory",
      body: "In medical school he became interested in bone marrow and leukemia, and Dr. Farber gave him his first laboratory.",
    },
    {
      title: "Cold winters helped",
      body: "In 1955 he began research on marrow transplants in Cooperstown. He said the long, cold winters and having no commute helped the work.",
    },
  ],
  impact: {
    lead: "Organ and bone marrow transplants became treatments that save many lives. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Bone marrow transplants",
        value: "From the mid-1950s",
        note: "He made it possible to give another person’s marrow cells through a vein so the body can make new blood.",
      },
      {
        label: "Diseases that can be cured",
        value: "Leukemia and more",
        note: "The Nobel Foundation’s announcement says bone marrow transplants can cure leukemia, aplastic anemia and other diseases.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
