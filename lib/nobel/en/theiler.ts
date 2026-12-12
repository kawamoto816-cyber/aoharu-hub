import type { NobelEn } from "./types";

// マックス・タイラーの英語版。日本語のページ（laureates/theiler.ts）の訳。新しい事実は足していない。

export const THEILER_EN: NobelEn = {
  tagline:
    "He created “17D,” a vaccine against “yellow fever,” which had taken many lives in the tropics. It was easy to produce in large quantities and came to be used in people.",
  photoAlt: "Black-and-white portrait photograph of a man in a suit",
  photoCaption: "Max Theiler (1951)",
  data: [
    ["Born", "30 January 1899, Pretoria, South Africa"],
    ["Died", "11 August 1972"],
    ["Prize", "Nobel Prize in Physiology or Medicine 1951 (sole laureate)"],
    [
      "Affiliation at the time",
      "Laboratories of the Rockefeller Foundation (New York, United States)",
    ],
    [
      "Education",
      "Medical School of the University of Cape Town (1916–1918); St Thomas’s Hospital and the School of Tropical Medicine, London (medical qualification 1922)",
    ],
    [
      "Career",
      "1922: Department of Tropical Medicine, Harvard Medical School; 1930: Rockefeller Foundation",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Yellow fever is a disease common in the tropics that has taken many lives. It is passed to people through insects. What causes it, and how can it be prevented?",
    },
    {
      title: "How he thought about it",
      body: "By 1927 Theiler and his colleagues had shown that the cause of yellow fever is not a bacterium but a very small virus. He also found that the virus can be passed to mice, which made the research far easier to pursue.",
    },
    {
      title: "How it was confirmed",
      body: "As the virus was passed on again and again, a weakened virus was obtained. In 1937 a still weaker virus, “17D,” was obtained, and this came to be used as a vaccine for people.",
    },
  ],
  stories: [
    {
      title: "A father who studied animal diseases",
      body: "His father was a well-known researcher in veterinary science. Theiler also attended school for a year in Basel, Switzerland.",
    },
    {
      title: "An interest in yellow fever in London",
      body: "It was while he was studying in London that he became interested in yellow fever.",
    },
    {
      title: "He greatly cut the cost of research",
      body: "Until then monkeys had been used in yellow fever research, but making it possible to use mice greatly reduced the cost of the research.",
    },
  ],
  impact: {
    lead: "He created a vaccine against yellow fever, opening the way to protecting many people. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "The vaccine “17D”",
        value: "1937",
        note: "He obtained the still weaker virus “17D,” which was used as a vaccine for people.",
      },
      {
        label: "Can be made in large quantities",
        value: "Safe and of consistent quality",
        note: "17D was a vaccine that is safe, consistent in quality and easy to produce in large quantities.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
