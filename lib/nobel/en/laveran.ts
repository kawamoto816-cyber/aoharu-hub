import type { NobelEn } from "./types";

// ラヴランの英語版。日本語のページ（laureates/laveran.ts）の訳。新しい事実は足していない。

export const LAVERAN_EN: NobelEn = {
  tagline:
    "Looking at the blood of malaria patients under the microscope, he showed that the cause of the disease is not a bacterium but a “protozoan,” a single-celled living thing. He opened up the study of diseases caused by protozoa.",
  photoAlt: "Black-and-white portrait photograph of a man with a beard",
  photoCaption: "Laveran (1901)",
  data: [
    ["Born", "18 June 1845, Paris, France"],
    ["Died", "18 May 1922, Paris"],
    ["Prize", "Nobel Prize in Physiology or Medicine 1907 (sole laureate)"],
    ["Affiliation at the time", "Institut Pasteur, Paris"],
    [
      "Education",
      "1863: the Public Health School in Strasbourg. 1867: degree for research on the regeneration of nerves",
    ],
    [
      "Career",
      "Army doctor. 1878–1883: Algeria. 1884: professor at the Val-de-Grâce army medical school. 1896: Institut Pasteur",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Grains of black pigment were seen in the blood of malaria patients. But what the cause of the disease was, was not known.",
    },
    {
      title: "How he thought about it",
      body: "Laveran, in Algeria as an army doctor, began to study these black grains at a military hospital in 1879. Looking at freshly drawn blood under the microscope just as it was, without staining, he found the tiny living thing that causes the disease. It was not a bacterium but a protozoan, a single-celled living thing that attacks the red blood cells.",
    },
    {
      title: "How it was confirmed",
      body: "In 1882 he found the same living thing in the blood of patients near Rome, in Italy, as well. In 1884 he wrote a book based on 480 patients. Because the protozoan could not be found outside the body, he supposed that it develops inside the mosquito and enters people when they are bitten. Later Ross confirmed that mosquitoes carry it.",
    },
  ],
  stories: [
    {
      title: "Army doctors, father and son",
      body: "His father, too, was an army doctor and a professor at the Val-de-Grâce army medical school. In 1874 Laveran became professor in the same chair as his father.",
    },
    {
      title: "Specimens that arrived from Ross",
      body: "In May 1898 Ross sent specimens to Laveran from India. Laveran confirmed that they were the malaria parasite.",
    },
    {
      title: "Research on trypanosomes",
      body: "At the Institut Pasteur he studied the protozoa called trypanosomes. According to the award ceremony speech, Laveran recorded about 30 species. He examined a great many experimental animals in his laboratory in Paris.",
    },
    {
      title: "The prize money to the institute",
      body: "He donated half of his Nobel Prize money to the Institut Pasteur. In 1908 he founded a society for research on tropical diseases and served as its president for twelve years.",
    },
  ],
  impact: {
    lead: "The discovery that protozoa cause disease became the starting point for research on malaria and other protozoan diseases. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "The book of 1884",
        value: "480 patients",
        note: "It was written on the basis of 480 malaria patients.",
      },
      {
        label: "Trypanosomes",
        value: "About 30 species",
        note: "The species of trypanosome that Laveran recorded.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of Laveran’s research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
