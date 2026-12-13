import type { NobelEn } from "./types";

// クロード・コーエン＝タヌージの英語版。日本語のページ（laureates/cohentannoudji.ts）の訳。新しい事実は足していない。

export const COHENTANNOUDJI_EN: NobelEn = {
  tagline:
    "A French physicist who deepened the theory of how light and atoms interact and revealed how atoms can be cooled even further.",
  data: [
    ["Born", "1 April 1933, Constantine, Algeria"],
    ["Prize", "Nobel Prize in Physics 1997 (one third each with Chu and Phillips)"],
    ["Affiliation at the time", "Collège de France and École Normale Supérieure (Paris, France)"],
    ["Education", "Schools in Algiers; 1953–57 École Normale Supérieure, Paris (research under Kastler); 1962: doctorate"],
    ["Career", "From 1973: professor at the Collège de France"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "In air at ordinary temperature, atoms dash about at around 4,000 kilometers per hour. To study atoms in detail, they had to be slowed down, that is, made extremely cold.",
    },
    {
      title: "How he thought about it",
      body: "Cohen-Tannoudji’s group deepened the theory of how light and atoms interact, and cooled atoms to about 0.18 millionths of a degree (0.18 microkelvin) above absolute zero.",
    },
    {
      title: "How it was confirmed",
      body: "In this way atoms were cooled to about a millionth of a degree above absolute zero. The Nobel Foundation’s announcement says this helps make even more precise atomic clocks, for uses such as space navigation, and devices that measure gravity very precisely.",
    },
  ],
  stories: [
    {
      title: "To Paris",
      body: "In 1953 he moved from Algiers to Paris to study at the École Normale Supérieure.",
    },
    {
      title: "Averaging by hand",
      body: "In 1955, in Kastler’s laboratory, they measured point by point with a meter, measured each curve five times and averaged by hand.",
    },
    {
      title: "An experiment on Christmas Eve",
      body: "On Christmas Eve 1960 he obtained the first evidence, in the lab, of an effect in which light slightly shifts the energy of atoms.",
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
        label: "0.18 microkelvin",
        value: "1990s",
        note: "He cooled atoms to about a fifth of a millionth of a degree above absolute zero.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
