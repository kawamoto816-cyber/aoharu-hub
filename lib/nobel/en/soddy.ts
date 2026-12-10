import type { NobelEn } from "./types";

// フレデリック・ソディの英語版。日本語のページ（laureates/soddy.ts）の訳。新しい事実は足していない。

export const SODDY_EN: NobelEn = {
  tagline:
    "Some atoms have the same chemical properties but different weights. He put forward this idea of “isotopes” in 1913. With Rutherford, he showed that radioactivity is atoms breaking down and changing into other substances.",
  photoAlt: "Black-and-white portrait photograph of a man with a moustache",
  photoCaption: "Frederick Soddy (1921)",
  data: [
    ["Born", "2 September 1877, Eastbourne, United Kingdom"],
    ["Died", "22 September 1956, Brighton, United Kingdom"],
    [
      "Prize",
      "Nobel Prize in Chemistry 1921 (sole laureate; actually awarded in 1922)",
    ],
    ["Affiliation at the time", "University of Oxford"],
    ["Education", "University of Oxford (graduated 1898)"],
    [
      "Career",
      "1900–1902: McGill University, Canada; 1904–1914: University of Glasgow; 1914: University of Aberdeen; 1919–1937: professor at the University of Oxford",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "When substances that give off radioactivity were studied, many were found that looked just like known elements but had different radioactivity. Were all of these new elements?",
    },
    {
      title: "How he thought about it",
      body: "Soddy worked with Rutherford in Canada and concluded that radioactivity is atoms breaking down to form new kinds of substances. In Glasgow he showed that when an element gives off alpha rays, it moves two places back in the periodic table (the displacement law).",
    },
    {
      title: "How it was confirmed",
      body: "In 1913 Soddy proposed that there are forms of an element that cannot be told apart chemically but have different atomic weights, and he made a word for them. This is the “isotope.” It became clear that within one element there are members of different weights.",
    },
  ],
  stories: [
    {
      title: "Helium from radium",
      body: "Working with Ramsay in London, he showed with the spectrum of light that helium is produced when radium breaks down.",
    },
    {
      title: "An interest in economics",
      body: "After he stopped his research on radioactivity, he was drawn to ideas about how the economy and society work. But those ideas were hardly accepted at the time.",
    },
    {
      title: "Kind to students",
      body: "He was a man of strong convictions who did not bend his views. It is said that he was close to his students but strict with his colleagues.",
    },
  ],
  impact: {
    lead: "The idea of isotopes became a foundation for understanding how atoms are made up. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "The word “isotope”",
        value: "1913",
        note: "He made a word for atoms that are chemically the same but differ in weight.",
      },
      {
        label: "Books",
        value: "“The Story of Atomic Energy” (1949) and others",
        note: "He wrote many books about radioactivity and atoms.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of the research on isotopes. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
