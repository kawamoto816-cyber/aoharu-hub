import type { NobelEn } from "./types";

// クリック、ワトソン、ウィルキンスの英語版。日本語のページ（laureates/dna.ts）の訳。新しい事実は足していない。

export const DNA_EN: NobelEn = {
  tagline:
    "DNA, the molecule that carries hereditary information, turned out to be a “double helix” of two chains wound around each other. Its shape even revealed how the information is copied.",
  photoAlt:
    "A tall, helix-shaped model of a molecule built from metal rods and plates",
  photoCaption:
    "Replica of Watson and Crick’s double helix model (Berlin Museum of Medical History)",
  data: [
    [
      "Francis Crick",
      "Born 8 June 1916 in Northampton, United Kingdom; died 28 July 2004. At the time of the prize: MRC Laboratory of Molecular Biology, Cambridge",
    ],
    [
      "James Watson",
      "Born 6 April 1928 in Chicago, United States; died 6 November 2025. At the time of the prize: Harvard University",
    ],
    [
      "Maurice Wilkins",
      "Born 15 December 1916 in Pongaroa, New Zealand; died 5 October 2004. At the time of the prize: University of London (his research was at King’s College)",
    ],
    [
      "Prize",
      "Nobel Prize in Physiology or Medicine 1962 (shared by the three; one third each)",
    ],
    ["Paper", "Published in the journal Nature on 25 April 1953"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "How are characteristics passed from parents to children? In 1944 Avery showed that it is the molecule DNA that carries hereditary information. DNA is made of sugar, phosphate and four kinds of “bases” (A, T, G and C). In 1949 Chargaff had found that in the DNA of any living thing the amounts of A and T, and of G and C, are almost the same. But how these fit together in three dimensions, and how the information is copied, was not known.",
    },
    {
      title: "How they thought about it",
      body: "At King’s College in London, Wilkins and Rosalind Franklin were directing X-rays at DNA and probing its shape from the way they were scattered. The photographs showed that DNA is a regular “helix.” Meanwhile in Cambridge, Watson and Crick, who had met in 1951, were building models to work out the shape. The three-chain model they built first was wrong. A particularly sharp photograph taken by Franklin proved decisive. Two chains run in opposite directions and wind around each other. On the inside, A always faces and bonds with T, and G always with C. Seen this way, the relation between the amounts that Chargaff had found was also neatly explained.",
    },
    {
      title: "How it was confirmed",
      body: "On 25 April 1953 Watson and Crick’s paper appeared in Nature. The same issue also carried a paper by Wilkins and colleagues and a paper by Franklin and colleagues. The X-ray measurements were the evidence supporting the model. The shape solved another puzzle too. When the two chains open like a zip, each chain picks up the bases that are its fixed partners. Two DNA molecules identical to the original are then formed. The paper contains a sentence to the effect that this way of pairing immediately suggests a mechanism for copying the genetic material.",
    },
  ],
  stories: [
    {
      title: "Rosalind Franklin’s photograph",
      body: "Franklin, together with the student Gosling, took X-ray photographs of DNA. Among them, “Photograph 51” clearly showed the shape of the double helix. An account by the Wellcome Sanger Institute says that in 1953 Wilkins showed this photograph to Watson and Crick without Franklin’s knowledge (it also says it is not certain whether she knew). Franklin died of cancer in 1958 at the age of 37. Because the Nobel Prize is not awarded to people who have died, Franklin’s name was not among the laureates of 1962. The Nobel Foundation now explains that Franklin’s X-ray photographs were important in working out the structure.",
      imageAlt:
        "A round commemorative plaque set into a stone wall, with the words “DNA X-RAY DIFFRACTION STUDIES 1953” and, around it, the names Franklin, Gosling, Stokes, Wilkins and Wilson",
      imageCaption:
        "A commemorative plaque at King’s College London, engraved with the names of the five people who carried out the X-ray studies of DNA",
    },
    {
      title: "Within minutes of meeting",
      body: "Watson came to Cambridge in September 1951. Three weeks later he was working in the same room as Crick. According to an account by the Nobel Foundation, within minutes of meeting the two were telling each other what the shape of DNA might be. The model was the result of nearly two years of work.",
    },
    {
      title: "One book by a physicist",
      body: "The physicist Schrödinger published the book What Is Life? in 1944, based on lectures he gave in 1943. The book sold more than 100,000 copies and drew many physicists into biology. In August 1953 Crick wrote to Schrödinger to tell him that both Watson and he had been influenced by the book. Wilkins, too, was originally a physicist.",
    },
    {
      title: "The image of a spiral staircase",
      body: "The presentation speech at the 1962 award ceremony compared DNA to a “spiral staircase.” The handrails on the outside are the sugar and phosphate, and the steps are the paired bases. A kind of message, that is, the genetic code, is written into this staircase, the speech said.",
    },
  ],
  impact: {
    lead: "The discovery of the double helix has influenced almost every field of the life sciences. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Words at the award ceremony (1962)",
        value: "Influence on almost every field of the life sciences",
        note: "The presentation speech said that almost every field of the life sciences had been greatly influenced by this discovery, and that new possibilities for combating disease were coming into view.",
      },
      {
        label: "Towards the Human Genome Project",
        value: "Began in 1990",
        note: "According to the Science History Institute’s biography, Watson led the National Center for Human Genome Research at the US National Institutes of Health from 1988 to 1992 and was the first head of the Human Genome Project, which began in 1990.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
