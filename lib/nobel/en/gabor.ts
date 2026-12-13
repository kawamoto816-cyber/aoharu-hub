import type { NobelEn } from "./types";

// デニス・ガボールの英語版。日本語のページ（laureates/gabor.ts）の訳。新しい事実は足していない。

export const GABOR_EN: NobelEn = {
  tagline:
    "A Hungarian-born physicist who invented “holography,” which uses the overlapping of light waves (interference) to record images with depth.",
  data: [
    ["Born", "5 June 1900, Budapest, Hungary"],
    ["Died", "8 February 1979"],
    ["Prize", "Nobel Prize in Physics 1971 (sole laureate)"],
    ["Affiliation at the time", "Imperial College (London, United Kingdom)"],
    [
      "Education",
      "1924: graduated from the Technical University of Berlin; 1927: doctorate in electrical engineering",
    ],
    [
      "Career",
      "1927: Siemens; 1934: research laboratory of a British electrical company; from 1949: Imperial College (until 1967)",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Photography was born in the 19th century, but a photograph shows a flat (two-dimensional) image.",
    },
    {
      title: "How he thought about it",
      body: "Gabor devised a method using the overlapping of light waves (interference) and light whose crests and troughs are in step (coherence). Light that has struck an object is recorded on film together with light that has not struck the object (the reference beam).",
    },
    {
      title: "How it was confirmed",
      body: "When only the reference beam is shone on the developed film, the light is bent and an image with depth appears. The Nobel Foundation’s “Facts” page dates this discovery to 1951, while his own biography dates the basic experiment to 1948. Later, with the arrival of the laser, holography spread around the world.",
    },
  ],
  stories: [
    {
      title: "A laboratory at home",
      body: "As a child he and his brother set up a small laboratory at home and repeated experiments with radio, X-rays and radioactivity, which were new at the time.",
    },
    {
      title: "Taken with physics at 15",
      body: "At the age of 15 he suddenly fell in love with physics, learned calculus and worked through a physics textbook on his own.",
    },
    {
      title: "Born from the electron microscope",
      body: "Holography was originally born of an attempt to improve the electron microscope. He wrote that it was an unexpected discovery. In 1933 he left Germany and moved to Britain.",
    },
  ],
  impact: {
    lead: "He opened a way of recording images with depth. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Holography",
        value: "Experiment 1948; discovery 1951",
        note: "He found a way of making images with depth using the interference of light (the year differs between sources).",
      },
      {
        label: "Spread by the laser",
        value: "Around the world",
        note: "After the laser was invented, optical holography spread around the world.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
