import type { NobelEn } from "./types";

// ウルフ・フォン・オイラーの英語版。日本語のページ（laureates/voneuler.ts）の訳。新しい事実は足していない。

export const VONEULER_EN: NobelEn = {
  tagline:
    "A Swedish scientist who discovered the nerve signal substance noradrenaline and showed that it is stored in tiny sacs.",
  data: [
    ["Born", "7 February 1905, Stockholm, Sweden"],
    ["Died", "9 March 1983"],
    ["Prize", "Nobel Prize in Physiology or Medicine 1970 (one third)"],
    ["Affiliation at the time", "Karolinska Institute (Sweden)"],
    [
      "Education",
      "1922: medical student at the Karolinska Institute; 1930: doctoral thesis",
    ],
    [
      "Career",
      "1930–1939: assistant professor of pharmacology, Karolinska Institute; later Professor of Physiology (until 1971)",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "The nerves of humans and animals are made up of many cells with long, extended nerve fibres. Between cells, at the junctions (synapses), signals are passed on by small electric currents and special chemical substances (neurotransmitters).",
    },
    {
      title: "How he thought about it",
      body: "Von Euler discovered the neurotransmitter noradrenaline, a substance important for sending the “fight or flight” signal in times of danger. The year of the discovery is given as 1947 on the Nobel Foundation’s “Facts” page and as 1946 on the biographical page.",
    },
    {
      title: "How it was confirmed",
      body: "He then showed that noradrenaline is made and stored inside tiny sacs (vesicles). From 1958 he mainly studied how it is stored in granules in the nerves, released and taken back up.",
    },
  ],
  stories: [
    {
      title: "A Nobel family",
      body: "His father, Hans von Euler-Chelpin, received the Nobel Prize in Chemistry in 1929. His godfather was Arrhenius, who received the Nobel Prize in Chemistry in 1903.",
    },
    {
      title: "Around the laboratories of the world",
      body: "In 1930–1931 he studied in European laboratories, including Dale’s laboratory in London. In 1934 he also did research in Hill’s laboratory in London.",
    },
    {
      title: "Discovering several substances",
      body: "Besides noradrenaline, he discovered substances such as “substance P,” extracted from the intestine, and prostaglandin in 1935.",
    },
  ],
  impact: {
    lead: "He clarified a nerve signal substance and how it is stored. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Noradrenaline",
        value: "1946 or 1947",
        note: "He discovered the neurotransmitter noradrenaline (the year differs between sources).",
      },
      {
        label: "Prostaglandin",
        value: "1935",
        note: "He discovered prostaglandin and other substances.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
