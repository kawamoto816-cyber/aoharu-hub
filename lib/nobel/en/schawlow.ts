import type { NobelEn } from "./types";

// アーサー・ショーローの英語版。日本語のページ（laureates/schawlow.ts）の訳。新しい事実は足していない。

export const SCHAWLOW_EN: NobelEn = {
  tagline:
    "Together with Townes he published the idea of the laser, and later used laser light to measure the energy of atoms very precisely. He loved jazz records.",
  data: [
    ["Born", "5 May 1921, Mount Vernon, New York, United States"],
    ["Died", "28 April 1999, Palo Alto, California, United States"],
    ["Prize", "Nobel Prize in Physics 1981 (one quarter each with Bloembergen)"],
    ["Affiliation at the time", "Stanford University (United States)"],
    [
      "Education",
      "University of Toronto (mathematics and physics, graduated 1941); later graduate school at the same university",
    ],
    [
      "Career",
      "Research with Townes at Columbia University; 1951–61: Bell Laboratories; from 1961: professor at Stanford University (chair of the Department of Physics, 1966–70)",
    ],
  ],
  steps: [
    { title: "What was unknown", body: "Electrons in atoms and molecules sit on fixed energy steps (energy levels). When they move between steps, they give off or take in light of a particular color (frequency). So by studying light, one can learn about atoms and molecules. But ways to study them in finer detail were needed." },
    {
      title: "How he thought about it",
      body: "In 1958 Schawlow and Townes published the idea that became the basis of the laser. In the 1960s he used strong laser light with waves in step to remove the shift in light caused by the motion of atoms (the Doppler effect), and measured energy levels very precisely.",
    },
    { title: "How it was confirmed", body: "Laser spectroscopy became a tool for studying atoms and molecules in very fine detail. The Nobel Foundation’s announcement mentions that an important number in research on hydrogen (the Rydberg constant) was determined far more precisely, and that the method is also used to study how fuel burns in car engines." },
  ],
  stories: [
    {
      title: "Reading the whole library",
      body: "From childhood he was interested in electrical, mechanical and astronomical things, and read nearly every such book the library had.",
    },
    {
      title: "Physics, because it was close to radio",
      body: "He entered the University of Toronto on a scholarship. He said he chose physics because it seemed close to radio engineering.",
    },
    {
      title: "Jazz records",
      body: "He owned many records of traditional jazz, and said their sound helped his thinking in his office.",
    },
  ],
  impact: {
    lead: "Laser spectroscopy became a tool for studying atoms and molecules in very fine detail. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Publishing the idea of the laser",
        value: "1958",
        note: "Together with Townes he published the idea from which laser research began.",
      },
      {
        label: "Stanford University",
        value: "From 1961",
        note: "He served as a professor of physics at Stanford University.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
