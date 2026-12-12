import type { NobelEn } from "./types";

// チャールズ・タウンズの英語版。日本語のページ（laureates/townes.ts）の訳。新しい事実は足していない。

export const TOWNES_EN: NobelEn = {
  tagline:
    "An American physicist who built the “maser,” which amplifies radio waves, and set out the idea of the “laser,” which amplifies light by the same principle.",
  data: [
    ["Born", "28 July 1915, Greenville, South Carolina, United States"],
    ["Died", "27 January 2015"],
    [
      "Prize",
      "Nobel Prize in Physics 1964 (with Basov and Prokhorov; one half)",
    ],
    [
      "Affiliation at the time",
      "Massachusetts Institute of Technology (United States)",
    ],
    [
      "Education",
      "1935: graduated from Furman University at 19 (physics and modern languages); 1939: doctorate, California Institute of Technology",
    ],
    [
      "Career",
      "Bell Telephone Laboratories; 1948: Columbia University; 1961: Massachusetts Institute of Technology; 1967: University of California",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "When a particle of light (a photon) strikes an atom, an electron in the atom may drop to a lower energy level and another photon of the same energy be emitted. This is called “stimulated emission.” How could this be put to use?",
    },
    {
      title: "How he thought about it",
      body: "In 1951 Townes conceived the idea of the maser. A few months later he and his colleagues began building a device using ammonia gas, and at the beginning of 1954 they succeeded in amplifying and generating electromagnetic waves by stimulated emission.",
    },
    {
      title: "How it was confirmed",
      body: "In 1958 Townes and Schawlow showed theoretically that masers could also work with visible light and infrared. This became the basis of the laser, which amplifies light.",
    },
  ],
  stories: [
    {
      title: "A museum curator",
      body: "At Furman University he was also interested in natural history and served as curator of the university museum. In the summers he collected specimens at a biology camp.",
    },
    {
      title: "Physics as beautiful logic",
      body: "After taking a physics course in his second year at university, he was drawn to its beautifully logical structure. He was also active in the swimming team, the college newspaper and the football band.",
    },
    {
      title: "Research on the universe too",
      body: "He later studied the universe with radio waves and infrared, and was the first to find complex molecules in the space between the stars.",
    },
  ],
  impact: {
    lead: "He opened the way to using radio waves and light as strong, coherent waves. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "The maser",
        value: "1954",
        note: "Using ammonia gas, he succeeded in amplifying electromagnetic waves by stimulated emission.",
      },
      {
        label: "Maser and laser",
        value: "1950s",
        note: "They led to tools that produce concentrated, coherent beams of microwaves and light.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
