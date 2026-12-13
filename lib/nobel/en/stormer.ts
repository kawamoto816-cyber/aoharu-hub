import type { NobelEn } from "./types";

// ホルスト・シュテルマーの英語版。日本語のページ（laureates/stormer.ts）の訳。新しい事実は足していない。

export const STORMER_EN: NobelEn = {
  tagline:
    "A physicist who found that electrons in a strong magnet at very low temperature behave as if they had fractional charges. At about six he said he wanted to be a physicist.",
  data: [
    ["Born", "6 April 1949, Frankfurt, Germany"],
    ["Prize", "Nobel Prize in Physics 1998 (one third each with Laughlin and Tsui)"],
    ["Affiliation at the time", "Columbia University (New York, United States)"],
    ["Education", "University of Frankfurt (physics and mathematics); 1977: doctorate in physics, University of Stuttgart"],
    ["Career", "From 1977: Bell Laboratories (director of the Physical Research Laboratory, 1991); from 1998: Columbia University"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Electrons usually move about one by one. How do electrons behave in a thin layer at very low temperature inside a very strong magnet?",
    },
    {
      title: "How he thought about it",
      body: "In 1982 Störmer and Tsui found that under these conditions, something appears that behaves as if it had a fraction of an electron’s charge (the fractional quantum Hall effect).",
    },
    {
      title: "How it was confirmed",
      body: "About a year later, Laughlin explained this with a theory in which the electrons act together to form a new kind of “quantum fluid.” The Nobel Foundation’s announcement says the work led to important new ideas in many branches of physics.",
    },
  ],
  stories: [
    {
      title: "Paper models",
      body: "As a child he cut out cardboard sheets to build model ships and airplanes.",
    },
    {
      title: "Homemade telephones",
      body: "He designed and built telephones and light boxes to signal between sheds at home.",
    },
    {
      title: "A dream at six",
      body: "At about six he told a TV repair technician he wanted to be a physicist.",
    },
  ],
  impact: {
    lead: "The discovery of the fractional quantum Hall effect led to new ideas in physics. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Fractional quantum Hall effect",
        value: "1982",
        note: "Electrons in a strong magnet at low temperature were found to behave as if carrying fractional charges.",
      },
      {
        label: "Bell Laboratories",
        value: "From 1977",
        note: "At Bell Labs he studied the strange behavior of electrons.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
