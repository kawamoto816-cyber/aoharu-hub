import type { NobelEn } from "./types";

// ジョン・エンダースの英語版。日本語のページ（laureates/enders.ts）の訳。新しい事実は足していない。

export const ENDERS_EN: NobelEn = {
  tagline:
    "He succeeded in growing the polio virus, which had been thought impossible to grow in the laboratory, in cultures of human tissue. It was an important step towards a polio vaccine.",
  data: [
    ["Born", "10 February 1897, West Hartford, Connecticut, United States"],
    ["Died", "8 September 1985"],
    [
      "Prize",
      "Nobel Prize in Physiology or Medicine 1954 (with Weller and Robbins; one third)",
    ],
    [
      "Affiliation at the time",
      "Harvard Medical School; Children’s Medical Center, Boston (United States)",
    ],
    [
      "Education",
      "Yale University (graduated 1920); English literature and languages at Harvard University; doctorate at Harvard in 1930 (bacteriology and immunology)",
    ],
    [
      "Career",
      "1930–1946: Harvard University; 1946: set up a laboratory for research on infectious diseases at the Children’s Medical Center, Boston",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Many infectious diseases are caused by very small particles called viruses. A virus cannot multiply by itself; it multiplies only after entering a living cell. For that reason it was long thought that viruses could not be grown in the laboratory.",
    },
    {
      title: "How he thought about it",
      body: "In 1946 Enders set up a laboratory for research on infectious diseases at the Children’s Medical Center in Boston. The research on growing the polio virus in “cultures” of human body tissue was carried out in this laboratory together with Weller and Robbins.",
    },
    {
      title: "How it was confirmed",
      body: "In 1949 the three succeeded in growing the virus that causes polio in cultures of human tissues such as muscle. This was an important step on the road to a polio vaccine.",
    },
  ],
  stories: [
    {
      title: "From English literature to biology",
      body: "At Harvard University he at first intended to become a teacher of English, and for four years studied English literature and the Germanic and Celtic languages.",
    },
    {
      title: "Meeting his teacher Zinsser",
      body: "He was strongly influenced by Hans Zinsser, head of bacteriology and immunology at Harvard University, and took up research in bacteriology.",
    },
    {
      title: "Research on mumps",
      body: "He began research on animal viruses in 1938, and from 1941 studied the mumps virus with colleagues. This led to tests for identifying the disease, among other things.",
    },
  ],
  impact: {
    lead: "He opened up a way to grow viruses in the laboratory and paved the road to a polio vaccine. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Culturing the polio virus",
        value: "1949",
        note: "He succeeded in growing the polio virus in cultures of human tissue.",
      },
      {
        label: "A step towards a vaccine",
        value: "Polio",
        note: "It was an important step on the road to making a polio vaccine.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
