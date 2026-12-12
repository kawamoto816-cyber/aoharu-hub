import type { NobelEn } from "./types";

// トーマス・ハント・モーガンの英語版。日本語のページ（laureates/morgan.ts）の訳。新しい事実は足していない。

export const MORGAN_EN: NobelEn = {
  tagline:
    "By crossing tiny fruit flies over dozens of generations, he showed that the genes that pass traits from parent to offspring are arranged in a line on the chromosomes inside the cell.",
  photoAlt:
    "Black-and-white portrait photograph of the young Morgan in a suit and tie",
  photoCaption:
    "Morgan as a young man (around 1891, a photograph for a Johns Hopkins University commemorative album)",
  data: [
    ["Born", "25 September 1866, Lexington, Kentucky, United States"],
    ["Died", "4 December 1945, Pasadena, California, United States"],
    ["Prize", "Nobel Prize in Physiology or Medicine 1933 (sole laureate)"],
    [
      "Affiliation at the time",
      "California Institute of Technology (Pasadena)",
    ],
    [
      "Education",
      "Graduated from the University of Kentucky in 1886. Studied the form and physiology of animals at Johns Hopkins University; doctorate in 1890",
    ],
    [
      "Career",
      "1891: Bryn Mawr College (a women’s college); 1904: Professor of Experimental Zoology, Columbia University (New York); 1928: Professor of Biology and director of the laboratories, California Institute of Technology",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "In 1866 Mendel published his finding that the traits of parents are passed to offspring according to fixed rules, but the work was long forgotten and was rediscovered around 1900. In 1903–1904 Sutton and Boveri proposed that the “chromosomes” in the cell nucleus are what carry heredity. But nobody had yet confirmed this by experiment. Morgan himself was at first critical of Mendel’s ideas.",
    },
    {
      title: "How he thought about it",
      body: "Morgan was looking for an organism that could be raised cheaply and in large numbers even in a cramped laboratory. He chose the tiny fruit fly (from 1909; the award ceremony speech says 1910). This fly breeds all year round, a new generation is born in about 12 days, and a female lays about 1,000 eggs. Soon after the research began, striking variants (mutations) appeared one after another. The first paper dealt with “sex-linked inheritance,” in which the white-eye trait is passed on differently in males and females.",
    },
    {
      title: "How it was confirmed",
      body: "Morgan and his students examined the results of fly crosses in detail using statistical methods. They found that some traits tend to be inherited together (linkage) and that two chromosomes exchange parts (“crossing-over”). From the rate of exchange they could draw a “map” in which the genes are arranged in a line on the chromosome, like beads on a necklace. These ideas were brought together in the 1915 book “The Mechanism of Mendelian Heredity.”",
    },
  ],
  stories: [
    {
      title: "He could not attend the ceremony",
      body: "Morgan was unable to attend the award ceremony on 10 December 1933. The speech said it was greatly regretted that Professor Morgan could not be present in person, and the prize was received on his behalf by the representative of the United States.",
    },
    {
      title: "His students won Nobel Prizes too",
      body: "The award ceremony speech names Sturtevant, Muller and Bridges as his students. Muller, who worked with him at Columbia University, later received the Nobel Prize in Physiology or Medicine 1946 for research on producing mutations with X-rays.",
    },
    {
      title: "Frogs and hermit crabs too",
      body: "Before his work on flies, Morgan also studied the development of animals and “regeneration.” His work includes research on frog eggs at the two-cell stage and on the regeneration of the body of hermit crabs. As a young man he also went to the marine zoological station in Naples, Italy, and later did research for many years at the Marine Biological Laboratory at Woods Hole in the United States.",
    },
    {
      title: "His wife was a research colleague too",
      body: "In 1904 Morgan married Lilian Vaughan Sampson, a former student of Bryn Mawr College. Lilian often helped with his research.",
    },
  ],
  impact: {
    lead: "Morgan’s research became the foundation of genetics and extended into medicine. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Genes are on chromosomes",
        value: "In the cell nucleus",
        note: "The Nobel Foundation’s page says that Morgan’s research confirmed that genes are stored in the chromosomes inside the cell nucleus.",
      },
      {
        label: "Towards understanding human disease",
        value: "A basis for research on hereditary diseases",
        note: "The award ceremony speech says that the discoveries of Mendel and Morgan are the basis for investigating and understanding human hereditary diseases, and that research on human heredity already makes great use of Morgan’s work.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
