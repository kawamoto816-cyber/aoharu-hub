import type { NobelEn } from "./types";

// ロバート・リチャードソンの英語版。日本語のページ（laureates/rcrichardson.ts）の訳。新しい事実は足していない。

export const RCRICHARDSON_EN: NobelEn = {
  tagline:
    "One of the three who found superfluid helium-3. As a Scout he led sunrise canoe trips to watch birds.",
  data: [
    ["Born", "26 June 1937, Washington, D.C., United States"],
    ["Died", "19 February 2013, Ithaca, New York, United States"],
    ["Prize", "Nobel Prize in Physics 1996 (one third each with Lee and Osheroff)"],
    ["Affiliation at the time", "Cornell University (United States)"],
    ["Education", "From 1954 Virginia Tech (physics, master’s); from 1960 Duke University (doctorate in physics)"],
    ["Career", "From October 1966: Cornell University (about 30 years)"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "It was known that liquid helium-4, when made extremely cold, becomes a “superfluid” that flows without any friction. But because helium-3 follows different quantum rules, whether it could become superfluid had long been debated.",
    },
    {
      title: "How they thought about it",
      body: "In 1972 Lee, Osheroff and Richardson cooled helium-3 at Cornell University to only about two thousandths of a degree above absolute zero and confirmed that helium-3 also becomes superfluid.",
    },
    {
      title: "How it was confirmed",
      body: "A superfluid has no inner friction and can flow out even through tiny gaps. The Nobel Foundation’s announcement says the research has also been used in experiments testing ideas about “cosmic strings” that may have formed early in the universe.",
    },
  ],
  stories: [
    {
      title: "Skipping a grade",
      body: "In 1946, in fourth grade, a summer-school teacher’s mix-up moved him up a grade.",
    },
    {
      title: "Birds and canoes at dawn",
      body: "He became an Eagle Scout, the highest rank, and in high school led canoe trips at a camp to watch birds at sunrise.",
    },
    {
      title: "From chemistry to physics",
      body: "He is color blind, which made chemistry labs very hard, so he switched to physics at university.",
    },
  ],
  impact: {
    lead: "The discovery of superfluid helium-3 greatly advanced the physics of very low temperatures. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Superfluid helium-3",
        value: "1972",
        note: "He confirmed that helium-3 also becomes superfluid at very low temperature.",
      },
      {
        label: "Cornell University",
        value: "From 1966",
        note: "He did research in Cornell’s low-temperature group for about 30 years.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
