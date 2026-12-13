import type { NobelEn } from "./types";

// バルフ・ベナセラフの英語版。日本語のページ（laureates/benacerraf.ts）の訳。新しい事実は足していない。

export const BENACERRAF_EN: NobelEn = {
  tagline:
    "Through studies of guinea pigs, he showed that the strength of immune reactions is determined by genes located near the genes for cell markers.",
  data: [
    ["Born", "29 October 1920, Caracas, Venezuela"],
    ["Died", "2 August 2011, Boston, Massachusetts, United States"],
    [
      "Prize",
      "Nobel Prize in Physiology or Medicine 1980 (one third each with Snell and Dausset)",
    ],
    ["Affiliation at the time", "Harvard Medical School (Boston, United States)"],
    [
      "Education",
      "1942: graduated from Columbia University; from 1942: medicine at the Medical College of Virginia",
    ],
    [
      "Career",
      "1948: Kabat’s laboratory at Columbia University; from 1949: Broussais Hospital, Paris; 1956: New York University School of Medicine; 1968: National Institute of Allergy and Infectious Diseases; 1970: chair of pathology, Harvard Medical School",
    ],
  ],
  steps: [
    { title: "What was unknown", body: "Skin or organs transplanted from another person can be driven out of the body (rejected). Exactly how the body tells its own cells from foreign ones was not known." },
    {
      title: "How he thought about it",
      body: "In the 1960s Benacerraf studied guinea pigs and noticed that, given the same substance, the immune system worked well in some animals but not in others. He showed that this is decided by genes (Ir genes) located near the genes for cell markers.",
    },
    { title: "How it was confirmed", body: "On the surface of cells there are “markers” (histocompatibility antigens) determined by genes. In humans they are called HLA. In kidney transplants, checking the types of the donor and the recipient raises the chance of success." },
  ],
  stories: [
    {
      title: "An interest born from asthma",
      body: "He had asthma as a child, which gave him a deep interest in allergic reactions.",
    },
    {
      title: "Schooling in Paris",
      body: "He moved to Paris at the age of five and went to primary and secondary school in French.",
    },
    {
      title: "The importance of experimental proof",
      body: "In 1948 he began research in Kabat’s laboratory. Under a teacher who insisted on checking things with numbers, he learned the importance of proving things by experiment.",
    },
  ],
  impact: {
    lead: "Learning that genes determine the strength of immune reactions advanced understanding of how immunity works. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Ir genes",
        value: "1960s",
        note: "Through guinea pig studies he showed that immune reactions are determined by genes at a particular place on a particular chromosome.",
      },
      {
        label: "Harvard Medical School",
        value: "From 1970",
        note: "He served as chair of pathology at Harvard Medical School.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
