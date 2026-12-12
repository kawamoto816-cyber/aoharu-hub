import type { NobelEn } from "./types";

// アーヴィング・ラングミュアの英語版。日本語のページ（laureates/langmuir.ts）の訳。新しい事実は足していない。

export const LANGMUIR_EN: NobelEn = {
  tagline:
    "He studied the layers one atom thick that form on the surfaces of things. He worked in a company research laboratory, and his work also led to the invention of the gas-filled lamp.",
  photoAlt: "Black-and-white portrait photograph of a man",
  photoCaption: "Irving Langmuir (1932)",
  data: [
    ["Born", "31 January 1881, Brooklyn, New York, United States"],
    ["Died", "16 August 1957"],
    ["Prize", "Nobel Prize in Chemistry 1932 (sole laureate)"],
    [
      "Affiliation at the time",
      "General Electric Company (research laboratory)",
    ],
    [
      "Education",
      "Columbia University (graduated 1903); University of Göttingen, Germany, under Nernst (doctorate 1906)",
    ],
    [
      "Career",
      "Taught chemistry at Stevens Institute of Technology; 1909: joined the research laboratory of the General Electric Company",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Chemical reactions often take place readily at surfaces where different things meet, such as a solid and a gas. Why is that?",
    },
    {
      title: "How he thought about it",
      body: "Langmuir examined lamps filled with thin hydrogen and found that a layer of hydrogen one atom thick forms on the inside of the lamp. He also studied films of oil floating on water, and worked out a theory of the films that form on surfaces.",
    },
    {
      title: "How it was confirmed",
      body: "In 1917 he put forward the idea that a surface is like a “chessboard,” in which each square can hold only one atom or molecule. Because of this, neighbouring atoms and molecules react with each other more readily.",
    },
  ],
  stories: [
    {
      title: "In a company laboratory",
      body: "From 1909 he worked in the research laboratory of the General Electric Company. Research on the gas around the filament of a lamp led to the invention of the gas-filled incandescent lamp, and to the discovery of hydrogen in the form of single atoms (atomic hydrogen).",
    },
    {
      title: "Mountains, skiing and the sky",
      body: "His hobbies were mountaineering, skiing and flying aeroplanes. Above all, he loved to understand the workings of nature around him.",
    },
    {
      title: "Ideas on the chemical bond",
      body: "He also worked hard to develop Lewis’s idea that atoms bond by sharing electrons.",
    },
  ],
  impact: {
    lead: "Research on surface chemistry led to the development of many technologies, beginning with the lamp. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Theory of surfaces",
        value: "1917",
        note: "He thought of a surface as something like a chessboard.",
      },
      {
        label: "Research in a company laboratory",
        value: "From 1909",
        note: "He continued his research in the laboratory of the General Electric Company.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
