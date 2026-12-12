import type { NobelEn } from "./types";

// フランク・マクファーレン・バーネットの英語版。日本語のページ（laureates/burnet.ts）の訳。新しい事実は足していない。

export const BURNET_EN: NobelEn = {
  tagline:
    "An Australian researcher who proposed that the body’s ability to tell “self” from “non-self” is not inborn but acquired while still in the womb.",
  photoAlt: "Black-and-white portrait photograph of a man wearing a tie",
  photoCaption: "Frank Macfarlane Burnet (1960)",
  data: [
    ["Born", "3 September 1899, Traralgon, Victoria, Australia"],
    ["Died", "31 August 1985"],
    [
      "Prize",
      "Nobel Prize in Physiology or Medicine 1960 (with Medawar; one half)",
    ],
    [
      "Affiliation at the time",
      "Walter and Eliza Hall Institute for Medical Research (Melbourne)",
    ],
    [
      "Education",
      "University of Melbourne (medical degree 1922; M.D. 1923)",
    ],
    [
      "Career",
      "1923: Hall Institute; 1926: Lister Institute, London; 1944: Director of the Hall Institute and Professor, University of Melbourne",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Immunity is the system that protects the body from bacteria and the like and rejects tissue that is not its own. Part of immunity is inborn, but part is acquired later and is not yet present in the baby in the womb (the fetus).",
    },
    {
      title: "How he thought about it",
      body: "In 1949 Burnet proposed that the ability to distinguish one’s own tissue from tissue that is not one’s own is not inborn but is acquired during fetal life.",
    },
    {
      title: "How it was confirmed",
      body: "This idea was confirmed when Medawar succeeded in transplanting tissue between different fetuses. The result had important implications for organ transplantation.",
    },
  ],
  stories: [
    {
      title: "A bank manager’s son",
      body: "He was born in Traralgon, Australia, the son of a bank branch manager.",
    },
    {
      title: "Research on viruses",
      body: "He first became known for research on viruses, and in 1935 he isolated the influenza A virus in Australia.",
    },
    {
      title: "Always at the Hall Institute",
      body: "He began research at the Hall Institute in Melbourne in 1923, and from 1944 led the institute as its director.",
    },
  ],
  impact: {
    lead: "He thought through how the body recognises “self,” opening a road that led to research on organ transplantation. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "The idea of immunological tolerance",
        value: "1949",
        note: "He proposed that the ability to distinguish is acquired during fetal life.",
      },
      {
        label: "The influenza virus",
        value: "1935",
        note: "He isolated the influenza A virus in Australia.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
