import type { NobelEn } from "./types";

// イェンス・スコウの英語版。日本語のページ（laureates/skou.ts）の訳。新しい事実は足していない。

export const SKOU_EN: NobelEn = {
  tagline:
    "A Danish physician-scientist who first found the “pump” enzyme that keeps sodium and potassium in balance inside and outside cells.",
  data: [
    ["Born", "8 October 1918, Lemvig, Denmark"],
    ["Died", "28 May 2018, Aarhus, Denmark"],
    ["Prize", "Nobel Prize in Chemistry 1997 (one half of the prize)"],
    ["Affiliation at the time", "Aarhus University (Denmark)"],
    ["Education", "1944: medical degree, University of Copenhagen; 1954: doctorate, Aarhus University"],
    ["Career", "From 1947: Institute of Physiology, Aarhus University; 1963: professor of physiology; retired 1988"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Cells have more potassium inside and more sodium outside. Keeping this difference needs energy from ATP. But the mechanism responsible was not known.",
    },
    {
      title: "How he thought about it",
      body: "In 1957 Skou found an enzyme (the sodium–potassium pump) that uses ATP energy to carry sodium out and potassium in. It was the first discovery of an enzyme that carries ions.",
    },
    {
      title: "How it was confirmed",
      body: "The Nobel Foundation’s announcement says this pump, at rest, uses a third of all the ATP the body makes. A similar pump is the target of medicines for stomach ulcers.",
    },
  ],
  stories: [
    {
      title: "Playing in a timber yard",
      body: "As a child, the family’s timber yard was a wonderful playground.",
    },
    {
      title: "A path chosen at tennis",
      body: "In summer 1937, while playing tennis, a medical student persuaded him to study medicine.",
    },
    {
      title: "No research training",
      body: "He said he had no scientific training when he joined the institute of physiology in 1947.",
    },
  ],
  impact: {
    lead: "The discovery of the ion pump greatly advanced understanding of how cells work. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "The sodium–potassium pump",
        value: "1957",
        note: "He first found an enzyme that carries ions using ATP energy.",
      },
      {
        label: "A third of the ATP",
        value: "At rest",
        note: "The Nobel Foundation’s announcement says the pump uses a third of the ATP made at rest.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
