import type { NobelEn } from "./types";

// ジャン・ドーセの英語版。日本語のページ（laureates/dausset.ts）の訳。新しい事実は足していない。

export const DAUSSET_EN: NobelEn = {
  tagline:
    "He showed that human cells also carry “markers” on their surface, which came to be called HLA. This became the basis for matching types in transplants.",
  data: [
    ["Born", "19 October 1916, Toulouse, France"],
    ["Died", "6 June 2009, Palma, Majorca, Spain"],
    [
      "Prize",
      "Nobel Prize in Physiology or Medicine 1980 (one third each with Snell and Benacerraf)",
    ],
    ["Affiliation at the time", "Laboratoire Immuno-Hématologie, Université de Paris (France)"],
    ["Education", "Lycée Michelet, Paris (baccalaureate in mathematics); medicine in Paris"],
    [
      "Career",
      "1948: trainee at the Children’s Hospital in Boston, United States; 1958: assistant professor of haematology, Faculty of Medicine in Paris; 1963: professor; 1968: director of the INSERM unit on immunogenetics of human transplantation; 1977: professor at the Collège de France",
    ],
  ],
  steps: [
    { title: "What was unknown", body: "Skin or organs transplanted from another person can be driven out of the body (rejected). Exactly how the body tells its own cells from foreign ones was not known." },
    {
      title: "How he thought about it",
      body: "In mice, Snell had found markers on cells. Dausset studied human blood and in 1958 found the first marker on human white blood cells. In 1965 he showed the system of marker types (later called HLA).",
    },
    { title: "How it was confirmed", body: "On the surface of cells there are “markers” (histocompatibility antigens) determined by genes. In humans they are called HLA. In kidney transplants, checking the types of the donor and the recipient raises the chance of success." },
  ],
  stories: [
    {
      title: "From Biarritz to Paris",
      body: "He spent his early childhood in Biarritz, France, and moved to Paris at the age of 11.",
    },
    {
      title: "A baccalaureate in mathematics",
      body: "He studied at the Lycée Michelet in Paris and earned a baccalaureate in mathematics (the qualification for entering university).",
    },
    {
      title: "A love of modern art",
      body: "Besides science, he cherished modern art.",
    },
  ],
  impact: {
    lead: "Thanks to the discovery of HLA, types came to be checked before transplants. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "A marker on human white blood cells",
        value: "1958",
        note: "He found the first marker on human white blood cells (later called HLA-A2).",
      },
      {
        label: "Kidney transplants",
        value: "Checking types",
        note: "The Nobel Foundation’s announcement states that checking the types of donor and recipient raises the chance of success in kidney transplants.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
