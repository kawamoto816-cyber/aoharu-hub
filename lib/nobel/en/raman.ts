import type { NobelEn } from "./types";

// C.V.ラマンの英語版。日本語のページ（laureates/raman.ts）の訳。新しい事実は足していない。

export const RAMAN_EN: NobelEn = {
  tagline:
    "An Indian physicist who found that the light scattered by a substance contains a very small amount of light whose colour has changed. That light became a clue to the shape of molecules.",
  photoAlt:
    "Black-and-white portrait photograph of Raman wearing a white turban, a suit and a tie",
  photoCaption: "C. V. Raman (1930)",
  data: [
    ["Born", "7 November 1888, Tiruchirappalli, India"],
    ["Died", "21 November 1970, Bangalore, India"],
    ["Prize", "Nobel Prize in Physics 1930 (sole laureate)"],
    ["Affiliation at the time", "Calcutta University (India)"],
    [
      "Education",
      "1902: entered Presidency College, Madras. B.A. in 1904 (first place and the gold medal in physics); M.A. in 1907",
    ],
    [
      "Career",
      "1907: worked in the Finance Department of the Indian Government while doing experiments at a laboratory in Calcutta. 1917: Professor of Physics, Calcutta University; 1933: Professor, Indian Institute of Science, Bangalore; from 1948: director of the Raman Institute, which he founded himself",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "When light strikes small particles such as those of air or water, it is scattered in all directions. Rayleigh and others had explained that the sky looks blue because of this scattering. In scattering of this kind, the scattered light normally has the same colour (the same wavelength) as the original light. Raman turned his attention to deviations from the rules of scattering that could not be fully explained.",
    },
    {
      title: "How he thought about it",
      body: "From around 1922 Raman, together with his colleagues, kept studying the scattering of light by liquids and gases. He narrowed the strong light of a mercury lamp to a single colour with filters, shone it on a substance, and examined the scattered light with a “spectrograph,” an instrument that separates light into its colours. On 28 February 1928 he found new, sharp lines appearing on both sides of the line of the original light. The scattered light contained colours that were not in the original light.",
    },
    {
      title: "How it was confirmed",
      body: "Raman examined many substances and confirmed that the same thing happens in all of them. When the original line was shifted, the new lines moved with it, keeping the same spacing. Raman explained this with the quantum idea: energy is exchanged between the light and the molecules. The discovery was published in an Indian physics journal under the title “A new radiation.”",
    },
  ],
  stories: [
    {
      title: "Research while working in a government office",
      body: "After university, Raman worked in the Finance Department of the Indian Government. During that time he continued his research in the laboratory of the Indian Association for the Cultivation of Science in Calcutta. In 1917 he became the new Professor of Physics at Calcutta University.",
    },
    {
      title: "Research on the violin too",
      body: "Throughout his life Raman studied both light (optics) and sound (acoustics). His work includes research on how instruments of the violin family produce sound.",
    },
    {
      title: "He founded a journal and an institute",
      body: "In 1926 Raman started the physics journal Indian Journal of Physics and served as its editor. From 1948 he was director of the Raman Institute in Bangalore, which he founded and paid for himself.",
    },
    {
      title: "The light of diamonds and pearls",
      body: "Raman studied light and colour widely, including the light of diamonds and of things that shimmer with changing colours such as opals and pearls, as well as how the human eye works.",
    },
  ],
  impact: {
    lead: "The Raman effect became a new tool for looking inside matter. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Knowing the shape of molecules",
        value: "Of very great importance",
        note: "The award ceremony speech says that the discovery of the Raman lines proved to be of very great importance for knowledge of the structure of molecules.",
      },
      {
        label: "A new way into the structure of matter",
        value: "Even vibrations hard to study by infrared",
        note: "The award ceremony speech says that the Raman effect made it possible to study molecular vibrations that are difficult to examine with infrared light, opening a new way to learn the structure of matter.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
