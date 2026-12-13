import type { NobelEn } from "./types";

// エリック・ヴィーシャウスの英語版。日本語のページ（laureates/wieschaus.ts）の訳。新しい事実は足していない。

export const WIESCHAUS_EN: NobelEn = {
  tagline:
    "With Nüsslein-Volhard, he found the genes that build the body segments of the fruit fly. As a child he wanted to be a painter.",
  data: [
    ["Born", "8 June 1947, South Bend, Indiana, United States"],
    ["Prize", "Nobel Prize in Physiology or Medicine 1995 (one third each with Lewis and Nüsslein-Volhard)"],
    ["Affiliation at the time", "Princeton University (United States)"],
    ["Education", "Schools in Birmingham, Alabama; University of Notre Dame (biology); graduate school at Yale University"],
    ["Career", "Basel and Zurich, Switzerland; from 1978: European Molecular Biology Laboratory, Heidelberg; from 1981: Princeton University"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "A single fertilized egg divides and multiplies, gradually becoming different cells such as heart and nerve cells, and a body forms. Genes were thought to control this, but which genes do what was not known.",
    },
    {
      title: "How they thought about it",
      body: "Around 1980 Nüsslein-Volhard and Wieschaus changed many fruit-fly genes and searched for flies whose body segments formed abnormally. They found 15 genes that build the segments and sorted them into three groups.",
    },
    {
      title: "How it was confirmed",
      body: "The mechanisms found in fruit flies also apply to other animals, including humans. The Nobel Foundation’s announcement says they will help explain birth defects in the shape of the body.",
    },
  ],
  stories: [
    {
      title: "Creatures of the woods and streams",
      body: "In 1953, at age 6, he moved to Alabama, explored the woods near home and caught frogs, turtles and crayfish.",
    },
    {
      title: "Dreaming of being a painter",
      body: "He played piano and read books, but spent most of his time painting and drawing, and dreamed of becoming an artist.",
    },
    {
      title: "A summer science program",
      body: "At a summer science program during high school he dissected animals for the first time and felt he had found where he belonged. At college a job making fly food introduced him to fruit flies.",
    },
  ],
  impact: {
    lead: "The discovery of body-building genes greatly advanced understanding of how animal bodies form. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "15 segment-building genes",
        value: "Around 1980",
        note: "He found the genes that build the fruit fly’s body segments and sorted them into three groups.",
      },
      {
        label: "Princeton University",
        value: "From 1981",
        note: "At Princeton he also taught courses on genetics and development.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
