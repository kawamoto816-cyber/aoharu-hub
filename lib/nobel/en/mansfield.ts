import type { NobelEn } from "./types";

// ピーター・マンスフィールドの英語版。日本語のページ（laureates/mansfield.ts）の訳。新しい事実は足していない。

export const MANSFIELD_EN: NobelEn = {
  tagline:
    "A British physicist who developed fast ways to turn nuclear magnetic resonance signals into images. He left school at 15 to work and later studied at university.",
  data: [
    ["Born", "9 October 1933, London, United Kingdom"],
    ["Died", "8 February 2017"],
    ["Prize", "Nobel Prize in Physiology or Medicine 2003 (one half each with Lauterbur)"],
    ["Affiliation at the time", "University of Nottingham (United Kingdom)"],
    ["Education", "Left school at 15 to work; from 1956 Queen Mary College, University of London; doctorate"],
    ["Career", "A rocket research department; 1962–64 University of Illinois; from 1964 University of Nottingham"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Hydrogen nuclei behave like tiny compass needles in a strong magnet. When knocked over by radio waves, they give off weak signals as they return (nuclear magnetic resonance, shown in 1946).",
    },
    {
      title: "How he thought about it",
      body: "In the early 1970s Lauterbur showed that giving the magnetic field a variation in strength by position (a gradient) makes it possible to build two-dimensional images from the signals. Mansfield developed ways to analyze these signals quickly and turn them into images.",
    },
    {
      title: "How it was confirmed",
      body: "About ten years later, MRI (magnetic resonance imaging) began to be used in hospitals. The Nobel Foundation’s announcement says it is used to examine the brain and spinal cord, assess how far cancer has spread and plan surgery, with about 60 million exams performed in 2002.",
    },
  ],
  stories: [
    {
      title: "Loving rockets",
      body: "He was interested in rockets from boyhood, which led to his first job.",
    },
    {
      title: "Measuring Earth’s field",
      body: "As a student he built a portable NMR device to measure Earth’s magnetic field.",
    },
    {
      title: "Crunchy eyelids",
      body: "Walking in Illinois on a morning of about −20 °C, his eyelids crunched when he blinked.",
    },
  ],
  impact: {
    lead: "MRI became an important way to see inside the body without surgery. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Fast imaging",
        value: "Early 1970s",
        note: "He developed ways to quickly turn signals into images.",
      },
      {
        label: "MRI exams",
        value: "2002",
        note: "About 60 million MRI exams were performed in a year.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
