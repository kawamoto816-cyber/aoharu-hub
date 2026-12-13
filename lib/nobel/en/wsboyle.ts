import type { NobelEn } from "./types";

// ウィラード・ボイルの英語版。日本語のページ（laureates/wsboyle.ts）の訳。新しい事実は足していない。

export const WSBOYLE_EN: NobelEn = {
  tagline:
    "A Canadian-born physicist who, with Smith, invented the CCD, the “electronic eye” of digital cameras. After retiring he made long voyages by boat.",
  data: [
    ["Born", "19 August 1924, Amherst, Nova Scotia, Canada"],
    ["Died", "7 May 2011, Truro, Nova Scotia, Canada"],
    ["Prize", "Nobel Prize in Physics 2009 (one quarter each with Smith)"],
    ["Affiliation at the time", "Bell Laboratories (United States)"],
    ["Education", "McGill University (B.Sc. 1947, M.Sc. 1948, Ph.D. in physics 1950)"],
    ["Career", "Taught at a Canadian college; from 1953 Bell Laboratories; retired 1979"],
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
      title: "A nickname",
      body: "At school in Montreal, classmates nicknamed him “Butch.”",
    },
    {
      title: "A six-week voyage",
      body: "After retiring at 55, he sailed his boat for six weeks with a crew, a cat and a dog.",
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
