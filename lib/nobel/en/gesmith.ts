import type { NobelEn } from "./types";

// ジョージ・スミスの英語版。日本語のページ（laureates/gesmith.ts）の訳。新しい事実は足していない。

export const GESMITH_EN: NobelEn = {
  tagline:
    "An American physicist who invented the CCD with Boyle. He always dreamed of sailing and made long voyages in a small boat.",
  data: [
    ["Born", "10 May 1930, White Plains, New York, United States"],
    ["Died", "28 May 2025, Barnegat Township, New Jersey, United States"],
    ["Prize", "Nobel Prize in Physics 2009 (one quarter each with Boyle)"],
    ["Affiliation at the time", "Bell Laboratories (United States)"],
    ["Education", "1955 University of Pennsylvania (physics); 1959 doctorate in physics, University of Chicago"],
    ["Career", "From 1959 Bell Laboratories; retired 1986"],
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
      title: "His first boat",
      body: "Right after joining Bell Labs he bought his first boat and sailed it on a nearby bay.",
    },
    {
      title: "A long voyage",
      body: "With a partner he sailed a small boat down the US East Coast from Maine to North Carolina.",
    },
  ],
  impact: {
    lead: "Optical fibers and CCDs became technologies supporting today’s information society. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "CCD",
        value: "1969",
        note: "They invented the CCD, which turns light into electrical signals.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
