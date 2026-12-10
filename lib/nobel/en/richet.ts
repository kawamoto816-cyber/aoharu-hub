import type { NobelEn } from "./types";

// シャルル・リシェの英語版。日本語のページ（laureates/richet.ts）の訳。新しい事実は足していない。

export const RICHET_EN: NobelEn = {
  tagline:
    "He found that a small dose of poison that did nothing the first time could, when given a second time some while later, cause a violent reaction, and he named this “anaphylaxis.” It was of great importance for understanding allergy.",
  photoAlt: "Black-and-white portrait of a man with a moustache, his arms folded",
  photoCaption: "Charles Richet (about 1913)",
  data: [
    ["Born", "26 August 1850, Paris, France"],
    ["Died", "4 December 1935, Paris"],
    ["Prize", "Nobel Prize in Physiology or Medicine 1913 (sole laureate)"],
    ["Affiliation at the time", "Faculty of Medicine, University of Paris (Sorbonne)"],
    ["Education", "1869: doctor of medicine; 1878: doctor of science"],
    [
      "Career",
      "From 1887: professor of physiology at the Faculty of Medicine, University of Paris. 1878–1902: editor of a scientific journal",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "The body sometimes gains the power to protect itself (immunity) against a cause of disease that has entered it once. Then, when the same thing enters a second time, is the body always protected?",
    },
    {
      title: "How he thought about it",
      body: "In 1902 Richet, together with Portier, experimented with protein poisons from animals and plants. According to the award ceremony speech, when only a little was injected the first time, the animals hardly reacted. But when, two to three weeks later, the same small amount was injected again, a violent reaction occurred.",
    },
    {
      title: "How it was confirmed",
      body: "Richet named this phenomenon, in which the body becomes sensitive instead of being protected (prophylaxis), “anaphylaxis.” When the two injections were given at the same time or within a few days, no reaction occurred. In 1912 he wrote a book summing this up.",
    },
  ],
  stories: [
    {
      title: "Passing on immunity with serum",
      body: "In 1888 he showed by experiment that immunity could be passed to another animal using serum (the liquid part of the blood). In 1890 he gave a treatment against tuberculosis in which serum was injected into people.",
    },
    {
      title: "A great dictionary",
      body: "From 1895 to 1912 he worked on editing a dictionary of physiology and brought out nine volumes.",
    },
    {
      title: "Over 4,000 papers",
      body: "According to the biographical page, by 1913 there were more than 4,000 papers on anaphylaxis.",
    },
  ],
  impact: {
    lead: "The discovery of anaphylaxis was of great importance for understanding allergy. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Papers on anaphylaxis",
        value: "Over 4,000",
        note: "The number of papers written on anaphylaxis as of 1913.",
      },
      {
        label: "Time until the reaction",
        value: "Two to three weeks later",
        note: "After a small first injection, a violent reaction occurred with the second injection two to three weeks later.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of the research on anaphylaxis. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
