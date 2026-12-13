import type { NobelEn } from "./types";

// ゲルト・ビーニッヒの英語版。日本語のページ（laureates/binnig.ts）の訳。新しい事実は足していない。

export const BINNIG_EN: NobelEn = {
  tagline:
    "Together with Rohrer he built a microscope that traces a surface with a sharp tip and can show individual atoms. He also loves music.",
  data: [
    ["Born", "20 July 1947, Frankfurt, West Germany (now Germany)"],
    ["Prize", "Nobel Prize in Physics 1986 (one quarter each with Rohrer)"],
    ["Affiliation at the time", "IBM Zurich Research Laboratory (Rüschlikon, Switzerland)"],
    ["Education", "Schools in Frankfurt and Offenbach; physics at the university in Frankfurt"],
    ["Career", "From 1978: IBM Zurich Research Laboratory"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "With a light microscope, things smaller than the wavelength of light (about 4,000 ångströms) cannot be seen clearly. How can we see smaller things, such as atoms and molecules?",
    },
    {
      title: "How they thought about it",
      body: "In 1981 Binnig and Rohrer built a microscope that moves an extremely sharp tip across a surface at a distance of about two atoms. A tiny current flows between the tip and the surface by the “tunnel effect,” and its strength changes greatly with the distance.",
    },
    {
      title: "How it was confirmed",
      body: "By tracing the surface while moving the tip up and down to keep the current constant, the bumps of individual atoms can be seen. The Nobel Foundation’s announcement compares this to reading braille and says it can be used in research on semiconductors, surface chemistry and DNA on surfaces.",
    },
  ],
  stories: [
    {
      title: "A physicist at 10",
      body: "At about 10 he decided to become a physicist, though he said he did not really know what that job was.",
    },
    {
      title: "Violin and bands",
      body: "He started the violin at 15 and enjoyed the school orchestra. He also played in bands and wrote songs.",
    },
    {
      title: "Doing is more fun than learning",
      body: "At university he was taught experiments and felt that doing physics himself was much more fun than learning it.",
    },
  ],
  impact: {
    lead: "The scanning tunneling microscope made it possible to see individual atoms. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "The scanning tunneling microscope",
        value: "1981",
        note: "He built a microscope that measures tunneling current with a sharp tip and shows individual atoms.",
      },
      {
        label: "How fine it can see",
        value: "About 2 Å sideways, 0.1 Å in height",
        note: "The Nobel Foundation’s announcement says it is fine enough to show individual atoms.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
