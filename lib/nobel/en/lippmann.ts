import type { NobelEn } from "./types";

// ガブリエル・リップマンの英語版。日本語のページ（laureates/lippmann.ts）の訳。新しい事実は足していない。

export const LIPPMANN_EN: NobelEn = {
  tagline:
    "He devised a way of keeping colour in a photograph using no paints or dyes, only the overlapping of light waves (interference). He placed a mirror of mercury behind the light-sensitive plate and let light itself record the colour.",
  photoAlt:
    "Black-and-white photograph of a man with glasses and a moustache in a laboratory, holding a glass plate up to the light to look at it",
  photoCaption: "Lippmann in his laboratory (1908)",
  data: [
    ["Born", "16 August 1845, Hollerich, Luxembourg (his parents were French)"],
    ["Died", "13 July 1921, at sea on the way back from North America"],
    ["Prize", "Nobel Prize in Physics 1908 (sole laureate)"],
    ["Affiliation at the time", "Sorbonne, Paris"],
    ["Education", "1858: Lycée Napoléon; later the École Normale Supérieure"],
    [
      "Career",
      "1878: Faculty of Science of the University of Paris; 1883: professor of mathematical physics; 1886: professor of experimental physics",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "To keep colour in a photograph, colouring materials such as dyes are normally used. Lippmann wondered whether colour could be recorded by the properties of light itself, without using colouring materials.",
    },
    {
      title: "How he thought about it",
      body: "Mercury is placed behind the light-sensitive film to act as a mirror. When the incoming light and the light reflected by the mirror overlap, a wave that does not move (a standing wave) is formed. The spacing of its crests and troughs is half the wavelength of the light.",
    },
    {
      title: "How it was confirmed",
      body: "On development, thin layers of silver are lined up inside the film at a spacing that matches the colour of the light. When this plate is viewed, the reflected light overlaps and the original colours are seen. Lippmann presented this method to the Academy of Sciences in Paris in 1891.",
    },
  ],
  stories: [
    {
      title: "His marks were not good",
      body: "His marks at school were not very good. Because he studied only what interested him, he once even failed the examination to qualify as a teacher.",
    },
    {
      title: "A very sensitive electrometer",
      body: "At Heidelberg in Germany he studied the relation between electricity and the behaviour of liquids in narrow tubes (capillary phenomena), and made a very sensitive “capillary electrometer.”",
    },
    {
      title: "Photographing the stars held still",
      body: "He also invented the “coelostat,” a device with which the image of the stars, which move across the sky, can be photographed while held still.",
    },
    {
      title: "It did not spread, but",
      body: "According to the Nobel Foundation’s page, this method never came into wide use, but it lived on as an experiment in physics.",
    },
  ],
  impact: {
    lead: "A way of keeping colour without dyes showed in visible form that light is a wave. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Presentation",
        value: "1891",
        note: "He presented the method of colour photography using interference to the Academy of Sciences in Paris.",
      },
      {
        label: "Spacing of the silver layers",
        value: "Half the wavelength",
        note: "The spacing of the crests and troughs of the standing wave is half the wavelength of the incoming light.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of Lippmann’s colour photography. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
