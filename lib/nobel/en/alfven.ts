import type { NobelEn } from "./types";

// ハンネス・アルヴェーンの英語版。日本語のページ（laureates/alfven.ts）の訳。新しい事実は足していない。

export const ALFVEN_EN: NobelEn = {
  tagline:
    "A Swedish physicist who, starting from thinking about how the aurora works, founded “magnetohydrodynamics,” the study of how the motion of plasma, electric currents and magnetic fields are related.",
  data: [
    ["Born", "30 May 1908, Norrköping, Sweden"],
    ["Died", "2 April 1995"],
    ["Prize", "Nobel Prize in Physics 1970 (one half)"],
    [
      "Affiliation at the time",
      "Royal Institute of Technology (Stockholm, Sweden)",
    ],
    ["Education", "From 1926: Uppsala University; 1934: doctorate"],
    [
      "Career",
      "1937: Nobel Institute for Physics, Stockholm; from 1940: Professor at the Royal Institute of Technology (theory of electricity, electronics, plasma physics)",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "The aurora forms when a stream of electrically charged particles flying from the Sun strikes the Earth’s magnetic field. This stream of particles is an example of matter in a special state called “plasma.”",
    },
    {
      title: "How he thought about it",
      body: "Plasma is a gas of electrons and ions (electrically charged atoms) formed at high temperatures. From the late 1930s Alfvén worked on a theory of the aurora.",
    },
    {
      title: "How it was confirmed",
      body: "From the theory of the aurora grew “magnetohydrodynamics,” a theory dealing with the relations between the motion of plasma, electric currents and electric fields, and magnetic fields.",
    },
  ],
  stories: [
    {
      title: "Parents who were doctors",
      body: "His father, Johannes, and his mother, Anna-Clara, were both physicians.",
    },
    {
      title: "Studying in Uppsala",
      body: "He entered Uppsala University in 1926, took his doctorate in 1934 and became a lecturer in physics at the same university.",
    },
    {
      title: "Books on the cosmos and the solar system",
      body: "He wrote the books Cosmical Electrodynamics in 1948 and On the Origin of the Solar System in 1956.",
    },
  ],
  impact: {
    lead: "Starting from how the aurora works, he opened up a theory for studying plasma. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Magnetohydrodynamics",
        value: "From the late 1930s",
        note: "From the theory of the aurora grew a theory dealing with the relation between the motion of plasma and currents and magnetic fields.",
      },
      {
        label: "Plasma physics",
        value: "In many fields",
        note: "The prize citation says it has proved useful in many areas of plasma physics.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
