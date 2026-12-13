import type { NobelEn } from "./types";

// リカルド・ジャコーニの英語版。日本語のページ（laureates/giacconi.ts）の訳。新しい事実は足していない。

export const GIACCONI_EN: NobelEn = {
  tagline:
    "An Italian-born physicist who opened “X-ray astronomy,” observing cosmic X-rays with rockets and X-ray telescopes.",
  data: [
    ["Born", "6 October 1931, Genoa, Italy"],
    ["Died", "16 December 2018, La Jolla, California, United States"],
    ["Prize", "Nobel Prize in Physics 2002 (one half of the prize)"],
    ["Affiliation at the time", "Associated Universities Inc. (Washington, D.C., United States)"],
    ["Education", "Doctorate in physics, University of Milan; moved to the US in 1956"],
    ["Career", "Indiana University; Princeton University; from 1959 a research company; Harvard; first director of the Space Telescope Science Institute; 1993–99 director general of the European Southern Observatory"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Some objects in space give off X-rays as well as visible light. But X-rays from space are blocked by Earth’s air, so they could not be observed from the ground.",
    },
    {
      title: "How he thought about it",
      body: "In 1960 Giacconi devised a telescope design that gathers X-rays. In 1962, an instrument carried on a rocket successfully detected X-rays from space.",
    },
    {
      title: "How it was confirmed",
      body: "In this way Giacconi opened the field of X-ray astronomy, leading to the discovery of cosmic X-ray sources. He later served as the first director of a space telescope science institute, among other roles.",
    },
  ],
  stories: [
    {
      title: "A big library",
      body: "As a boy he had access to a large library and read widely.",
    },
    {
      title: "Working on a trawler",
      body: "For two weeks he signed on to work aboard an English fishing trawler.",
    },
    {
      title: "His mentor’s joke",
      body: "His mentor joked that at least he would “learn plumbing” working on experimental equipment.",
    },
  ],
  impact: {
    lead: "X-ray astronomy revealed parts of the universe that cannot be seen with light. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "X-ray telescope design",
        value: "1960",
        note: "He devised a telescope design that gathers X-rays.",
      },
      {
        label: "Rocket observation",
        value: "1962",
        note: "A rocket-borne instrument detected X-rays from space.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
