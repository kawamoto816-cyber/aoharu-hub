import type { NobelEn } from "./types";

// アルバート・マイケルソンの英語版。日本語のページ（laureates/michelson.ts）の訳。新しい事実は足していない。

export const MICHELSON_EN: NobelEn = {
  tagline:
    "He built the interferometer, an instrument that uses “interference,” in which light waves overlap and strengthen or weaken one another. With the wavelength of light as his yardstick he measured with great precision the length of the metre, the speed of light and even the size of a star.",
  photoAlt:
    "Black-and-white photograph of a seated man with a moustache, in naval uniform and cap",
  photoCaption: "Albert Michelson (1918, in naval uniform)",
  data: [
    ["Born", "19 December 1852, Strelno, Prussia (now Strzelno, Poland)"],
    ["Died", "9 May 1931, Pasadena, California, USA"],
    ["Prize", "Nobel Prize in Physics 1907 (sole laureate)"],
    ["Affiliation at the time", "University of Chicago"],
    [
      "Education",
      "United States Naval Academy. Graduated in 1873 and later taught physics and chemistry at the same academy",
    ],
    [
      "Career",
      "1883: Case School of Applied Science; 1890: Clark University; 1892: professor of physics at the University of Chicago (first head of the department). From 1929 at the Mount Wilson Observatory",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "The wavelength of light is very short and cannot be measured with an ordinary ruler. A way of measuring the speed of light and lengths more accurately was wanted.",
    },
    {
      title: "How he thought about it",
      body: "Michelson built an instrument (the interferometer) that splits light in two with a mirror that lets only half the light through, sends the two parts along separate paths, and then brings them together again. If the lengths of the two paths differ only slightly, the light strengthens or weakens itself and a pattern of fringes appears. By counting the fringes, a length can be measured in units of the wavelength of light.",
    },
    {
      title: "How it was confirmed",
      body: "At the request of the International Committee for Weights and Measures, he measured the length of the metre in wavelengths of the light given off by the substance cadmium. The result was 1 metre = 1,553,164.03 wavelengths. The difference from the value later measured by another method at the International Bureau of Weights and Measures in Paris was 0.1 wavelength (0.00006 mm). The award ceremony speech praises him for showing for the first time that the metre can be verified, and reproduced, by the wavelength of light.",
    },
  ],
  stories: [
    {
      title: "To America at the age of two",
      body: "He was born in Prussia and moved to America with his family when he was two. He grew up in Virginia City, Nevada, and in San Francisco.",
    },
    {
      title: "From the navy to physics",
      body: "He graduated from the United States Naval Academy and, after two years at sea, taught physics and chemistry at the academy. In 1880 he studied in Europe, in Berlin, Paris and elsewhere, and in 1883 he left the navy and became a university professor.",
    },
    {
      title: "The experiment with Morley",
      body: "Together with the chemist Morley, he used the interferometer to investigate whether the motion of the Earth affects the speed of light. According to the Nobel Foundation’s biography, this research showed that light travels at the same speed in any inertial frame (on anything moving at constant velocity).",
    },
    {
      title: "Measuring the size of a star",
      body: "In 1920, with an instrument developed from the interferometer, he measured the diameter of Betelgeuse in Orion. It is regarded as the first measurement of the size of a star that can be called accurate.",
    },
  ],
  impact: {
    lead: "The idea of using the wavelength of light as a yardstick became the foundation of precise measurement of length. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "One metre",
        value: "1,553,164.03 wavelengths",
        note: "The length of one metre measured in wavelengths of cadmium light. The difference from the value by another method was 0.1 wavelength (0.00006 mm).",
      },
      {
        label: "The size of a star",
        value: "1920",
        note: "With a development of the interferometer he measured the diameter of Betelgeuse.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of the interferometer or of precision measurement. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
