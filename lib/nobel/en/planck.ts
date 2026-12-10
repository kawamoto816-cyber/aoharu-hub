import type { NobelEn } from "./types";

// マックス・プランクの英語版。日本語のページ（laureates/planck.ts）の訳。新しい事実は足していない。

export const PLANCK_EN: NobelEn = {
  tagline:
    "Energy does not change smoothly; it is exchanged only in fixed small lumps (quanta). With this idea he opened the door to the physics of the 20th century, “quantum theory.”",
  photoAlt: "Black-and-white portrait photograph of an elderly man with glasses and a moustache",
  photoCaption: "Max Planck (about 1930)",
  data: [
    ["Born", "23 April 1858, Kiel, Germany"],
    ["Died", "4 October 1947, Göttingen, Germany"],
    [
      "Prize",
      "Nobel Prize in Physics 1918 (sole laureate). The 1918 prize was carried over with no laureate chosen that year, and he received it in 1919",
    ],
    ["Affiliation at the time", "University of Berlin (Germany)"],
    [
      "Education",
      "Studied in Munich and Berlin (taught by Kirchhoff and Helmholtz). 1879: doctorate in Munich",
    ],
    [
      "Career",
      "1880: lecturer at the University of Munich; after a professorship at the University of Kiel, 1889: professor at the University of Berlin (succeeding Kirchhoff; until 1926). Later president of the Kaiser Wilhelm Society",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "When iron is heated, it glows red and then whitish. The strength of each colour in the light given off by hot bodies (heat radiation) had been measured in detail by experiment. But when it was calculated with the physics of the time, the shorter the wavelength of the light, the stronger it became, growing without limit. Wien’s formula and Rayleigh’s formula agreed with only part of the experiments.",
    },
    {
      title: "How he thought about it",
      body: "Planck found a formula that fitted the experiments exactly, and thought about the reason for it. He then proposed that the energy of the small vibrating things that give off and take in light (oscillators) cannot take any value at all, but only separate values in steps of a fixed size, hν (h-nu). ν is the frequency, and h is a new constant, later called “Planck’s constant.” Planck published this idea in a paper in 1900.",
    },
    {
      title: "How it was confirmed",
      body: "At first the importance of this idea was not well understood. But when Einstein explained the photoelectric effect with it, and Bohr used it to explain the light given off by atoms, it became clear that the idea of the quantum holds throughout physics. The award ceremony speech calls Planck’s theory “the most important guiding star” for research in the new physics.",
    },
  ],
  stories: [
    {
      title: "A Nobel Prize one year late",
      body: "The 1918 physics prize was not awarded that year and, following the rules, was carried over for one year. Planck received the 1918 Nobel Prize in 1919. The award ceremony speech was given on 1 June 1920.",
    },
    {
      title: "A fine pianist",
      body: "Planck played the piano very well, and it is said that for a time he even thought of becoming a musician.",
    },
    {
      title: "One more constant",
      body: "According to the award ceremony speech, Planck’s formula contained two constants. One was Planck’s constant h; from the other, the number of molecules in a fixed amount of matter (one gram-molecule) could be found.",
    },
    {
      title: "A man who connected science",
      body: "Planck served for many years as secretary of the Prussian Academy of Sciences, and after retiring became president of the Kaiser Wilhelm Society (a body that promotes scientific research). Around the time of the First World War, he worked to keep up research cooperation across national borders.",
    },
  ],
  impact: {
    lead: "The idea of the quantum became the foundation of 20th-century physics. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "A turning point in physics",
        value: "The start of quantum theory",
        note: "The Nobel Foundation’s biographical page calls Planck’s discovery “a turning point in the history of physics,” and names Einstein’s explanation of the photoelectric effect as one of its applications.",
      },
      {
        label: "Guiding star",
        value: "Towards research in the new physics",
        note: "The award ceremony speech calls Planck’s theory the most important guiding star for research in the new physics.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of quantum theory. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
