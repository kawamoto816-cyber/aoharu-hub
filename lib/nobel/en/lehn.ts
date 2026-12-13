import type { NobelEn } from "./types";

// ジャン＝マリー・レーンの英語版。日本語のページ（laureates/lehn.ts）の訳。新しい事実は足していない。

export const LEHN_EN: NobelEn = {
  tagline:
    "A chemist who made “cryptands,” molecules that enclose ions in three dimensions like a cage, and named the field “supramolecular chemistry.” He also plays piano and organ.",
  data: [
    ["Born", "30 September 1939, Rosheim, France"],
    ["Prize", "Nobel Prize in Chemistry 1987 (one third each with Pedersen and Cram)"],
    ["Affiliation at the time", "Université Louis Pasteur (Strasbourg) and Collège de France (Paris)"],
    ["Education", "1957: baccalaureate (philosophy and experimental sciences); 1963: doctorate in Strasbourg"],
    ["Career", "1963–64: research under Woodward at Harvard University; 1970: professor at Strasbourg; 1979: elected professor at the Collège de France"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Some molecules “recognize” other molecules or ions and bind only to particular ones. If such molecules could be made by people, they could catch just the things that are wanted.",
    },
    {
      title: "How he thought about it",
      body: "In 1969 Lehn made “cryptands,” molecules that make crown ethers even more three-dimensional. Because they enclose ions like a cage, they can tell partners apart even better.",
    },
    {
      title: "How it was confirmed",
      body: "The chemistry of molecules that recognize partners in this way is called “host–guest chemistry” or “supramolecular chemistry.” The Nobel Foundation’s announcement says it helps remove things like cadmium and lead from mixtures, make sensors that measure ions, and build molecules that imitate enzymes.",
    },
  ],
  stories: [
    {
      title: "Piano and organ",
      body: "From his school days he played piano and organ, and music became his greatest pleasure besides science.",
    },
    {
      title: "A path chosen at lectures",
      body: "After his first year at university he was drawn to organic chemistry, and after hearing Professor Ourisson’s lectures decided to do research in it.",
    },
    {
      title: "Starting from nerves",
      body: "In 1967 he became interested in how nerve cells move sodium and potassium, and began research on molecules that enclose ions.",
    },
  ],
  impact: {
    lead: "The chemistry of molecules that recognize partners opened a new field of chemistry. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Cryptands",
        value: "1969",
        note: "He made crown ethers more three-dimensional, creating molecules that enclose ions like a cage.",
      },
      {
        label: "Supramolecular chemistry",
        value: "He named it",
        note: "He named the chemistry of molecules that recognize and bind each other “supramolecular chemistry.”",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
