import type { NobelEn } from "./types";

// フランソワ・ジャコブの英語版。日本語のページ（laureates/jacob.ts）の訳。新しい事実は足していない。

export const JACOB_EN: NobelEn = {
  tagline:
    "A French biologist who, together with Monod, showed that the information in genes is carried by a “messenger,” and worked out how genes are switched on and off.",
  data: [
    ["Born", "17 June 1920, Nancy, France"],
    ["Died", "19 April 2013"],
    ["Prize", "Nobel Prize in Physiology or Medicine 1965 (one third)"],
    ["Affiliation at the time", "Pasteur Institute (Paris, France)"],
    [
      "Education",
      "Medicine at the University of Paris; doctoral thesis in medicine, 1947; doctorate in science at the Sorbonne, 1954",
    ],
    [
      "Career",
      "1950: Pasteur Institute (under Lwoff); 1960: Head of the Department of Cell Genetics; 1964: Professor, Collège de France",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "The chemical processes that take place in a cell are determined by the genes in DNA. How, then, is the information in genes used to make proteins?",
    },
    {
      title: "How he thought about it",
      body: "Jacob and Monod showed that the information in genes is carried by a “messenger” and that proteins are then made. This messenger is now known to be RNA.",
    },
    {
      title: "How it was confirmed",
      body: "In the early 1960s Jacob and Monod worked out how genes are switched on and off, as a system that regulates itself. They put forward new concepts such as messenger RNA, regulator genes and the operon.",
    },
  ],
  stories: [
    {
      title: "Aiming to be a surgeon",
      body: "He first intended to become a surgeon and began studying medicine at the University of Paris.",
    },
    {
      title: "To Lwoff",
      body: "In 1950 he began research under Lwoff at the Pasteur Institute. He studied the genetic mechanisms of bacteria and of the viruses that infect bacteria (bacteriophages).",
    },
    {
      title: "A chair created for him",
      body: "In 1964 a chair of Cell Genetics was created for Jacob at the Collège de France. In 1970 he published The Logic of Life, a book on the history of life and heredity.",
    },
  ],
  impact: {
    lead: "He put forward a number of new concepts about how genes work. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "New concepts",
        value: "Messenger RNA; the operon",
        note: "Together with Monod, he put forward concepts such as messenger RNA, regulator genes and the operon.",
      },
      {
        label: "Regulation of genes",
        value: "Early 1960s",
        note: "He worked out how genes are switched on and off.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
