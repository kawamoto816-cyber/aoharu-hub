import type { NobelEn } from "./types";

// リヒャルト・エルンストの英語版。日本語のページ（laureates/rernst.ts）の訳。新しい事実は足していない。

export const RERNST_EN: NobelEn = {
  tagline:
    "A chemist who made NMR, which uses atomic nuclei as tiny magnets to study molecules, far more sensitive and detailed. He also played the cello.",
  data: [
    ["Born", "14 August 1933, Winterthur, Switzerland"],
    ["Died", "4 June 2021, Winterthur, Switzerland"],
    ["Prize", "Nobel Prize in Chemistry 1991 (sole laureate)"],
    ["Affiliation at the time", "Swiss Federal Institute of Technology (ETH, Zurich, Switzerland)"],
    ["Education", "Chemistry at ETH Zurich; 1962: doctorate"],
    ["Career", "1962–68: Varian Associates, United States; from 1968 leader of the NMR research group at ETH Zurich"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Atomic nuclei behave like tiny magnets, so when placed in a strong magnet and hit with radio waves they respond at particular frequencies (nuclear magnetic resonance, NMR). These frequencies shift slightly depending on the neighboring atoms, so the structure of molecules can be studied. But earlier methods had low sensitivity.",
    },
    {
      title: "How he thought about it",
      body: "In 1966, instead of slowly sweeping the radio waves, Ernst used short, strong radio pulses many times, added up the signals by computer and calculated (Fourier transformation). Sensitivity improved tenfold, sometimes a hundredfold.",
    },
    {
      title: "How it was confirmed",
      body: "In 1975–76 he showed a method of two-dimensional NMR, making it possible to study large molecules such as proteins. The Nobel Foundation’s announcement says NMR is used in practically all branches of chemistry and also led to a method for making images of cross-sections of the body.",
    },
  ],
  stories: [
    {
      title: "A chemist rather than a composer",
      body: "At about 13 he became absorbed in chemistry experiments, read every chemistry book he could find, and decided to become a chemist rather than a composer.",
    },
    {
      title: "Playing the cello",
      body: "In high school he played the cello in chamber and church music and tried composing.",
    },
    {
      title: "Paintings from Nepal",
      body: "A visit to Nepal in 1968 began a lifelong love of Asian art, such as Tibetan scroll paintings (thangkas).",
    },
  ],
  impact: {
    lead: "Advances in NMR created an important tool for studying the structure of molecules. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Fourier transform NMR",
        value: "1966",
        note: "Using short radio pulses and computer calculation, he made NMR 10–100 times more sensitive.",
      },
      {
        label: "Two-dimensional NMR",
        value: "1975–1976",
        note: "He showed a two-dimensional NMR method that can study large molecules.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
