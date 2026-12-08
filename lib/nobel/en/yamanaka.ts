import type { NobelEn } from "./types";

// 山中伸弥の英語版。日本語のページ（laureates/yamanaka.ts）の訳。新しい事実は足していない。

export const YAMANAKA_EN: NobelEn = {
  tagline:
    "He found that putting just four genes into skin cells produces “iPS cells,” which can become many kinds of cells in the body. This overturned the belief that once a cell’s role is decided, it cannot go back.",
  data: [
    ["Born", "4 September 1962, Osaka (Higashiosaka)"],
    ["Prize", "Nobel Prize in Physiology or Medicine 2012 (one half)"],
    [
      "Affiliation at the time",
      "Kyoto University; Gladstone Institutes, San Francisco, USA",
    ],
    [
      "University",
      "Studied medicine at Kobe University. Doctorate from Osaka City University, 1993",
    ],
    [
      "Where he worked",
      "Several years at the Gladstone Institutes; returned to Osaka; then the Nara Institute of Science and Technology. Kyoto University from 2004",
    ],
    [
      "Position at the time of the prize",
      "Director and professor, Center for iPS Cell Research and Application, Kyoto University",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Our bodies begin as a single fertilized egg. At first all the cells are the same, but as we grow they divide into cells with different roles, such as skin, nerve and muscle. Once a cell’s role has been decided, it cannot return to its original state in which it could become anything. That is what was believed for a long time.",
    },
    {
      title: "How he thought about it",
      body: "Yamanaka began this research at the Nara Institute of Science and Technology. From within the mouse genome he identified a small number of genes that are the “key” to returning cells to their original state. He found that putting four genes (Oct3/4, Sox2, Klf4 and c-Myc) into mouse skin cells (fibroblasts) produces cells that can become many kinds of cells. These are “induced pluripotent stem cells” (iPS cells), reported in the journal Cell in August 2006.",
    },
    {
      title: "How it was confirmed",
      body: "In November 2007 it was reported that iPS cells can also be made from human skin cells with the same four genes. In the same month it was reported that they can be made with three, leaving out c-Myc. In 2012, six years after the first report, he was awarded the Nobel Prize in Physiology or Medicine.",
    },
  ],
  stories: [
    {
      title: "Turning back the clock",
      body: "The Japan Science and Technology Agency describes the discovery as a technology that “turns back the hands of the clock” for cells. It writes that something seemingly impossible was achieved simply by putting only four genes into skin cells.",
      imageAlt:
        "A round cluster of tightly packed cells stained purple and green against a black background",
      imageCaption:
        "A colony of human iPS cells, stained to show molecules that mark pluripotency",
    },
    {
      title: "From four to three",
      body: "In November 2007 it was reported that iPS cells can be made with three of the four genes, leaving out c-Myc. Since then, methods that do not use viruses (2008) and more efficient methods (2009–2011) have been reported one after another.",
    },
    {
      title: "The research began in Nara",
      body: "According to the Nobel Foundation, Yamanaka began the research that led to the Nobel Prize at the Nara Institute of Science and Technology. He has been at Kyoto University since 2004.",
    },
  ],
  impact: {
    lead: "iPS cells are beginning to be used both in treating disease and in developing medicines. The Japan Science and Technology Agency says that advances are expected in regenerative medicine and drug discovery.",
    items: [
      {
        label: "Regenerative medicine",
        value: "September 2014: clinical research on an eye disease",
        note: "Masayo Takahashi and colleagues at RIKEN carried out clinical research in which cells made from iPS cells were transplanted into a patient with an eye disease (exudative age-related macular degeneration).",
      },
      {
        label: "Developing medicines",
        value: "Using patients’ iPS cells to look for the cause of disease",
        note: "iPS cells are made from the cells of patients with intractable diseases of unknown cause, in order to find out why the disease occurs and to develop medicines. Heart muscle cells and nerve cells can also be made and studied. The source also mentions the possibility that animal experiments may no longer be needed.",
      },
    ],
    moneyNote:
      "We did not find any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
