import type { NobelEn } from "./types";

// オストワルトの英語版。日本語のページ（laureates/ostwald.ts）の訳。新しい事実は足していない。

export const OSTWALD_EN: NobelEn = {
  tagline:
    "He made clear how a “catalyst” works: it changes only the rate of a reaction while itself remaining unchanged. He built up the field of physical chemistry and trained later Nobel laureates such as Arrhenius, van ’t Hoff and Nernst.",
  photoAlt:
    "Black-and-white photograph of a man with a white beard, facing sideways with his hand on his chin",
  photoCaption: "Ostwald",
  data: [
    ["Born", "2 September 1853, Riga (then the Russian Empire, now Latvia)"],
    ["Died", "4 April 1932, near Leipzig, Germany"],
    ["Prize", "Nobel Prize in Chemistry 1909 (sole laureate)"],
    ["Affiliation at the time", "Leipzig University"],
    ["Education", "1872: chemistry at the University of Dorpat (now Tartu)"],
    [
      "Career",
      "1881: professor at the polytechnic in Riga; six years later, professor of physical chemistry at Leipzig University (until 1906)",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "In 1835 Berzelius coined the word “catalysis.” A small amount of a substance seems to make a reaction go forward while itself remaining unchanged. But how this worked was not clear, and the word even fell out of use for a time.",
    },
    {
      title: "How he thought about it",
      body: "In the 1880s Ostwald measured the rates of many chemical reactions, including reactions in the presence of acids and bases. By comparing rates of reaction, he also laid the basis for a method of comparing the strengths of acids and bases.",
    },
    {
      title: "How it was confirmed",
      body: "In 1894 Ostwald showed that what a catalyst does is to “change the rate of a reaction without becoming part of the final products.” The award ceremony speech explains that it may raise the rate or lower it.",
    },
  ],
  stories: [
    {
      title: "He trained Nobel laureates",
      body: "The Nobel Foundation’s biographical page names later Nobel laureates among Ostwald’s students, including Arrhenius (1903), van ’t Hoff (1901) and Nernst (1920).",
    },
    {
      title: "He confirmed Arrhenius’s idea",
      body: "By measuring how easily electricity flows, Ostwald confirmed Arrhenius’s theory of electrolytic dissociation, that “acids and bases split into ions in water.” In many cases the results agreed with the theory.",
    },
    {
      title: "A journal of physical chemistry",
      body: "In 1887 he founded a specialist journal of physical chemistry and edited 100 volumes until 1922. At Leipzig University he established a chair of physical chemistry.",
    },
    {
      title: "Studies of colour, too",
      body: "Ostwald continued to study colour until his death and wrote several books on colour. He was also involved in the peace movement and in the reform of education.",
    },
  ],
  impact: {
    lead: "Ostwald laid the foundations of the new field of physical chemistry. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Definition of a catalyst",
        value: "1894",
        note: "A catalyst changes the rate of a reaction without becoming part of the final products.",
      },
      {
        label: "Journal of physical chemistry",
        value: "100 volumes",
        note: "He founded it in 1887 and edited 100 volumes until 1922.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of the research on catalysis. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
