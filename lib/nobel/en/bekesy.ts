import type { NobelEn } from "./types";

// ゲオルク・フォン・ベケシーの英語版。日本語のページ（laureates/bekesy.ts）の訳。新しい事実は足していない。

export const BEKESY_EN: NobelEn = {
  tagline:
    "A physicist who studied the ear while working at a telephone laboratory and showed how sound travels as vibration inside the “cochlea,” deep in the ear.",
  data: [
    ["Born", "3 June 1899, Budapest, Hungary"],
    ["Died", "13 June 1972"],
    ["Prize", "Nobel Prize in Physiology or Medicine 1961 (sole laureate)"],
    ["Affiliation at the time", "Harvard University (United States)"],
    [
      "Education",
      "Chemistry at the University of Bern, Switzerland; doctorate in physics, University of Budapest, 1923",
    ],
    [
      "Career",
      "Until 1946: research laboratory of the Hungarian Post Office (telephone research); 1939–1946: Professor, University of Budapest; 1947: Harvard University",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "We can hear because the sound waves around us are changed in the ear into vibrations of membranes and bones, and then into electrical signals that travel to the brain. But what happens inside the cochlea, deep in the ear, was not known in detail.",
    },
    {
      title: "How he thought about it",
      body: "Békésy was doing research on carrying the voice over long distances by telephone. Regarding the ear, too, as an important part of the system that transmits the voice, he began to study it. He examined the vibrations of the membrane with a microscope and photographs taken in rapid succession.",
    },
    {
      title: "How it was confirmed",
      body: "In research from 1940 into the 1960s, he clarified what happens inside the cochlea. He also measured the electrical changes in the receptors.",
    },
  ],
  stories: [
    {
      title: "Practising with a file",
      body: "On his days off he practised in various workshops, learning to use a file for long hours without hurting his hands.",
    },
    {
      title: "At the telephone laboratory",
      body: "At the research laboratory of the Post Office in Budapest he studied long-distance telephone systems. Thanks to the friendly and enthusiastic atmosphere of the laboratory, he was able to spend time on research on the ear.",
    },
    {
      title: "A testing machine patients operate themselves",
      body: "He went to Sweden in 1946 and built a new hearing-test machine (an audiometer) that patients operate themselves. From 1947 he did research at Harvard University in the United States.",
    },
  ],
  impact: {
    lead: "He clarified, as a matter of physics, how sound travels deep inside the ear. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Research on the cochlea",
        value: "1940 to the 1960s",
        note: "He examined the vibrations of the membrane with a microscope and photographs taken in rapid succession.",
      },
      {
        label: "A hearing-test machine",
        value: "Around 1946",
        note: "He built an audiometer that patients operate themselves.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
