import type { NobelEn } from "./types";

// シャルル・ニコルの英語版。日本語のページ（laureates/nicolle.ts）の訳。新しい事実は足していない。

export const NICOLLE_EN: NobelEn = {
  tagline:
    "He showed that “typhus,” a disease that had taken many lives, is passed on by the body louse. This became the basis of ways to prevent the disease.",
  photoAlt:
    "Black-and-white photograph of a man in a white coat writing at a desk lined with test tubes",
  photoCaption: "Charles Nicolle",
  data: [
    ["Born", "21 September 1866, Rouen, France"],
    ["Died", "28 February 1936, Tunis, Tunisia"],
    ["Prize", "Nobel Prize in Physiology or Medicine 1928 (sole laureate)"],
    ["Affiliation at the time", "Institut Pasteur, Tunis"],
    ["Education", "Studied medicine in Rouen and Paris (M.D. 1893)"],
    [
      "Career",
      "1896: Director of the bacteriological laboratory in Rouen; 1903–1936: Director of the Institut Pasteur in Tunis",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Typhus is a disease that had broken out in great epidemics again and again since early times and taken many lives. Once it was known that some diseases, like malaria, are passed on by insects, it was thought that typhus might be one of them.",
    },
    {
      title: "How he thought about it",
      body: "Nicolle noticed that once patients were able to keep their bodies clean, they no longer passed the disease to others. He reasoned that something on the body must be passing on the disease.",
    },
    {
      title: "How it was confirmed",
      body: "In 1909 he showed that body lice pass the disease from an infected monkey to an uninfected monkey by biting. It became clear that typhus is passed on by the body louse, and this became the basis of ways to prevent the disease.",
    },
  ],
  stories: [
    {
      title: "Thirty-three years in Tunis",
      body: "From 1903 until his death in 1936 he was Director of the Institut Pasteur in Tunis, in North Africa. The institute became a world centre for bacteriological research and for making vaccines and serums.",
    },
    {
      title: "Taking on many diseases",
      body: "He introduced vaccination against Malta fever, discovered how tick fever is passed on, and also studied the viruses of measles and influenza. He was one of the first to notice that serum from people who have recovered helps to prevent typhus and measles.",
    },
    {
      title: "A scientist who also wrote stories",
      body: "Besides scientific books he also wrote works of imagination. The writer Jean Rostand praised Nicolle as “a poet and a realist, a man of dreams and a man of truth.”",
    },
  ],
  impact: {
    lead: "The discovery that lice pass on typhus became the basis of ways to prevent the disease. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Year he showed that lice pass it on",
        value: "1909",
        note: "Shown by experiments with monkeys.",
      },
      {
        label: "Director of the institute in Tunis",
        value: "33 years",
        note: "From 1903 to 1936.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
