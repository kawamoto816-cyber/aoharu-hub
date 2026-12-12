import type { NobelEn } from "./types";

// アーサー・コンプトンの英語版。日本語のページ（laureates/compton.ts）の訳。新しい事実は足していない。
// 3つ目の話の「原子力の研究にもかかわった」は訳していない（ノーベル賞ページの決まり）。

export const COMPTON_EN: NobelEn = {
  tagline:
    "He found that when X-rays strike electrons, the wavelength of the scattered X-rays becomes longer. This showed clearly that light behaves as “particles.”",
  photoAlt: "Black-and-white portrait photograph of a man",
  photoCaption: "Arthur Compton (1927)",
  data: [
    ["Born", "10 September 1892, Wooster, Ohio, United States"],
    ["Died", "15 March 1962, Berkeley, California, United States"],
    [
      "Prize",
      "Nobel Prize in Physics 1927 (one half each with C. T. R. Wilson)",
    ],
    ["Affiliation at the time", "University of Chicago"],
    [
      "Education",
      "College of Wooster (graduated 1913); Princeton University (doctorate 1916)",
    ],
    [
      "Career",
      "1920: Professor, Washington University in St. Louis; 1923: Professor, University of Chicago; 1945: returned to St. Louis as Chancellor",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Einstein had reasoned that light is made of small particles called “photons” (quanta of light). But light usually behaves as a wave. Does light such as X-rays really behave as particles too?",
    },
    {
      title: "How he thought about it",
      body: "From 1918 Compton studied how X-rays scatter when they strike matter. In 1922 he directed X-rays at electrons and examined the scattered X-rays in detail.",
    },
    {
      title: "How it was confirmed",
      body: "The scattered X-rays had a longer wavelength. This was because part of the energy of the X-ray photon had passed to the electron. It was confirmed that photons collide according to the laws of mechanics. This phenomenon is called the “Compton effect.”",
    },
  ],
  stories: [
    {
      title: "Electrons seen in the cloud chamber",
      body: "C. T. R. Wilson, who shared the prize, made the paths of the recoiling electrons visible with an instrument called the cloud chamber, and so supported the Compton effect.",
    },
    {
      title: "Studying cosmic rays around the world",
      body: "From 1930 to 1940 he studied, all over the world, how the strength of “cosmic rays” arriving from space differs from place to place. He showed that the strength varies not with latitude on the map but with the latitude of the Earth’s magnet (geomagnetic latitude).",
    },
    {
      title: "His brother and his hobbies",
      body: "His brother Karl served as President of the Massachusetts Institute of Technology (MIT). His hobbies were tennis, astronomy, photography and music.",
    },
  ],
  impact: {
    lead: "The Compton effect became an important experiment showing that light is both a wave and a particle. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Discovery of the Compton effect",
        value: "1922",
        note: "He found that when X-rays strike electrons, the wavelength becomes longer.",
      },
      {
        label: "World survey of cosmic rays",
        value: "1930–1940",
        note: "He showed that the strength of cosmic rays varies with geomagnetic latitude.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
