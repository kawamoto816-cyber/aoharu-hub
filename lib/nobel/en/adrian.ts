import type { NobelEn } from "./types";

// エドガー・エイドリアンの英語版。日本語のページ（laureates/adrian.ts）の訳。新しい事実は足していない。

export const ADRIAN_EN: NobelEn = {
  tagline:
    "He measured the very small electrical signals that travel along nerves. He found that the size of the signal is always the same, and that with a strong stimulus the “number” of signals increases.",
  photoAlt: "Black-and-white portrait photograph of a man",
  photoCaption: "Edgar Adrian (1932)",
  data: [
    ["Born", "30 November 1889, London, United Kingdom"],
    ["Died", "8 August 1977"],
    [
      "Prize",
      "Nobel Prize in Physiology or Medicine 1932 (one half each with Sherrington)",
    ],
    ["Affiliation at the time", "University of Cambridge"],
    [
      "Education",
      "Trinity College, University of Cambridge (entered 1908, graduated 1911); medical degree 1915",
    ],
    [
      "Career",
      "1937–1951: Professor of Physiology, University of Cambridge; 1950–1955: President of the Royal Society",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Nerves carry information as small electrical signals. But the signal of a single nerve is very small and was hard to measure. How does the signal change when there is a strong stimulus?",
    },
    {
      title: "How he thought about it",
      body: "Using a cathode ray tube and vacuum tubes, Adrian amplified the electrical signals 5,000 times. This made it possible to examine the signals of just one sense organ and the single nerve fibre connected to it.",
    },
    {
      title: "How it was confirmed",
      body: "In 1928 it became clear that the size of the signal is always the same. With a strong stimulus, the signal does not become larger; instead the number of signals increases and more nerve fibres are brought into use. It also became clear that when a stimulus continues, the number of signals gradually falls and the sensation weakens.",
    },
  ],
  stories: [
    {
      title: "The map of the body differs between animals",
      body: "He found that the size of the areas of the brain that receive sensations differs from animal to animal. In humans and monkeys the areas for the face and hands are large, while in pigs most of the area serves nerves from the snout.",
    },
    {
      title: "Research on brain waves",
      body: "Later he studied the electrical activity of the brain. He examined the “brain waves” recorded by Berger of Germany in 1929, and opened new ways of studying diseases of the brain such as epilepsy.",
    },
    {
      title: "Fencing and mountaineering",
      body: "He was an expert fencer and loved mountaineering, a hobby he shared with his wife. He was also keenly interested in sailing and the arts, and rode around town by bicycle.",
    },
  ],
  impact: {
    lead: "The method of measuring nerve signals one fibre at a time became a foundation for studying the workings of nerves and the brain in numbers. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Amplifying the signal",
        value: "5,000 times",
        note: "He amplified the electrical signals of nerves using a cathode ray tube and vacuum tubes.",
      },
      {
        label: "The book “The Basis of Sensation”",
        value: "1927",
        note: "A book bringing together his research on sensation and nerve signals.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
