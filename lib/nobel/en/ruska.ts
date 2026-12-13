import type { NobelEn } from "./types";

// エルンスト・ルスカの英語版。日本語のページ（laureates/ruska.ts）の訳。新しい事実は足していない。

export const RUSKA_EN: NobelEn = {
  tagline:
    "He used a magnetic coil as a “lens” for electrons and built the first electron microscope that could see things smaller than a light microscope can.",
  data: [
    ["Born", "25 December 1906, Heidelberg, Germany"],
    ["Died", "27 May 1988, West Berlin, Germany"],
    ["Prize", "Nobel Prize in Physics 1986 (one half of the prize)"],
    ["Affiliation at the time", "Fritz Haber Institute of the Max Planck Society (Berlin, Germany)"],
    ["Education", "From 1925 electronics at the technical college in Munich, later the technical college in Berlin (doctorate 1934)"],
    ["Career", "1933–37: a television company in Berlin; from 1949: Fritz Haber Institute (director of the Institute for Electron Microscopy from 1957)"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "With a light microscope, things smaller than the wavelength of light (about 4,000 ångströms) cannot be seen clearly. How can we see smaller things, such as atoms and molecules?",
    },
    {
      title: "How he thought about it",
      body: "A stream of electrons behaves like a wave much shorter than light. In the late 1920s Ruska found that a magnetic coil can act as a lens that focuses electrons. In 1933 he built the first electron microscope that showed things more clearly than a light microscope.",
    },
    {
      title: "How it was confirmed",
      body: "In 1939 electron microscopes were first mass-produced and sold. The Nobel Foundation’s announcement says they are used in biology, medicine and many other sciences, and can now distinguish details down to about 1 ångström.",
    },
  ],
  stories: [
    {
      title: "Studying electronics",
      body: "From autumn 1925 he studied electronics at the technical college in Munich, moving to Berlin two years later.",
    },
    {
      title: "In his first research",
      body: "As a student he found that putting an iron cap on a coil shortens the focal length of an electron lens. Lenses of this kind are still used in electron microscopes today.",
    },
    {
      title: "The 1933 microscope",
      body: "In 1933 he built the first electron microscope that showed things more clearly than a light microscope.",
    },
  ],
  impact: {
    lead: "The electron microscope became a tool for seeing a tiny world invisible to light. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "The first electron microscope",
        value: "1933",
        note: "He used a magnetic coil as an electron lens and built a microscope sharper than a light microscope.",
      },
      {
        label: "Electron microscopes on sale",
        value: "1939",
        note: "The Nobel Foundation’s announcement calls the first mass-produced electron microscope of 1939 the real breakthrough.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
