import type { NobelEn } from "./types";

// ジョージ・スネルの英語版。日本語のページ（laureates/snell.ts）の訳。新しい事実は足していない。

export const SNELL_EN: NobelEn = {
  tagline:
    "Using very similar mice, he showed that transplanted cells are driven out of the body because of “markers” on the cell surface.",
  data: [
    ["Born", "19 December 1903, Bradford, Massachusetts, United States"],
    ["Died", "6 June 1996, Bar Harbor, Maine, United States"],
    [
      "Prize",
      "Nobel Prize in Physiology or Medicine 1980 (one third each with Dausset and Benacerraf)",
    ],
    ["Affiliation at the time", "Jackson Laboratory (Bar Harbor, Maine, United States)"],
    [
      "Education",
      "1922: entered Dartmouth College; graduate school at Harvard University (research on mouse genetics under Castle)",
    ],
    ["Career", "Research under Muller at the University of Texas; from 1935: Jackson Laboratory"],
  ],
  steps: [
    { title: "What was unknown", body: "Skin or organs transplanted from another person can be driven out of the body (rejected). Exactly how the body tells its own cells from foreign ones was not known." },
    {
      title: "How he thought about it",
      body: "Snell studied transplants using mice whose genetic makeup was extremely similar. In 1951 he showed that rejection is determined by a group of genes at a particular place on a chromosome.",
    },
    { title: "How it was confirmed", body: "On the surface of cells there are “markers” (histocompatibility antigens) determined by genes. In humans they are called HLA. In kidney transplants, checking the types of the donor and the recipient raises the chance of success." },
  ],
  stories: [
    {
      title: "Books on astronomy and physics",
      body: "As a child his favorite subjects were science and mathematics. He read books on astronomy and physics.",
    },
    {
      title: "A genetics class set his path",
      body: "At Dartmouth College he took Professor Gerould’s genetics course, and it led him to choose the path of a researcher.",
    },
    {
      title: "Skiing and tennis",
      body: "He learned to ski at Dartmouth College. His two favorite sports were skiing and tennis.",
    },
  ],
  impact: {
    lead: "Finding the markers on the cell surface gave rise to the idea of matching types in transplants. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Genes that determine rejection",
        value: "1951",
        note: "He showed that rejection of transplanted cells is determined by a group of genes at a particular place on a chromosome.",
      },
      {
        label: "Jackson Laboratory",
        value: "From 1935",
        note: "He joined the Jackson Laboratory when it had a staff of seven and continued his research there.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
