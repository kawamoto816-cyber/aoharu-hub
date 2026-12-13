import type { NobelEn } from "./types";

// ジョン・マザーの英語版。日本語のページ（laureates/mather.ts）の訳。新しい事実は足していない。

export const MATHER_EN: NobelEn = {
  tagline:
    "A NASA physicist who used the COBE satellite to show that light from the early universe has exactly the form theory predicts. At six he realized there is no largest number.",
  data: [
    ["Born", "7 August 1946, Roanoke, Virginia, United States"],
    ["Prize", "Nobel Prize in Physics 2006 (one half each with Smoot)"],
    ["Affiliation at the time", "NASA Goddard Space Flight Center (United States)"],
    ["Education", "Swarthmore College; 1974 doctorate, University of California, Berkeley"],
    ["Career", "From 1974 research in New York; worked on COBE at NASA Goddard; later also on the James Webb Space Telescope"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Light released early in the universe still reaches us from every direction as the “cosmic microwave background.” Studying it precisely was expected to reveal what the early universe was like.",
    },
    {
      title: "How he thought about it",
      body: "On 18 November 1989 the COBE satellite was launched. The team including Mather and Smoot showed that this light has the “blackbody” form predicted by theory, and that it contains tiny variations in temperature (anisotropy).",
    },
    {
      title: "How it was confirmed",
      body: "These tiny variations are clues to how matter clumped together to form galaxies and stars. The Nobel Foundation’s announcement says this made cosmology a precise science and led to later missions such as WMAP and Planck.",
    },
  ],
  stories: [
    {
      title: "The largest number",
      body: "At about six he realized that since you can keep writing digits forever, you can never reach the largest number.",
    },
    {
      title: "Trilobite fossils",
      body: "On a day trip with his high-school science teacher he came back with bags of trilobite fossils.",
    },
  ],
  impact: {
    lead: "COBE’s observations opened the way to studying the beginning of the universe. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "COBE",
        value: "18 November 1989",
        note: "A satellite to study the cosmic microwave background was launched.",
      },
      {
        label: "Blackbody form",
        value: "1990s",
        note: "He showed the cosmic microwave background has a blackbody form.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
