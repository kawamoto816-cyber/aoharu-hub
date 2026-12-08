import type { NobelEn } from "./types";

// 湯川秀樹の英語版。日本語のページ（laureates/yukawa.ts）の訳。新しい事実は足していない。

export const YUKAWA_EN: NobelEn = {
  tagline:
    "He asked what holds the atomic nucleus together and predicted, from theory alone, a particle no one had yet seen. He was the first Japanese Nobel laureate.",
  photoAlt: "Black-and-white portrait of Hideki Yukawa wearing round glasses",
  photoCaption: "Hideki Yukawa (1949, Nobel Foundation photo)",
  data: [
    ["Born", "23 January 1907, Tokyo"],
    ["Died", "8 September 1981, Kyoto"],
    ["Prize", "Nobel Prize in Physics 1949 (sole laureate)"],
    [
      "Affiliation at the time",
      "Columbia University (New York) and Kyoto University",
    ],
    ["University", "Graduated from Kyoto Imperial University in 1929"],
    [
      "Where he worked",
      "1932–1939: lecturer at Kyoto Imperial University; lecturer and assistant professor at Osaka Imperial University. Professor at Kyoto Imperial University from 1939",
    ],
    [
      "Meson theory",
      "Presented in 1934. The paper “On the Interaction of Elementary Particles. I.” appeared in 1935 in Proc. Phys.-Math. Soc. Japan",
    ],
    [
      "Other honours",
      "Imperial Prize of the Imperial Academy (1940); Order of Culture (1943)",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "The nucleus at the centre of an atom is made of protons and neutrons packed tightly together. Protons carry positive charge and repel one another, so why does the nucleus not fly apart? Nobody knew what the strong force holding it together (the nuclear force) really was.",
    },
    {
      title: "How he thought about it",
      body: "Yukawa built a theory of the nuclear force and concluded that there must be a new particle involved in it. He predicted that its mass would be about 200 times that of the electron, and the particle came to be called the “meson.”",
    },
    {
      title: "How it was confirmed",
      body: "In 1937, observations of particles raining down from space (cosmic rays) gave hints of a particle with about that mass. Later research showed that there are two kinds of meson, and in the presentation speech the Nobel Committee called this a brilliant confirmation of Yukawa’s ideas.",
    },
  ],
  stories: [
    {
      title: "Japan’s first Nobel Prize",
      body: "In 1949 he became the first Japanese person to receive a Nobel Prize. Kyoto University says that, starting with Yukawa, 13 laureates are associated with the university (as of 2025).",
      imageAlt:
        "Hideki Yukawa standing at a blackboard, pointing at an equation written in chalk. The board reads “wave equation for mesons”",
      imageCaption:
        "At a blackboard at Columbia University, 1949. The board reads “wave equation for mesons.”",
    },
    {
      title: "Presented in 1934, published in 1935",
      body: "Sources give the year of the meson theory as either 1934 or 1935. He presented the theory in 1934; the paper appeared in the society’s journal in 1935. Both are correct, and saying which year refers to what makes the story accurate.",
    },
    {
      title: "Thought of in Osaka, then professor in Kyoto",
      body: "He produced the meson theory while at Osaka Imperial University. He received his doctorate there in 1938, and in May 1939 moved to Kyoto Imperial University to succeed his teacher, who had died suddenly the year before. Osaka University still has a Yukawa Memorial Room.",
    },
    {
      title: "The “not yet” in the presentation speech",
      body: "The presentation speech praised Yukawa’s ideas for greatly advancing research on atomic nuclei and cosmic rays, but it also said the theory had not yet reached a precise quantitative account of the nuclear force. A Nobel Prize can honour opening a path, not only finishing one.",
    },
  ],
  impact: {
    lead: "Meson theory is not an invention that turns straight into a product; it is a theory for understanding how matter works. Today there are research facilities that produce mesons in large numbers to study them.",
    imageAlt:
      "An experimental hall in a large building, with coloured concrete blocks stacked like a hill",
    imageCaption:
      "The hall of the J-PARC Hadron Experimental Facility (open day, 2016)",
    items: [
      {
        label: "A facility that makes mesons",
        value: "J-PARC Hadron Experimental Facility (Tokai, Ibaraki, Japan)",
        note: "Accelerated proton beams strike a gold target to produce beams of pions, kaons and other particles for experiments. The facility’s brochure introduces Yukawa as the person who explained the attraction that binds nucleons by the exchange of pions.",
      },
      {
        label: "Number of users",
        value: "210,000 person-days in total (all of J-PARC)",
        note: "J-PARC is run jointly by the Japan Atomic Energy Agency and the High Energy Accelerator Research Organization (KEK). About half of its users come from overseas. The figure is not for the Hadron Experimental Facility alone.",
      },
    ],
    moneyNote:
      "We did not find any official source that puts a monetary figure on the economic effect of meson theory. Aoharu Learn does not invent figures; it lists only published numbers.",
  },
};
