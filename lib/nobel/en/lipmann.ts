import type { NobelEn } from "./types";

// フリッツ・リップマンの英語版。日本語のページ（laureates/lipmann.ts）の訳。新しい事実は足していない。

export const LIPMANN_EN: NobelEn = {
  tagline:
    "He found and named “coenzyme A,” an important substance that assists enzymes in the reactions by which cells turn nutrients into energy.",
  photoAlt:
    "Black-and-white portrait photograph of a man in a suit, with a signature below",
  photoCaption: "Fritz Lipmann (1953)",
  data: [
    ["Born", "12 June 1899, Königsberg, Germany"],
    ["Died", "24 July 1986"],
    [
      "Prize",
      "Nobel Prize in Physiology or Medicine 1953 (with Krebs; one half)",
    ],
    [
      "Affiliation at the time",
      "Harvard Medical School and Massachusetts General Hospital (United States)",
    ],
    [
      "Education",
      "Medicine at the universities of Königsberg, Berlin and Munich (1917–1922); M.D. 1924; Ph.D., Berlin, 1927",
    ],
    [
      "Career",
      "1926: assistant in Meyerhof’s laboratory; 1932: Copenhagen; 1939: Cornell Medical School; 1941: Massachusetts General Hospital; 1949: Professor, Harvard Medical School; 1957: Rockefeller Institute",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "In 1937 Krebs presented the whole of the “citric acid cycle,” in which nutrients are converted into energy-rich substances. But a certain substance that carries forward an important step in it had not yet been found.",
    },
    {
      title: "How he thought about it",
      body: "Reactions inside the cell are assisted by proteins called enzymes. That substance was expected to join with a protein to act as an enzyme and carry forward an important step of the reaction.",
    },
    {
      title: "How it was confirmed",
      body: "In 1946 Lipmann found the substance, explained how it works, and named it “coenzyme A.” This discovery opened up many new research questions.",
    },
  ],
  stories: [
    {
      title: "Drawn in by a chemistry course",
      body: "When he had just begun studying medicine, a chemistry course he took at the University of Königsberg made a strong impression on him. In 1923 he moved from medicine to biochemistry.",
    },
    {
      title: "In Meyerhof’s laboratory",
      body: "From 1926 he was an assistant in Meyerhof’s laboratory in Berlin, and in 1927 he moved with his teacher to Heidelberg, where he studied the chemistry of muscle.",
    },
    {
      title: "Laboratories in several countries",
      body: "He continued his research in laboratories in several countries, including the Rockefeller Institute in New York and the laboratory of the Carlsberg Foundation in Copenhagen.",
    },
  ],
  impact: {
    lead: "He found a substance that assists the reactions by which cells extract energy from nutrients, and it became the starting point for much research. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Coenzyme A",
        value: "1946",
        note: "He found and named the substance that carries forward an important step of the citric acid cycle.",
      },
      {
        label: "Research that spread",
        value: "Late 1940s to early 1950s",
        note: "The many questions opened up by the discovery of coenzyme A attracted attention.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
