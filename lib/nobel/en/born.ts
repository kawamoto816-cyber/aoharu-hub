import type { NobelEn } from "./types";

// マックス・ボルンの英語版。日本語のページ（laureates/born.ts）の訳。新しい事実は足していない。

export const BORN_EN: NobelEn = {
  tagline:
    "He showed an essential way of reading quantum mechanics: the behaviour of electrons in an atom is predicted not as what will certainly happen but as how probable it is to happen.",
  photoAlt:
    "Old portrait photograph of a man in a suit and tie, with a signature at lower right",
  photoCaption: "Max Born (1936, in Bangalore, India)",
  data: [
    ["Born", "11 December 1882, Breslau, Germany (now Wrocław, Poland)"],
    ["Died", "5 January 1970"],
    ["Prize", "Nobel Prize in Physics 1954 (with Bothe; one half)"],
    ["Affiliation at the time", "University of Edinburgh (United Kingdom)"],
    [
      "Education",
      "Universities of Breslau, Heidelberg, Zurich and Göttingen; graduated from the University of Göttingen in 1907",
    ],
    [
      "Career",
      "1919: Professor, University of Frankfurt; 1921: Professor, University of Göttingen; 1933: left Germany for the University of Cambridge; 1936: Professor, University of Edinburgh (until 1953)",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "In Bohr’s theory of the atom, electrons jump between fixed orbits around the nucleus, emitting or absorbing light of fixed wavelengths. It explained the hydrogen atom well, but could not be applied as it stood to more complex atoms and molecules.",
    },
    {
      title: "How he thought about it",
      body: "Prompted by Heisenberg’s work around 1925, Born, together with Heisenberg and Jordan, worked out and published in 1925–1926 the ideas that became the foundation of quantum mechanics (matrix mechanics).",
    },
    {
      title: "How it was confirmed",
      body: "Soon afterwards he showed that Schrödinger’s wave equation can be read as predicting the values of things not with certainty but statistically (as probabilities). This way of thinking became an essential foundation of quantum mechanics.",
    },
  ],
  stories: [
    {
      title: "Where Stern began his experiments",
      body: "When Born became a professor at the University of Frankfurt in 1919, Stern became his assistant. Stern’s well-known experiments began there.",
    },
    {
      title: "Colleagues at Göttingen",
      body: "At the University of Göttingen, many researchers who later became well known worked with Born, among them Pauli, Heisenberg, Dirac and Goeppert Mayer.",
    },
    {
      title: "Half a year in India",
      body: "In the winter of 1935–1936 he spent six months with Raman at the Indian Institute of Science in Bangalore, India. The photograph above was taken at a photo studio in Bangalore in March 1936.",
    },
  ],
  impact: {
    lead: "He showed the way of reading quantum mechanics in which the behaviour of small particles such as electrons is thought of in terms of probability. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Matrix mechanics",
        value: "1925–1926",
        note: "Together with Heisenberg and Jordan, he published the work that became the foundation of quantum mechanics.",
      },
      {
        label: "Reading it as probability",
        value: "The wave equation",
        note: "He showed that Schrödinger’s equation gives statistical predictions rather than definite values.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
