import type { NobelEn } from "./types";

// ヴィクトール・ヘスの英語版。日本語のページ（laureates/hess.ts）の訳。新しい事実は足していない。

export const HESS_EN: NobelEn = {
  tagline:
    "He went high into the sky in a balloon to study radiation in the air. Finding that the radiation grows stronger with height, he discovered “cosmic rays,” radiation arriving from space.",
  photoAlt: "Black-and-white portrait photograph of a man wearing glasses",
  photoCaption: "Victor Hess (1936)",
  data: [
    ["Born", "24 June 1883, near Peggau, Austria"],
    ["Died", "17 December 1964"],
    ["Prize", "Nobel Prize in Physics 1936 (one half each with Anderson)"],
    ["Affiliation at the time", "Innsbruck University"],
    ["Education", "University of Graz (doctorate 1910)"],
    [
      "Career",
      "1910–1920: Institute of Radium Research, Vienna; 1931: Professor, Innsbruck University",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "When radiation strikes atoms, electrically charged atoms (ions) are often formed. Then how does the amount of ions in the air change high up in the sky?",
    },
    {
      title: "How he thought about it",
      body: "In 1912 Hess went up in a balloon and measured how the amount of ions in the air changes with height. The ions at first decreased, but as he rose higher they increased again.",
    },
    {
      title: "How it was confirmed",
      body: "Hess concluded that the air high in the sky is ionised by radiation arriving from space. He also made balloon measurements at night and during a solar eclipse, and showed that this radiation does not come from the Sun. In this way “cosmic rays” were discovered.",
    },
  ],
  stories: [
    {
      title: "Born near a castle",
      body: "He was born at Waldstein Castle, near Peggau in Austria. His father was a forester.",
    },
    {
      title: "An observatory on a mountain",
      body: "In 1931, at Innsbruck University, he set up a station for observing cosmic rays on the Hafelekar mountain, at a height of 2,300 metres.",
    },
    {
      title: "Research in the United States too",
      body: "From 1921 to 1923 he held posts in the United States, including director of a research laboratory. He later became an American citizen and lived in New York.",
    },
  ],
  impact: {
    lead: "The discovery of cosmic rays was the beginning of research on radiation arriving from space. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Balloon observations",
        value: "1911–1913",
        note: "He measured how the amount of ions in the air changes with height.",
      },
      {
        label: "Mountain observatory",
        value: "2,300 metres high",
        note: "The cosmic ray station set up on the Hafelekar mountain.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
