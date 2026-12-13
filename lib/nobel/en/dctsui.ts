import type { NobelEn } from "./types";

// ダニエル・ツイの英語版。日本語のページ（laureates/dctsui.ts）の訳。新しい事実は足していない。

export const DCTSUI_EN: NobelEn = {
  tagline:
    "A physicist born in China who studied in Hong Kong and the United States and found that electrons can behave as if they had fractional charges. He built his own lab equipment.",
  data: [
    ["Born", "28 February 1939, Henan, China"],
    ["Prize", "Nobel Prize in Physics 1998 (one third each with Laughlin and Störmer)"],
    ["Affiliation at the time", "Princeton University (United States)"],
    ["Education", "Schools in Hong Kong; from 1958 Augustana College, US; 1967: doctorate in physics, University of Chicago"],
    ["Career", "From 1968: Bell Laboratories; from 1982: Princeton University"],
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
      title: "Helpful classmates",
      body: "At school in Hong Kong, when he did not yet know Cantonese, classmates went out of their way to help him.",
    },
    {
      title: "Building his own apparatus",
      body: "At the University of Chicago he was allowed to solder, machine and build his own lab apparatus.",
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
        label: "The evening of 6 October 1981",
        value: "1981",
        note: "A measurement that evening was a key clue to the discovery.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
