import type { NobelEn } from "./types";

// ウィリアム・フィリップスの英語版。日本語のページ（laureates/wdphillips.ts）の訳。新しい事実は足していない。

export const WDPHILLIPS_EN: NobelEn = {
  tagline:
    "A physicist who found that lasers can cool atoms to lower temperatures than had been thought possible.",
  data: [
    ["Born", "5 November 1948, Wilkes-Barre, Pennsylvania, United States"],
    ["Prize", "Nobel Prize in Physics 1997 (one third each with Chu and Cohen-Tannoudji)"],
    ["Affiliation at the time", "National Institute of Standards and Technology (Gaithersburg, Maryland, United States)"],
    ["Education", "1966–70 Juniata College; 1976: doctorate in physics, Massachusetts Institute of Technology"],
    ["Career", "From 1978: National Bureau of Standards (later NIST)"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "In air at ordinary temperature, atoms dash about at around 4,000 kilometers per hour. To study atoms in detail, they had to be slowed down, that is, made extremely cold.",
    },
    {
      title: "How he thought about it",
      body: "In 1988 Phillips measured the temperature of laser-cooled atoms and found it was 40 millionths of a degree (40 microkelvin) above absolute zero, lower than had been thought possible.",
    },
    {
      title: "How it was confirmed",
      body: "In this way atoms were cooled to about a millionth of a degree above absolute zero. The Nobel Foundation’s announcement says this helps make even more precise atomic clocks, for uses such as space navigation, and devices that measure gravity very precisely.",
    },
  ],
  stories: [
    {
      title: "A microscope and playing outside",
      body: "As a child he played with a microscope and also loved fishing and baseball.",
    },
    {
      title: "Paid for a hobby",
      body: "One high-school summer he helped with research at the University of Delaware and found he could be paid for working at his hobby.",
    },
    {
      title: "Popcorn and Feynman",
      body: "In college he watched films of Feynman’s physics lectures in the evenings, with popcorn.",
    },
  ],
  impact: {
    lead: "Laser cooling opened new ways to study atoms in detail. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Laser cooling",
        value: "1980s",
        note: "He developed ways to cool and trap atoms with laser light.",
      },
      {
        label: "40 microkelvin",
        value: "1988",
        note: "He found atoms had cooled lower than had been thought possible.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
