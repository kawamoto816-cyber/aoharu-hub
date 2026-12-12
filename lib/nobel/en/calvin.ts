import type { NobelEn } from "./types";

// メルヴィン・カルヴィンの英語版。日本語のページ（laureates/calvin.ts）の訳。新しい事実は足していない。

export const CALVIN_EN: NobelEn = {
  tagline:
    "Using radioactive carbon as a marker, he traced the path that carbon follows inside a plant during photosynthesis until it becomes carbohydrate.",
  data: [
    ["Born", "8 April 1911, St. Paul, Minnesota, United States"],
    ["Died", "8 January 1997"],
    ["Prize", "Nobel Prize in Chemistry 1961 (sole laureate)"],
    [
      "Affiliation at the time",
      "University of California, Berkeley (United States)",
    ],
    [
      "Education",
      "1931: Michigan College of Mining and Technology (chemistry); 1935: doctorate, University of Minnesota",
    ],
    [
      "Career",
      "1935–1937: University of Manchester, United Kingdom; 1937: University of California, Berkeley; 1947: Professor at the same university",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Photosynthesis is one of the most important processes in living things. Green plants use the energy of sunlight to make carbohydrates from water and the carbon dioxide in the air. But how the carbon changes along the way was not known.",
    },
    {
      title: "How he thought about it",
      body: "From 1945 radioactive carbon (carbon-14) became more readily available. In the early 1950s Calvin and his colleagues used single-celled green algae, with radioactive carbon as a marker, and traced where the carbon went by the separation method called chromatography.",
    },
    {
      title: "How it was confirmed",
      body: "They clarified the path that carbon follows through the many stages of photosynthesis. In the course of this they found that substances containing phosphorus play an important part on the way to forming carbohydrates.",
    },
  ],
  stories: [
    {
      title: "Parents from Russia",
      body: "He was born in St. Paul in the United States to parents who had emigrated from Russia.",
    },
    {
      title: "Invited by Lewis",
      body: "After research under Polanyi at the University of Manchester in the United Kingdom, he came to the University of California, Berkeley in 1937 at the invitation of the chemist Lewis.",
    },
    {
      title: "Colleagues from many fields",
      body: "Researchers from various fields around chemistry gathered in his laboratory. There is a book called Following the Trail of Light.",
    },
  ],
  impact: {
    lead: "He clarified the path that carbon follows in photosynthesis. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "The path of carbon in photosynthesis",
        value: "Early 1950s",
        note: "He traced it in green algae using radioactive carbon and chromatography.",
      },
      {
        label: "Carbon-14",
        value: "From 1945",
        note: "Radioactive carbon became more readily available and could be used in research.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
