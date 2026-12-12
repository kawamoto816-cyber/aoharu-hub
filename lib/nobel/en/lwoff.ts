import type { NobelEn } from "./types";

// アンドレ・ルヴォフの英語版。日本語のページ（laureates/lwoff.ts）の訳。新しい事実は足していない。

export const LWOFF_EN: NobelEn = {
  tagline:
    "A French microbiologist who showed that the genes of viruses that infect bacteria (bacteriophages) can lie “dormant” inside the bacterium and be awakened by triggers such as ultraviolet light.",
  data: [
    ["Born", "8 May 1902, Ainay-le-Château, France"],
    ["Died", "30 September 1994"],
    ["Prize", "Nobel Prize in Physiology or Medicine 1965 (one third)"],
    ["Affiliation at the time", "Pasteur Institute (Paris, France)"],
    ["Education", "1927: doctorate in medicine; 1932: doctorate in science"],
    [
      "Career",
      "From the age of 19: Pasteur Institute; 1938: department head; 1959: Professor of Microbiology, Faculty of Science, University of Paris",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "A bacteriophage is a virus that attaches to a bacterium and inserts its own genes into it. What happens to those genes inside the bacterium?",
    },
    {
      title: "How he thought about it",
      body: "In the early 1950s Lwoff explained that the phage’s genes become incorporated into the bacterium’s genes and remain dormant there. This mechanism is called “lysogeny.”",
    },
    {
      title: "How it was confirmed",
      body: "In 1950 Lwoff and his colleagues found that exposure to ultraviolet light awakens the dormant genes and new phages are produced.",
    },
  ],
  stories: [
    {
      title: "To the institute at 19",
      body: "After studying science and also a year of medicine, he joined the Pasteur Institute at the age of 19.",
    },
    {
      title: "Seventeen years with his teacher",
      body: "From 1921 he studied under the outstanding microbiologist Chatton and worked with him for 17 years.",
    },
    {
      title: "In Germany and Britain",
      body: "In 1932–1933 he did research in Meyerhof’s laboratory in Heidelberg, Germany, and in 1936, with his wife, in Keilin’s laboratory in Cambridge, United Kingdom.",
    },
  ],
  impact: {
    lead: "He showed how the genes of a virus can lie dormant and be awakened inside a bacterium. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Ultraviolet light as a trigger",
        value: "1950",
        note: "He found that exposure to ultraviolet light leads to the production of new phages.",
      },
      {
        label: "Research on the poliovirus",
        value: "From 1954",
        note: "He began research on the poliovirus.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
