import type { NobelEn } from "./types";

// スティーブン・チューの英語版。日本語のページ（laureates/schu.ts）の訳。新しい事実は足していない。

export const SCHU_EN: NobelEn = {
  tagline:
    "A physicist who made “optical molasses,” slowing atoms with laser light from six directions. As a child he loved building models.",
  data: [
    ["Born", "28 February 1948, St. Louis, Missouri, United States"],
    ["Prize", "Nobel Prize in Physics 1997 (one third each with Cohen-Tannoudji and Phillips)"],
    ["Affiliation at the time", "Stanford University (United States)"],
    ["Education", "University of Rochester (physics); 1976: doctorate in physics, University of California, Berkeley"],
    ["Career", "1978–87: Bell Laboratories; from 1987: Stanford University; 2004–08: director of Lawrence Berkeley National Laboratory"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "In air at ordinary temperature, atoms dash about at around 4,000 kilometers per hour. To study atoms in detail, they had to be slowed down, that is, made extremely cold.",
    },
    {
      title: "How he thought about it",
      body: "Around 1985 Chu made a method of slowing atoms by shining laser light from six directions (“optical molasses”). In 1987 a trap that holds atoms using lasers and magnets was also built.",
    },
    {
      title: "How it was confirmed",
      body: "In this way atoms were cooled to about a millionth of a degree above absolute zero. The Nobel Foundation’s announcement says this helps make even more precise atomic clocks, for uses such as space navigation, and devices that measure gravity very precisely.",
    },
  ],
  stories: [
    {
      title: "Model airplanes",
      body: "As a child he built model airplanes and played with a construction set.",
    },
    {
      title: "Self-taught tennis",
      body: "He taught himself tennis and pole vaulting.",
    },
    {
      title: "Testing soil",
      body: "One summer he ran a small business testing garden soil.",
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
        label: "Optical molasses",
        value: "Around 1985",
        note: "He made a way to slow atoms with laser light from six directions.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
