import type { NobelEn } from "./types";

// ウィリアム・ジオークの英語版。日本語のページ（laureates/giauque.ts）の訳。新しい事実は足していない。

export const GIAUQUE_EN: NobelEn = {
  tagline:
    "He devised a way of using magnetic force to produce temperatures far below one degree absolute. Through many experiments he showed that the third law of thermodynamics is a basic law of nature.",
  data: [
    ["Born", "12 May 1895, Niagara Falls, Canada"],
    ["Died", "28 March 1982"],
    ["Prize", "Nobel Prize in Chemistry 1949 (sole laureate)"],
    [
      "Affiliation at the time",
      "University of California, Berkeley (United States)",
    ],
    [
      "Education",
      "University of California (graduated 1920; doctorate in chemistry 1922)",
    ],
    [
      "Career",
      "1922: instructor, University of California; 1934: Professor of Chemistry",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Thermodynamics has the concept of “entropy,” which expresses the degree of disorder of things. The third law of thermodynamics is the rule that “the entropy of a perfect crystal becomes zero at absolute zero.” Is this really a basic law of nature?",
    },
    {
      title: "How he thought about it",
      body: "Giauque noticed that when a magnetic field is applied to substances that are attracted by a magnet, their entropy changes. From this he worked out a method of lowering the temperature by using a magnetic field (adiabatic demagnetisation).",
    },
    {
      title: "How it was confirmed",
      body: "In 1933 he produced very low temperatures using a magnetic field and obtained evidence that the third law is correct. Temperatures well below one degree absolute could now be produced, and he measured the entropies of many substances accurately.",
    },
  ],
  stories: [
    {
      title: "From a newspaper advertisement to chemistry",
      body: "After leaving high school he saw a newspaper advertisement and began work in the laboratory of a chemical plant. There he decided to become a chemical engineer, and later he came to love fundamental research.",
    },
    {
      title: "He found relatives of oxygen",
      body: "While studying the entropy of oxygen with Johnston, he found that the air contains oxygen of different weights (oxygen 17 and oxygen 18). This also revealed that chemists and physicists had unknowingly been using different scales of atomic weight.",
    },
    {
      title: "Always at the University of California",
      body: "He studied at the University of California and taught there from 1922. His scientific papers number about 75.",
    },
  ],
  impact: {
    lead: "He opened the way to studying the world of very low temperatures and confirmed the third law of thermodynamics. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Low temperatures by magnetic field",
        value: "1933",
        note: "He produced very low temperatures using a magnetic field and obtained evidence for the third law.",
      },
      {
        label: "Temperature reached",
        value: "Well below one degree absolute",
        note: "First demonstrated together with MacDougall by the method of adiabatic demagnetisation.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
