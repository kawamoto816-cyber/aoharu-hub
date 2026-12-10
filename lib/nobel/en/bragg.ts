import type { NobelEn } from "./types";

// ブラッグ父子の英語版。日本語のページ（laureates/bragg.ts）の訳。新しい事実は足していない。

export const BRAGG_EN: NobelEn = {
  tagline:
    "Father and son together created a method of using X-rays to study how atoms are arranged inside a crystal. They found the relation between the wavelength of the X-rays, the angle at which they strike, and the spacing of the layers of atoms, and opened up the new field of “studying crystals with X-rays.”",
  photoAlt: "Black-and-white portrait of an elderly man with a moustache",
  photoCaption: "The father, William Henry Bragg (1915)",
  data: [
    [
      "Father: William Henry Bragg",
      "Born 2 July 1862 in Britain, died March 1942. Professor at the University of Adelaide, the University of Leeds and the University of London (University College)",
    ],
    [
      "Son: William Lawrence Bragg",
      "Born 31 March 1890 in Adelaide, Australia, died 1 July 1971. At the time of the prize: Victoria University of Manchester",
    ],
    ["Prize", "Nobel Prize in Physics 1915 (father and son, half each)"],
    [
      "The son’s age",
      "25 at the time of the prize. The biographical page describes him as the youngest laureate ever",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "In 1912 Laue showed that when X-rays strike a crystal, a diffraction pattern is formed. Then how could one read from that pattern how the atoms are arranged inside the crystal?",
    },
    {
      title: "How he thought about it",
      body: "Prompted by Laue’s discovery, the son, Lawrence, began his research in the autumn of 1912. The atoms in a crystal are arranged like a stack of layers. He found that there is a fixed relation between the wavelength of the X-rays, the angle at which they strike, and the spacing of the layers of atoms.",
    },
    {
      title: "How it was confirmed",
      body: "Father and son worked together in 1913–1914 and used this relation to study the structures of many kinds of crystals. According to the biographical page, their work created the new field of “studying crystal structure with X-rays.”",
    },
  ],
  stories: [
    {
      title: "From Australia to Britain",
      body: "The father taught mathematics and physics at the University of Adelaide in Australia. The son was born in Adelaide and studied mathematics at the University of Adelaide. In 1909 the son moved to Britain with his father.",
    },
    {
      title: "Research at 23",
      body: "According to the son’s facts page, Lawrence did this research when he was still about 23.",
    },
    {
      title: "Research on sound during the war",
      body: "During the First World War, the father studied how to detect sounds under water, and the son studied techniques for finding positions by sound.",
    },
    {
      title: "Stockholm, 50 years later",
      body: "In December 1965 the son gave a lecture in Stockholm to mark 50 years since the prize.",
    },
  ],
  impact: {
    lead: "The method of studying crystal structure with X-rays became an important way of knowing the structure of matter at the level of atoms. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "The son’s age at the prize",
        value: "25",
        note: "The biographical page describes him as the youngest laureate ever.",
      },
      {
        label: "Joint research of father and son",
        value: "1913–1914",
        note: "This research created the new field of studying crystal structure with X-rays.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of X-ray crystal structure analysis. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
