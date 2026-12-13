import type { NobelEn } from "./types";

// ロルフ・ツィンカーナーゲルの英語版。日本語のページ（laureates/zinkernagel.ts）の訳。新しい事実は足していない。

export const ZINKERNAGEL_EN: NobelEn = {
  tagline:
    "A Swiss physician-scientist who found with Doherty that immune cells recognize “self” and “foreign” markers at the same time.",
  data: [
    ["Born", "6 January 1944, Basel, Switzerland"],
    ["Prize", "Nobel Prize in Physiology or Medicine 1996 (one half each with Doherty)"],
    ["Affiliation at the time", "Institute of Experimental Immunology, University of Zurich (Switzerland)"],
    ["Education", "1962: finished gymnasium in Basel; medicine at the University of Basel (board exams 1968); 1975: doctorate, Australian National University"],
    ["Career", "From 1970: University of Lausanne; 1973–75: John Curtin School of Medical Research, Canberra; from 1975: Scripps Clinic, US; from 1979: University of Zurich"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Cells infected by viruses are destroyed by immune cells (killer T cells). But how T cells recognize the infected cells was not known.",
    },
    {
      title: "How they thought about it",
      body: "In 1973–75 in Canberra, Australia, Doherty and Zinkernagel studied mice. They found that killer T cells destroy infected cells only when they recognize both the virus’s marker and the body’s own cell marker (histocompatibility antigen).",
    },
    {
      title: "How it was confirmed",
      body: "This discovery, that “self” and “foreign” are recognized at the same time, greatly advanced understanding of immunity. The Nobel Foundation’s announcement says it also helps make better vaccines and understand diseases such as rheumatic disease and diabetes.",
    },
  ],
  stories: [
    {
      title: "Ancient Basel",
      body: "As a school hobby he learned about the prehistory of the Basel region.",
    },
    {
      title: "Cabinet-making and smithing",
      body: "Alongside school he took handicraft courses in cabinet-making and smithing. He also enjoyed dancing and trips in the Alps.",
    },
    {
      title: "Learning from a failed experiment",
      body: "Around 1970–72 an experiment failed and frustrated him, but he said it taught him how to do lab work.",
    },
  ],
  impact: {
    lead: "Learning how T cells recognize their targets advanced research on vaccines and diseases. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Recognizing two markers",
        value: "1973",
        note: "He showed that killer T cells recognize both the virus marker and the body’s own cell marker.",
      },
      {
        label: "University of Zurich",
        value: "From 1979",
        note: "He continued research in experimental immunology at the University of Zurich.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
