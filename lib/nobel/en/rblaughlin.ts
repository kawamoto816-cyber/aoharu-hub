import type { NobelEn } from "./types";

// ロバート・ラフリンの英語版。日本語のページ（laureates/rblaughlin.ts）の訳。新しい事実は足していない。

export const RBLAUGHLIN_EN: NobelEn = {
  tagline:
    "A physicist who explained strange fractional charges with a theory in which electrons act together as a “quantum fluid.” As a child he took apart broken appliances.",
  data: [
    ["Born", "1 November 1950, Visalia, California, United States"],
    ["Prize", "Nobel Prize in Physics 1998 (one third each with Störmer and Tsui)"],
    ["Affiliation at the time", "Stanford University (United States)"],
    ["Education", "1979: doctorate in physics, Massachusetts Institute of Technology"],
    ["Career", "Bell Laboratories; from 1989: professor of physics, Stanford University"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Electrons usually move about one by one. How do electrons behave in a thin layer at very low temperature inside a very strong magnet?",
    },
    {
      title: "How he thought about it",
      body: "In 1982 Störmer and Tsui found that under these conditions, something appears that behaves as if it had a fraction of an electron’s charge (the fractional quantum Hall effect).",
    },
    {
      title: "How it was confirmed",
      body: "About a year later, Laughlin explained this with a theory in which the electrons act together to form a new kind of “quantum fluid.” The Nobel Foundation’s announcement says the work led to important new ideas in many branches of physics.",
    },
  ],
  stories: [
    {
      title: "Taking things apart",
      body: "As a child he took broken appliances apart to see how they worked.",
    },
    {
      title: "Building a TV",
      body: "He soldered together a color TV kit and got it working.",
    },
    {
      title: "Self-taught calculus",
      body: "Wanting to describe the paths of moving electrons, he taught himself calculus as a student.",
    },
  ],
  impact: {
    lead: "The discovery of the fractional quantum Hall effect led to new ideas in physics. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Fractional quantum Hall effect",
        value: "1982",
        note: "Electrons in a strong magnet at low temperature were found to behave as if carrying fractional charges.",
      },
      {
        label: "Quantum fluid theory",
        value: "1983",
        note: "He explained it with a theory in which electrons act together as a new quantum fluid.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
