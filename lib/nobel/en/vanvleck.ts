import type { NobelEn } from "./types";

// ジョン・ヴァン・ヴレックの英語版。日本語のページ（laureates/vanvleck.ts）の訳。新しい事実は足していない。

export const VANVLECK_EN: NobelEn = {
  tagline:
    "He showed by theory how other atoms placed in a crystal are acted on by the surrounding electric forces, and how tiny magnets form inside crystals.",
  data: [
    ["Born", "13 March 1899, Middletown, Connecticut, United States"],
    ["Died", "27 October 1980, Cambridge, Massachusetts, United States"],
    [
      "Prize",
      "Nobel Prize in Physics 1977 (one third each with Anderson and Mott)",
    ],
    ["Affiliation at the time", "Harvard University (United States)"],
    [
      "Education",
      "1920: graduated from the University of Wisconsin; 1922: doctorate, Harvard University",
    ],
    [
      "Career",
      "1923–28: University of Minnesota; 1928–34: University of Wisconsin; 1934–69: Harvard University",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "The electrical and magnetic properties of a material depend on how the electrons around atomic nuclei move. When other atoms are put into a crystal, its properties can change. Why is that?",
    },
    {
      title: "How he thought about it",
      body: "In the 1930s Van Vleck developed a theory of how the electric forces inside a crystal (the crystal field) act on atoms that have entered it, and how those atoms bond with neighbouring atoms through electrons.",
    },
    {
      title: "How it was confirmed",
      body: "He also showed that interactions between electrons create tiny magnets (magnetic moments) here and there inside the crystal.",
    },
  ],
  stories: [
    {
      title: "Growing up in a university town",
      body: "When he was seven his father took a post at the University of Wisconsin, and he grew up in Madison.",
    },
    {
      title: "Never a professor?",
      body: "As a child he was determined never to become a university professor. But he later gave up that resolve and taught at universities for many years.",
    },
    {
      title: "Studying at Harvard",
      body: "At Harvard University he studied under Bridgman and Kemble. He wrote his doctoral thesis under Kemble.",
    },
  ],
  impact: {
    lead: "His research on electrons and magnetism in crystals deepened understanding of the magnetic properties of materials. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Crystal field theory",
        value: "1930s",
        note: "He developed a theory of how the electric forces in a crystal act on atoms that have entered it.",
      },
      {
        label: "President of the American Physical Society",
        value: "1952",
        note: "He served as President of the American Physical Society.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
