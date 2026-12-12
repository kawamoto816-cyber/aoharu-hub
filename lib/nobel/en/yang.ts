import type { NobelEn } from "./types";

// 楊振寧（ヤン）の英語版。日本語のページ（laureates/yang.ts）の訳。新しい事実は足していない。

export const YANG_EN: NobelEn = {
  tagline:
    "Together with Tsung-Dao Lee, he put forward the theory that the idea that the laws of physics are the same in a mirror-image world might not hold for the weak force (the weak interaction).",
  photoAlt:
    "Black-and-white photograph of a man in a tailcoat and white bow tie",
  photoCaption: "Chen Ning Yang (1957, at the award ceremony)",
  data: [
    ["Born", "22 September 1922, Hefei, Anhui, China"],
    ["Died", "18 October 2025 (biographical page)"],
    ["Prize", "Nobel Prize in Physics 1957 (with Tsung-Dao Lee; one half)"],
    [
      "Affiliation at the time",
      "Institute for Advanced Study, Princeton (United States)",
    ],
    [
      "Education",
      "1942: National Southwest Associated University, Kunming; 1944: master’s degree, Tsinghua University; 1948: doctorate, University of Chicago",
    ],
    [
      "Career",
      "1949: Institute for Advanced Study, Princeton; 1955: Professor at the same institute",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Physicists had long believed that nature has various “symmetries”: that the same laws of physics should hold in a “mirror world” in which right and left are swapped and matter is swapped for antimatter. But the way certain elementary particles decay cast doubt on this.",
    },
    {
      title: "How he thought about it",
      body: "In 1956 Chen Ning Yang and Tsung-Dao Lee worked out the theory that the law of left–right symmetry is violated in the weak force (the weak interaction).",
    },
    {
      title: "How it was confirmed",
      body: "When the direction in which electrons are emitted was measured in the beta decay of cobalt nuclei, the theory was confirmed to be correct.",
    },
  ],
  stories: [
    {
      title: "Growing up on a university campus",
      body: "He grew up on the campus of Tsinghua University, where his father was a professor of mathematics.",
    },
    {
      title: "Under Fermi in Chicago",
      body: "In 1946 he entered the University of Chicago in the United States, where he did research under the influence of Fermi.",
    },
    {
      title: "Known as “Frank”",
      body: "He was also called “Frank” or “Franklin.” He was a quiet, modest man who did his research taking hardly any holidays.",
    },
  ],
  impact: {
    lead: "He showed by theory that a symmetry of nature is violated in the weak force, greatly advancing research on elementary particles. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "The theory of parity",
        value: "1956",
        note: "He put forward the theory that left–right symmetry is violated in the weak force.",
      },
      {
        label: "The confirming experiment",
        value: "Beta decay of cobalt",
        note: "The theory was confirmed by measuring the direction in which the electrons travel.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
