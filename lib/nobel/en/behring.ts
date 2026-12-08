import type { NobelEn } from "./types";

// ベーリングの英語版。日本語のページ（laureates/behring.ts）の訳。新しい事実は足していない。

export const BEHRING_EN: NobelEn = {
  tagline:
    "Together with Kitasato Shibasaburō, he announced that “antitoxin,” something that neutralizes poison, forms in the blood of animals that have had a disease. He opened the way to “serum therapy,” curing disease with that serum.",
  photoAlt:
    "Black-and-white portrait of a man with a moustache, seated in a chair",
  photoCaption: "Behring (portrait based on a print by Karl Koepping, 1914)",
  data: [
    ["Born", "15 March 1854, Hansdorf, Prussia (now Ławice, Poland)"],
    ["Died", "31 March 1917, Marburg, Germany"],
    ["Prize", "Nobel Prize in Physiology or Medicine 1901 (sole laureate)"],
    ["Affiliation at the time", "Marburg University"],
    [
      "Education",
      "1874: army medical school in Berlin (for financial reasons he could not go to university). 1878: medical degree",
    ],
    [
      "Career",
      "1888: assistant to Koch in Berlin; 1894: professor at the University of Halle; 1895: professor at Marburg University; 1914: founded a company for serums and vaccines",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Diphtheria and tetanus make people suffer through the “toxin” that the bacteria release inside the body. A medicine that kills the bacteria was proving hard to find. From his first paper (1882), Behring had paid attention to the idea of neutralizing the bacteria’s toxin rather than killing the bacteria.",
    },
    {
      title: "How he thought about it",
      body: "In 1890 Behring and Kitasato Shibasaburō announced that when the toxin of the diphtheria or tetanus bacteria is weakened and given to animals in gradually increasing amounts, “antitoxin,” something that neutralizes the toxin, forms in the blood.",
    },
    {
      title: "How it was confirmed",
      body: "When serum containing antitoxin was transferred to another animal, that animal too no longer caught the disease, and animals that were already ill could also be cured. The result was confirmed by other researchers in Europe and came into wide use. The award ceremony speech says that the treatment worked very well in thousands of cases.",
    },
  ],
  stories: [
    {
      title: "Unable to go to university, he became an army doctor",
      body: "Behring was one of thirteen children and for financial reasons could not go to university. So he entered the army medical school in Berlin and studied medicine there. After graduating, he was required to serve for some years as an army doctor.",
    },
    {
      title: "At Koch’s institute",
      body: "From 1888 he was Koch’s assistant in Berlin. In 1890 Ehrlich also joined the same team of Koch’s.",
    },
    {
      title: "His greatest achievement",
      body: "Behring considered the mixture of diphtheria toxin and antitoxin that he announced in 1913 to be the greatest achievement of his life. The Nobel Foundation’s biography says that this led to later methods of prevention and all but drove diphtheria from among the scourges of humanity.",
    },
    {
      title: "Research on tuberculosis in his later years",
      body: "From 1901 his health made regular lecturing difficult, and he devoted himself to research on tuberculosis. In 1914 he founded a company in Marburg to make serums and vaccines.",
    },
  ],
  impact: {
    lead: "Serum therapy spread as a way of overcoming bacterial toxins. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Cases where it worked",
        value: "In thousands of cases",
        note: "The award ceremony speech says that serum therapy for diphtheria worked very well in thousands of cases.",
      },
      {
        label: "Horse serum",
        value: "Treatment and prevention from 1900",
        note: "The Nobel Foundation’s page says that serum from immunized horses began to be used for the treatment and prevention of diphtheria in 1900.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of serum therapy. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
