import type { NobelEn } from "./types";

// チャールズ・カオの英語版。日本語のページ（laureates/kao.ts）の訳。新しい事実は足していない。

export const KAO_EN: NobelEn = {
  tagline:
    "A scientist called the “father of optical fiber,” who showed light can travel far through glass fibers. Born in Shanghai, he studied in Hong Kong and Britain.",
  data: [
    ["Born", "4 November 1933, Shanghai, China"],
    ["Died", "23 September 2018, Hong Kong"],
    ["Prize", "Nobel Prize in Physics 2009 (one half of the prize)"],
    ["Affiliation at the time", "Standard Telecommunication Laboratories (UK) and Chinese University of Hong Kong"],
    ["Education", "Schools in Hong Kong; 1957 Woolwich Polytechnic, London (electrical engineering); 1965 doctorate, University of London"],
    ["Career", "From 1957 STC; about 30 years at a telecommunications company; from 1987, nine years as vice-chancellor of the Chinese University of Hong Kong"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "People wanted to send telephone and internet information far and fast. Light is excellent for carrying information, but it weakened as it traveled through glass.",
    },
    {
      title: "How he thought about it",
      body: "In 1966 Kao showed that if impurities are removed from glass, thin glass fibers (optical fibers) can carry light over long distances. In 1970 ultrapure optical fiber was made. In 1969 Boyle and Smith invented the CCD (charge-coupled device), which turns light into electrical signals.",
    },
    {
      title: "How it was confirmed",
      body: "The Nobel Foundation’s announcement says optical fibers support global internet communication, and the CCD became the “electronic eye” of digital cameras, also used in medical imaging and to observe distant space and the deep sea.",
    },
  ],
  stories: [
    {
      title: "Red dots in calligraphy",
      body: "At a Shanghai primary school, his calligraphy teacher marked good and shaky strokes with red dots.",
    },
    {
      title: "A lesson at sea",
      body: "On the ship to England, a mathematics professor taught him quantum mechanics.",
    },
    {
      title: "Fish and chips",
      body: "He still loves the British dish fish and chips.",
    },
  ],
  impact: {
    lead: "Optical fibers and CCDs became technologies supporting today’s information society. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "The optical-fiber idea",
        value: "1966",
        note: "He showed light could travel far if impurities were removed from glass.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
