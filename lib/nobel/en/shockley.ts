import type { NobelEn } from "./types";

// ウィリアム・ショックレーの英語版。日本語のページ（laureates/shockley.ts）の訳。新しい事実は足していない。

export const SHOCKLEY_EN: NobelEn = {
  tagline:
    "One of those who developed further the semiconductor amplifier built by his colleagues, the small component called the “transistor” that makes electrical signals larger.",
  photoAlt:
    "Black-and-white portrait photograph of a man wearing black-rimmed glasses",
  photoCaption: "William Shockley (1956)",
  data: [
    ["Born", "13 February 1910, London, United Kingdom"],
    ["Died", "12 August 1989"],
    [
      "Prize",
      "Nobel Prize in Physics 1956 (with Bardeen and Brattain; one third)",
    ],
    [
      "Affiliation at the time",
      "Semiconductor Laboratory of Beckman Instruments, Inc. (United States)",
    ],
    [
      "Education",
      "1932: California Institute of Technology; 1936: doctorate, Massachusetts Institute of Technology",
    ],
    [
      "Career",
      "1936–1955: Bell Telephone Laboratories; then Director of the Shockley Semiconductor Laboratory; 1963: Professor, Stanford University",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "In telephones and radio, making electrical signals larger (amplification) was very important. Vacuum tubes were used at first, but it was hoped that a better way might be found using “semiconductors,” which have properties midway between substances that conduct electricity and those that do not.",
    },
    {
      title: "How he thought about it",
      body: "Quantum mechanics had brought a new understanding of the properties of semiconductors. At Bell Telephone Laboratories Shockley studied, among other things, the behaviour of electrons in semiconductors.",
    },
    {
      title: "How it was confirmed",
      body: "In 1947 Bardeen and Brattain built an amplifier using a semiconductor, and Shockley developed it further. The component was named the “transistor.”",
    },
  ],
  stories: [
    {
      title: "Born in London",
      body: "He was born in London to American parents. The family returned to the United States in 1913, and he was educated in California.",
    },
    {
      title: "A mining family",
      body: "His father was a mining engineer, and his mother had also worked as a mineral surveyor in Nevada.",
    },
    {
      title: "More than 50 patents",
      body: "He held more than 50 patents in the United States. In 1950 he wrote a book on electrons and “holes” in semiconductors.",
    },
  ],
  impact: {
    lead: "He took part in developing the “transistor,” a component that amplifies electrical signals with a semiconductor. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "The transistor",
        value: "1947",
        note: "Shockley developed further the semiconductor amplifier built by Bardeen and Brattain.",
      },
      {
        label: "Patents",
        value: "More than 50",
        note: "The number of patents he obtained in the United States.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
