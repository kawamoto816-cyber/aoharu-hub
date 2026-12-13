import type { NobelEn } from "./types";

// スブラマニアン・チャンドラセカールの英語版。日本語のページ（laureates/chandrasekhar.ts）の訳。新しい事実は足していない。

export const CHANDRASEKHAR_EN: NobelEn = {
  tagline:
    "An astrophysicist who, in his twenties, worked out in theory how stars grow old, shrink and become white dwarfs.",
  data: [
    ["Born", "19 October 1910, Lahore, India (now Pakistan)"],
    ["Died", "21 August 1995, Chicago, Illinois, United States"],
    ["Prize", "Nobel Prize in Physics 1983 (one half each with Fowler)"],
    ["Affiliation at the time", "University of Chicago (United States)"],
    ["Education", "1922–25: Hindu High School, Madras; 1930: graduated from Presidency College, Madras (physics); 1933: doctorate, University of Cambridge"],
    ["Career", "1933–37: Fellow of Trinity College, Cambridge; from 1937: University of Chicago"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Stars form when clouds of gas and dust contract under gravity. When the center gets hot, reactions between atomic nuclei begin, hydrogen turns into helium, and the star shines for a long time. What happens to a star after that, and what goes on inside it?",
    },
    {
      title: "How he thought about it",
      body: "From the 1930s Chandrasekhar studied in theory the last stages of a star’s life. He showed that a star of a certain size, when it runs low on hydrogen, shrinks into a small, bright star (a white dwarf).",
    },
    {
      title: "How it was confirmed",
      body: "The matter of a white dwarf weighs about 1,000 kilograms per cubic centimeter. Heavy stars can end up as black holes. His work drew renewed attention through modern astronomy and space research.",
    },
  ],
  stories: [
    {
      title: "Learning at home until 12",
      body: "Until he was 12 he studied at home rather than at school. From 1922 he went to high school in Madras.",
    },
    {
      title: "To Copenhagen on Dirac’s advice",
      body: "While studying at Cambridge, on Dirac’s advice he spent a year at the Institute for Theoretical Physics in Copenhagen.",
    },
    {
      title: "A new theme every few years",
      body: "He changed his research theme every few years. In the first period, 1929–39, he worked on the structure of stars, including white dwarfs.",
    },
  ],
  impact: {
    lead: "The theory of the end of a star’s life became an important foundation for space research. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Theory of white dwarfs",
        value: "1930s",
        note: "He showed that when a star uses up its hydrogen, it shrinks into a white dwarf.",
      },
      {
        label: "University of Chicago",
        value: "From 1937",
        note: "He continued theoretical research on stars and the universe at the University of Chicago.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
