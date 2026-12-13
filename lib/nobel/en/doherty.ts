import type { NobelEn } from "./types";

// ピーター・ドハーティの英語版。日本語のページ（laureates/doherty.ts）の訳。新しい事実は足していない。

export const DOHERTY_EN: NobelEn = {
  tagline:
    "Originally a veterinarian, he found with Zinkernagel how immune cells recognize cells infected by viruses.",
  data: [
    ["Born", "15 October 1940, Brisbane, Australia"],
    ["Prize", "Nobel Prize in Physiology or Medicine 1996 (one half each with Zinkernagel)"],
    ["Affiliation at the time", "St. Jude Children’s Research Hospital (Memphis, United States)"],
    ["Education", "Public schools in Brisbane; University of Queensland (veterinary science); graduate study at the University of Edinburgh medical school"],
    ["Career", "Veterinary officer in Australia; from 1967 a research institute in Edinburgh; from 1971 the John Curtin School of Medical Research, Canberra; 1975: Wistar Institute, US; later St. Jude Children’s Research Hospital"],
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
      title: "Homemade canoes",
      body: "As a teenager he built canoes, a photographic enlarger and a darkroom himself, and learned carpentry.",
    },
    {
      title: "On sheep and cattle farms",
      body: "As a veterinary student he worked on sheep and cattle properties during long vacations and enjoyed caring for large animals.",
    },
    {
      title: "Books and sports",
      body: "Because he burned easily in the sun, he read a lot. He also played tennis and Australian Rules football.",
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
        label: "Toward vaccines",
        value: "Future uses",
        note: "The Nobel Foundation’s announcement says it helps in designing better vaccines.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
