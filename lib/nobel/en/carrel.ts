import type { NobelEn } from "./types";

// アレクシス・カレルの英語版。日本語のページ（laureates/carrel.ts）の訳。新しい事実は足していない。

export const CARREL_EN: NobelEn = {
  tagline:
    "A surgeon who devised a way of neatly sewing together the two ends of a cut blood vessel with fine silk thread. He laid the foundations for research on transplanting organs and on preserving blood vessels by cooling.",
  photoAlt:
    "Black-and-white portrait of a man wearing glasses and white clothing",
  photoCaption: "Alexis Carrel (1912)",
  data: [
    ["Born", "28 June 1873, near Lyon, France"],
    ["Died", "5 November 1944, Paris"],
    ["Prize", "Nobel Prize in Physiology or Medicine 1912 (sole laureate)"],
    [
      "Affiliation at the time",
      "Rockefeller Institute for Medical Research (New York, USA)",
    ],
    ["Education", "University of Lyon. 1900: doctorate"],
    [
      "Career",
      "Surgeon in Lyon. 1904: went to the United States; 1906: Rockefeller Institute for Medical Research",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "A blood vessel is a thin, soft tube. It was very difficult to sew together the two ends of a cut blood vessel so that blood did not leak and the vessel did not become blocked.",
    },
    {
      title: "How he thought about it",
      body: "In 1902 Carrel published a method of joining blood vessels end to end. According to the award ceremony speech, he placed three stay threads at equal intervals, opened the round cut end out into a triangle, and sewed the ends together with fine silk thread.",
    },
    {
      title: "How it was confirmed",
      body: "In experiments on animals he confirmed that with this method part of a blood vessel could be replaced and organs could be transplanted. In 1910 he showed that blood vessels preserved by cooling could be used for transplantation even after a long time.",
    },
  ],
  stories: [
    {
      title: "Taught by his mother, educated in Lyon",
      body: "As a small child he was taught at home by his mother, and he studied at the University of Lyon. He worked as a doctor at the hospital in Lyon and taught anatomy and operative surgery at the university.",
    },
    {
      title: "Research in America",
      body: "He went to the United States in 1904 and, after a time at the University of Chicago, did research from 1906 at the Rockefeller Institute for Medical Research in New York.",
    },
    {
      title: "Treating wounds from the battlefield",
      body: "During the First World War he served as a doctor in the French Army and helped to devise the “Carrel-Dakin method” of treating wounds received in war. This method was widely used.",
    },
    {
      title: "A machine made with the aviator Lindbergh",
      body: "In 1935, working with Lindbergh, the aviator known for flying across the Atlantic, he made a machine for keeping organs alive after they were taken out of the body. The mechanical problems of the machine were solved by Lindbergh.",
    },
  ],
  impact: {
    lead: "The method of sewing blood vessels together became a foundation for later transplant surgery and surgery on blood vessels. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Method of joining blood vessels",
        value: "1902",
        note: "He published a method of joining blood vessels end to end.",
      },
      {
        label: "Preserving blood vessels",
        value: "1910",
        note: "He showed that blood vessels preserved by cooling could be used for transplantation even after a long time.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of the research on suturing blood vessels and on transplantation. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
