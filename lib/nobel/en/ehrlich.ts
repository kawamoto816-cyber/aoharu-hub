import type { NobelEn } from "./types";

// エールリヒの英語版。日本語のページ（laureates/ehrlich.ts）の訳。新しい事実は足していない。

export const EHRLICH_EN: NobelEn = {
  tagline:
    "Starting from research on staining cells and bacteria differently with dyes, he made a “yardstick” for measuring the strength of serum and aimed at a “magic bullet,” a medicine that targets only the germ.",
  photoAlt:
    "Black-and-white portrait of a man with round glasses and a white beard",
  photoCaption: "Ehrlich (a portrait of 1915)",
  data: [
    ["Born", "14 March 1854, Strehlen, Germany"],
    ["Died", "20 August 1915"],
    [
      "Prize",
      "Nobel Prize in Physiology or Medicine 1908 (shared with Metchnikoff)",
    ],
    [
      "Education",
      "The universities of Breslau, Strasbourg, Freiburg and Leipzig. 1878: doctor of medicine (research on staining animal tissues)",
    ],
    [
      "Career",
      "1890: assistant at Koch’s Institute for Infectious Diseases; 1896: director of an institute for testing serums; 1899: director of the Institute for Experimental Therapy in Frankfurt",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "How does the body fight the causes of disease? And the serums that cure disease (such as Behring’s anti-diphtheria serum) might differ in strength from one batch to the next. There was no “yardstick” for comparing their strength.",
    },
    {
      title: "How he thought about it",
      body: "From his youth Ehrlich had been doing research on staining cells and bacteria differently with dyes. In 1882 he published a method of staining the tuberculosis bacterium that Koch had discovered. On joining Koch’s institute, he created a standard for measuring the amount of antitoxin in anti-diphtheria serum and brought it into line in “units.” This method became the basis of the later standardization of serums.",
    },
    {
      title: "How it was confirmed",
      body: "In 1908 he received the Nobel Prize for research on immunity, together with Metchnikoff, who had studied how the cells of the body eat germs. The award ceremony speech explains separately the immunity that destroys the bacteria themselves and the immunity that acts on the toxins that bacteria release, gives anti-diphtheria serum as an example of the latter, and explains that “antibodies” are formed.",
    },
  ],
  stories: [
    {
      title: "The magic bullet",
      body: "Ehrlich called a medicine that goes straight to the germ alone a “magic bullet”: a medicine that strikes only the cause of the disease without harming the body.",
    },
    {
      title: "The 606th compound",
      body: "When the organism that causes syphilis was found, Ehrlich turned his attention to an arsenic compound (the 606th) that had been set aside in 1907 as ineffective. Hata, a pupil of Kitasato, confirmed that this compound works well in rabbits. Ehrlich named it “Salvarsan.”",
    },
    {
      title: "His Japanese assistants",
      body: "The Nobel Foundation’s biography also mentions the name of Shiga, a Japanese assistant who showed the effect of the dye trypan red.",
    },
    {
      title: "The origin of the Gram stain",
      body: "According to the biography, the method of staining the tuberculosis bacterium that Ehrlich published became the basis of the later staining method (the Ziehl–Neelsen method), and the famous “Gram stain,” which divides bacteria into two groups, also grew out of it.",
    },
  ],
  impact: {
    lead: "The “yardstick” for serums and the idea of a medicine that targets the germ lead on to today’s medicine. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Standardization of serums",
        value: "Antitoxin brought into line in “units”",
        note: "He created a standard for measuring the amount of antitoxin in anti-diphtheria serum, and this method became the basis of the later standardization of serums.",
      },
      {
        label: "A medicine that targets the germ",
        value: "Salvarsan (No. 606)",
        note: "It was confirmed in experiments on rabbits to work well against syphilis, and later the 914th compound, “Neosalvarsan,” was also made.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of immunology or chemotherapy. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
