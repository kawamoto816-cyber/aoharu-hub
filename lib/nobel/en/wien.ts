import type { NobelEn } from "./types";

// ヴィルヘルム・ヴィーンの英語版。日本語のページ（laureates/wien.ts）の訳。新しい事実は足していない。

export const WIEN_EN: NobelEn = {
  tagline:
    "He studied the light given off by hot bodies (heat radiation) and found the “displacement law”: as the temperature rises, the wavelength of the strongest light shifts towards the shorter side. He opened the way to Planck’s idea of the quantum.",
  photoAlt: "Old black-and-white portrait photograph of a man with a moustache",
  photoCaption: "Wilhelm Wien (1911)",
  data: [
    ["Born", "13 January 1864, East Prussia"],
    ["Died", "30 August 1928, Munich, Germany"],
    ["Prize", "Nobel Prize in Physics 1911 (sole laureate)"],
    ["Affiliation at the time", "University of Würzburg"],
    [
      "Education",
      "University of Göttingen and University of Berlin. Studied in Helmholtz’s laboratory; 1886: doctorate",
    ],
    [
      "Career",
      "Professor of physics at Aachen (1896), Giessen (1899), Würzburg (1900) and Munich (1920)",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "A hot body gives off light (heat radiation). Depending on the temperature, light of which colour (wavelength) comes out, and how strongly? The rule for this was not yet known.",
    },
    {
      title: "How he thought about it",
      body: "In 1893 Wien announced the “displacement law” in a paper on the theory of heat radiation. It is a law that gives the relation between the temperature and the wavelength of the strongest radiation. The award ceremony speech explains that as the temperature rises, the strongest radiation shifts towards shorter wavelengths.",
    },
    {
      title: "How it was confirmed",
      body: "After that he also gave a formula for how the radiation of a black body is divided among the wavelengths. This formula agreed well with experiment at short wavelengths, but not at long wavelengths. In 1900 Planck published a formula that agreed well at long wavelengths too.",
    },
  ],
  stories: [
    {
      title: "He was expected to take over the farm",
      body: "His father was a landowning farmer, and Wien too was expected to live on the farm. But because of an economic crisis and his feeling for what he himself wanted to do, he went on to university. When his father fell ill, he helped manage the family land from 1886 to 1890.",
    },
    {
      title: "To the gates of the quantum",
      body: "According to the biographical page, Wien’s research opened the way for Planck to solve the problem of radiation with the idea of the quantum. The physicist Laue said, “He led us to the very gates of quantum physics.”",
    },
    {
      title: "Cathode rays and canal rays",
      body: "He confirmed that cathode rays are made of fast particles carrying negative electricity (electrons), and put those particles at about 2,000 times lighter than a hydrogen atom. He also studied “canal rays,” which carry positive electricity.",
    },
  ],
  impact: {
    lead: "The laws of heat radiation became one of the starting points from which quantum physics was born. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Displacement law",
        value: "1893",
        note: "He gave the relation between the temperature and the wavelength of the strongest radiation.",
      },
      {
        label: "Lightness of the electron",
        value: "About 1/2,000 of a hydrogen atom",
        note: "He examined the mass of the particles of cathode rays by a method different from Thomson’s.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of the laws of heat radiation. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
