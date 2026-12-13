import type { NobelEn } from "./types";

// ピエール＝ジル・ド・ジェンヌの英語版。日本語のページ（laureates/degennes.ts）の訳。新しい事実は足していない。

export const DEGENNES_EN: NobelEn = {
  tagline:
    "A physicist who revealed how liquid crystals and string-like molecules (polymers) become ordered or disordered. After the prize he visited about 200 high schools to give talks.",
  data: [
    ["Born", "24 October 1932, Paris, France"],
    ["Died", "18 May 2007, Orsay, France"],
    ["Prize", "Nobel Prize in Physics 1991 (sole laureate)"],
    ["Affiliation at the time", "Collège de France (Paris, France)"],
    ["Education", "École Normale, Paris; 1957: doctorate"],
    ["Career", "1955–59: atomic energy research center at Saclay; 1961: University of Orsay; from 1971: professor at the Collège de France"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Besides solid, liquid and gas, matter has different “states” depending on whether the directions of magnets or molecules line up. A magnet, for example, loses its magnetism above a certain temperature as its directions become random. Could such changes between “order” and “disorder” be understood in more complex materials?",
    },
    {
      title: "How he thought about it",
      body: "In the 1970s de Gennes explained how liquid crystals (which flow like liquids but whose molecules line up) become ordered or disordered, using the same way of thinking as for magnets.",
    },
    {
      title: "How it was confirmed",
      body: "He showed that long, string-like molecules (polymers), tangled like spaghetti, follow similar rules. The Nobel Foundation’s announcement mentions that liquid crystals are used in the displays of calculators and wristwatches.",
    },
  ],
  stories: [
    {
      title: "From magnets to liquid crystals",
      body: "He first studied magnetism at an atomic energy research center, then superconductors, and from 1968 liquid crystals.",
    },
    {
      title: "Research on wetting",
      body: "From 1980 he also became interested in how liquids spread over surfaces (wetting).",
    },
    {
      title: "Visiting 200 high schools",
      body: "In 1992–94, after the prize, he visited about 200 high schools and talked to students about science and invention.",
    },
  ],
  impact: {
    lead: "Understanding liquid crystals and polymers became a foundation for display technology and more. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "How liquid crystals and polymers work",
        value: "1970s",
        note: "He showed that ideas about order and disorder also apply to liquid crystals and polymers.",
      },
      {
        label: "Liquid-crystal displays",
        value: "Calculators and wristwatches",
        note: "The Nobel Foundation’s announcement says liquid crystals are used in the displays of calculators and wristwatches.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
