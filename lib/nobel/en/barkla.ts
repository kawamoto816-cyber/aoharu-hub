import type { NobelEn } from "./types";

// チャールズ・バークラの英語版。日本語のページ（laureates/barkla.ts）の訳。新しい事実は足していない。

export const BARKLA_EN: NobelEn = {
  tagline:
    "He found that when X-rays strike an object, the X-rays coming out of it include X-rays fixed for each element (characteristic X-rays). He also discovered the “polarization” of X-rays, which shows that X-rays belong to the same family as light.",
  photoAlt: "Black-and-white portrait photograph of a man with a moustache",
  photoCaption: "Charles Barkla (1917)",
  data: [
    ["Born", "7 June 1877, Widnes, England"],
    ["Died", "23 October 1944, Edinburgh, Scotland"],
    ["Prize", "Nobel Prize in Physics 1917 (sole laureate; actually awarded in 1918)"],
    ["Affiliation at the time", "University of Edinburgh"],
    [
      "Education",
      "University College, Liverpool (physics under Lodge); University of Cambridge (research under J. J. Thomson)",
    ],
    [
      "Career",
      "1909: professor at the University of London; 1913: professor at the University of Edinburgh (until his death)",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "When X-rays strike an object, X-rays (secondary X-rays) also come out of the object. Are these X-rays just the X-rays that struck it, bouncing back? Or do they differ depending on the object?",
    },
    {
      title: "How he thought about it",
      body: "Barkla showed for the first time that the X-rays coming out are of two kinds. One is the X-rays that struck the object, simply scattered. The other is X-rays fixed by the object, peculiar to that object.",
    },
    {
      title: "How it was confirmed",
      body: "Around 1906 he showed that the X-rays coming out differ for each element and do not depend on the temperature or on what compound the element is in. These “characteristic X-rays” are a property of the atom itself, and they became an important tool for studying atoms.",
    },
  ],
  stories: [
    {
      title: "X-rays belong with light",
      body: "He also discovered that X-rays have “polarization,” as light does. After this, X-rays came to be thought of as belonging to the same family as ordinary light.",
    },
    {
      title: "A life spent on X-rays",
      body: "He began research on X-rays in 1902, and it continued almost all his life. He also studied how much X-rays are absorbed and how they show up on photographs.",
    },
    {
      title: "He loved singing",
      body: "His greatest pleasure was singing, and he had a powerful baritone voice. At Cambridge he sang in the choir of King’s College Chapel. Later he also came to enjoy golf.",
    },
  ],
  impact: {
    lead: "Characteristic X-rays became an important tool for studying atoms. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Discovery of characteristic X-rays",
        value: "Around 1906",
        note: "He showed that the X-rays coming out differ for each element.",
      },
      {
        label: "Research on X-rays",
        value: "From 1902",
        note: "He began research on X-rays and continued it almost all his life.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of the discovery of characteristic X-rays. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
