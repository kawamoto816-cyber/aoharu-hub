import type { NobelEn } from "./types";

// レイモンド・デイビスの英語版。日本語のページ（laureates/rdavis.ts）の訳。新しい事実は足していない。

export const RDAVIS_EN: NobelEn = {
  tagline:
    "A chemist who first caught neutrinos from the Sun with a big tank deep in a mine. He shared the prize year with Masatoshi Koshiba.",
  data: [
    ["Born", "14 October 1914, Washington, D.C., United States"],
    ["Died", "31 May 2006, Blue Point, New York, United States"],
    ["Prize", "Nobel Prize in Physics 2002 (one quarter each with Masatoshi Koshiba)"],
    ["Affiliation at the time", "University of Pennsylvania (United States)"],
    ["Education", "1938: University of Maryland (chemistry); 1942: doctorate, Yale University"],
    ["Career", "Chemical companies; from 1948 Brookhaven National Laboratory; retired 1984; then University of Pennsylvania"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Inside the Sun, energy is produced as hydrogen turns into helium, and particles called neutrinos are also produced. Neutrinos hardly react with matter, so they are extremely hard to catch.",
    },
    {
      title: "How he thought about it",
      body: "From the 1960s Davis ran an experiment with a large tank of liquid deep underground in a mine, catching neutrinos coming from the Sun.",
    },
    {
      title: "How it was confirmed",
      body: "Only about a third of the expected neutrinos were caught. This discrepancy was confirmed in the late 1980s by Kamiokande in Japan, and it became a starting point for major advances in neutrino research.",
    },
  ],
  stories: [
    {
      title: "Choosing his own research",
      body: "On his first day at Brookhaven he was told to go to the library and choose his own project.",
    },
    {
      title: "A meteorite’s path",
      body: "He studied a falling meteorite whose path was photographed, letting its orbit be worked out.",
    },
    {
      title: "With the astronauts",
      body: "When studying material Apollo 12 brought back from the Moon, he spent two weeks in quarantine with the astronauts.",
    },
  ],
  impact: {
    lead: "Neutrino observation opened a new window on the universe. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Solar neutrinos",
        value: "From the 1960s",
        note: "He began catching neutrinos from the Sun with a tank in a mine.",
      },
      {
        label: "A third of the expected",
        value: "Results",
        note: "The neutrinos caught were about a third of what was expected.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
