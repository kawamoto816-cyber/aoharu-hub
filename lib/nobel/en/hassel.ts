import type { NobelEn } from "./types";

// オッド・ハッセルの英語版。日本語のページ（laureates/hassel.ts）の訳。新しい事実は足していない。

export const HASSEL_EN: NobelEn = {
  tagline:
    "A Norwegian chemist who studied by experiment the several “shapes” taken by molecules in which six carbon atoms form a ring, such as cyclohexane.",
  data: [
    ["Born", "17 May 1897, Kristiania (now Oslo), Norway"],
    ["Died", "11 May 1981"],
    ["Prize", "Nobel Prize in Chemistry 1969 (one half)"],
    ["Affiliation at the time", "University of Oslo (Norway)"],
    [
      "Education",
      "1920: graduated from the university in Kristiania; 1924: doctorate, University of Berlin",
    ],
    [
      "Career",
      "1926–1934: lecturer, University of Oslo; 1934–1964: Professor of Physical Chemistry, University of Oslo",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "The structure of a carbon compound is determined by how its atoms are bonded, but it is not completely rigid. As a result, a molecule can take several different “shapes” (conformations), and how it reacts changes accordingly.",
    },
    {
      title: "How he thought about it",
      body: "From 1930 Hassel studied the structure of cyclohexane, in which six carbon atoms form a ring, and of related substances.",
    },
    {
      title: "How it was confirmed",
      body: "He was the first in Norway to use the measurement of electrical polarity (dipole moments) and “electron diffraction,” in which a beam of electrons is directed at a gas. By 1943 enough experimental results had been gathered to sum up the possible shapes and the transitions between them. In the late 1940s he published pioneering work on this.",
    },
  ],
  stories: [
    {
      title: "Norway’s first chair",
      body: "In 1934 he became professor of the chair of physical chemistry at the University of Oslo, the first chair in this field in Norway.",
    },
    {
      title: "Travels and research in Germany",
      body: "After university he spent a year in France and Italy. From 1922 he did research in Munich and Berlin in Germany.",
    },
    {
      title: "The Hassel Lecture",
      body: "Since 1967 the University of Oslo has held a “Hassel Lecture” every year, inviting an outstanding scientist from abroad.",
    },
  ],
  impact: {
    lead: "He clarified by experiment the shapes of ring-shaped molecules. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Rings of six carbon atoms",
        value: "Late 1940s",
        note: "He published pioneering work on the various shapes of molecules in which six carbon atoms form a ring.",
      },
      {
        label: "New methods",
        value: "A first in Norway",
        note: "He used the measurement of dipole moments and electron diffraction of gases.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
