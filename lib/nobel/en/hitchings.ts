import type { NobelEn } from "./types";

// ジョージ・ヒッチングスの英語版。日本語のページ（laureates/hitchings.ts）の訳。新しい事実は足していない。

export const HITCHINGS_EN: NobelEn = {
  tagline:
    "Together with Elion, he created a way of making medicines that target only diseased cells. At his high school graduation he gave a speech about Pasteur.",
  data: [
    ["Born", "18 April 1905, Hoquiam, Washington, United States"],
    ["Died", "27 February 1998, Chapel Hill, North Carolina, United States"],
    ["Prize", "Nobel Prize in Physiology or Medicine 1988 (one third each with Black and Elion)"],
    ["Affiliation at the time", "Wellcome Research Laboratories (North Carolina, United States)"],
    ["Education", "1927: University of Washington (chemistry); 1928: master’s; 1933: doctorate, Harvard University"],
    ["Career", "From 1942: head of biochemistry at the Wellcome Research Laboratories; 1967: vice president for research"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Until then, many medicines were made by slightly changing substances found in nature. Could medicines instead be designed from knowledge of how the body’s cells work and how diseased cells differ from normal ones?",
    },
    {
      title: "How they thought about it",
      body: "From around 1945, Elion and Hitchings focused on how normal cells and cancer cells, bacteria, viruses and others differ in how they make the building blocks of DNA (nucleic acids). Aiming at those differences, they designed medicines that stop only the diseased cells.",
    },
    {
      title: "How it was confirmed",
      body: "This led to medicines for leukemia (1950–51), malaria (1950), suppressing rejection in transplants (1957), gout (1963), bacterial infections (1956), herpes virus infections (1977) and more.",
    },
  ],
  stories: [
    {
      title: "Speaking about Pasteur at graduation",
      body: "In his high school graduation speech he talked about the life of Pasteur, known for his research on germs.",
    },
    {
      title: "Friends of many kinds",
      body: "His Seattle high school had students from many cultures, and he learned to get along easily with everyone.",
    },
    {
      title: "At a seaside laboratory",
      body: "In summer 1927 he did research for his master’s degree at a seaside biological station.",
    },
  ],
  impact: {
    lead: "Designing medicines from knowledge of how the body works greatly changed the treatment of many diseases. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Medicines aimed at diseased cells",
        value: "From the 1950s",
        note: "He created a way to make medicines based on the differences between normal and diseased cells.",
      },
      {
        label: "Wellcome Research Laboratories",
        value: "From 1942",
        note: "As head of biochemistry, he led research together with Elion.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
