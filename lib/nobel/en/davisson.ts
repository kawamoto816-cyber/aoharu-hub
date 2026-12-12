import type { NobelEn } from "./types";

// クリントン・デヴィッソンの英語版。日本語のページ（laureates/davisson.ts）の訳。新しい事実は足していない。

export const DAVISSON_EN: NobelEn = {
  tagline:
    "He found that when a stream of electrons strikes a crystal of nickel, a wave-like “diffraction” pattern appears. He showed by experiment that electrons also behave as waves.",
  photoAlt: "Black-and-white portrait photograph of a man wearing glasses",
  photoCaption: "Clinton Davisson (1937)",
  data: [
    ["Born", "22 October 1881, Bloomington, Illinois, United States"],
    ["Died", "1 February 1958, Charlottesville, Virginia, United States"],
    [
      "Prize",
      "Nobel Prize in Physics 1937 (one half each with G. P. Thomson)",
    ],
    ["Affiliation at the time", "Bell Telephone Laboratories (New York)"],
    [
      "Education",
      "University of Chicago (degree 1908); Princeton University (doctorate 1911)",
    ],
    [
      "Career",
      "Instructor at the Carnegie Institute of Technology; then 29 years of research at Bell Telephone Laboratories (retired 1946)",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "At the beginning of the 20th century, quantum physics was born from the idea that energy is transferred only in fixed amounts. Then do particles such as electrons also behave as waves?",
    },
    {
      title: "How he thought about it",
      body: "From 1919 Davisson began a series of investigations that led to the discovery of electron diffraction. He worked first with Kunsman and, from 1924, with Germer.",
    },
    {
      title: "How it was confirmed",
      body: "In 1927, when a stream of electrons struck a crystal of nickel, a “diffraction” pattern appeared, like that of a spreading wave. This showed that electrons can be described as waves. At about the same time, G. P. Thomson independently showed the same thing.",
    },
  ],
  stories: [
    {
      title: "Recognised by Millikan",
      body: "While studying at the University of Chicago he was strongly influenced by Millikan. When lack of money forced him to leave the university, Millikan’s recommendation won him a post as a university assistant, and he went on studying.",
    },
    {
      title: "Marrying into his teacher’s family",
      body: "At Princeton University he did research under O. W. Richardson. In 1911 he married Charlotte, Richardson’s sister.",
    },
    {
      title: "In a company laboratory",
      body: "When he received the prize, Davisson was working not at a university but at Bell Telephone Laboratories, the research laboratory of a company.",
    },
  ],
  impact: {
    lead: "The discovery of electron diffraction showed by experiment that electrons can also be described as waves. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Discovery of electron diffraction",
        value: "1927",
        note: "Found by directing a stream of electrons at a crystal of nickel.",
      },
      {
        label: "Research at Bell Telephone Laboratories",
        value: "29 years",
        note: "He continued his research until he retired in 1946.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
