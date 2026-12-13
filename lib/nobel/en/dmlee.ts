import type { NobelEn } from "./types";

// デビッド・リーの英語版。日本語のページ（laureates/dmlee.ts）の訳。新しい事実は足していない。

export const DMLEE_EN: NobelEn = {
  tagline:
    "One of the three who found that helium-3 becomes superfluid when extremely cold. As a child he loved collecting animals and train timetables.",
  data: [
    ["Born", "20 January 1931, Rye, New York, United States"],
    ["Prize", "Nobel Prize in Physics 1996 (one third each with Osheroff and Richardson)"],
    ["Affiliation at the time", "Cornell University (United States)"],
    ["Education", "1952: Harvard University (physics); master’s at the University of Connecticut; 1959: doctorate in physics, Yale University"],
    ["Career", "From January 1959: Cornell University (later professor)"],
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
      title: "Collecting creatures",
      body: "Near his home he collected frogs, fish, salamanders, snakes and worms. From about age six he spent summers at children’s camps.",
    },
    {
      title: "A timetable expert",
      body: "He collected railway timetables from all over the United States and became a “young travel expert.”",
    },
    {
      title: "Starting from a book",
      body: "In his early teens he read a book about the universe and became interested in physics.",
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
        value: "From 1959",
        note: "He continued research on very low temperatures at Cornell University.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
