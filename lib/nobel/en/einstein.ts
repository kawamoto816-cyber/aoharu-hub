import type { NobelEn } from "./types";

// アインシュタインの英語版。日本語のページ（laureates/einstein.ts）の訳。新しい事実は足していない。

export const EINSTEIN_EN: NobelEn = {
  tagline:
    "Light is not only a wave; it also comes in “packets” of energy. With that idea, he solved the puzzle of the photoelectric effect, in which light knocks electrons out of a metal.",
  photoAlt:
    "Black-and-white photo of Einstein, with a moustache, standing in front of a blackboard",
  photoCaption: "Einstein lecturing in Vienna, 1921",
  data: [
    ["Born", "14 March 1879, Ulm, Germany"],
    ["Died", "18 April 1955, Princeton, USA"],
    [
      "Prize",
      "Nobel Prize in Physics 1921 (sole laureate). The 1921 prize was reserved because no nomination met the criteria, and it was awarded one year later, in 1922",
    ],
    ["Affiliation at the time", "Kaiser Wilhelm Institute for Physics, Berlin"],
    [
      "Education",
      "Schools in Munich and in Aarau, Switzerland; entered the Swiss Federal Polytechnic in Zurich in 1896. Graduated in 1901; doctorate in 1905",
    ],
    [
      "Career",
      "Unable to find a teaching post, he became a technical assistant at the Swiss Patent Office in Bern. Professor in Zurich (1909), Prague (1911) and Berlin (1914). Moved to the United States in 1933 and worked in Princeton",
    ],
    ["Citizenship", "Swiss (1901), German (1914), American (1940)"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Shine light on a metal and electrons fly out. This is the photoelectric effect. In 1887 Hertz noticed that light affects electric sparks, and in 1899 Lenard found that the cause was electrons being emitted. But a closer look showed something strange. The energy (speed) of the electrons does not depend on how strong the light is; stronger light only increases the number of electrons. What sets their energy is the frequency (colour) of the light. And below a certain frequency, no electrons come out at all, however strong the light. In the wave theory of light of the time, intensity should have been what mattered.",
    },
    {
      title: "How he thought about it",
      body: "In 1900 Planck had proposed that the energy of radiation comes in fixed-size units, “quanta.” Einstein took the idea further. Light itself is made of packets of energy (light quanta). The energy of one packet is set by the frequency of the light. An electron takes in one whole packet. Part of that energy is used to escape from the metal, and the rest becomes the electron’s energy of motion. So packets of low-frequency light cannot free an electron, no matter how many arrive.",
    },
    {
      title: "How it was confirmed",
      body: "Einstein’s law was a prediction that could be checked with numbers: how does the electrons’ energy change when the frequency of the light changes? The award ceremony speech says that Millikan in the United States and his students tested the law “most rigorously,” and that it passed the test brilliantly. Millikan received the 1923 Nobel Prize in Physics for measuring the smallest unit of electric charge and for his work on the photoelectric effect.",
    },
  ],
  stories: [
    {
      title: "A Nobel Prize one year late",
      body: "In 1921 the Nobel Committee decided that none of that year’s nominations met the criteria. The prize was carried over, and Einstein received “the 1921 prize” in 1922. It was announced on 9 November 1922.",
    },
    {
      title: "He could not come to the ceremony",
      body: "Einstein was not at the award ceremony on 10 December 1922. The record of the ceremony speech says he could not attend because he was far away from Sweden.",
    },
    {
      title: "While working at the patent office",
      body: "After university Einstein could not find a teaching job and became a technical assistant at the Swiss Patent Office in Bern. The Nobel Foundation lists a series of groundbreaking studies beginning in 1905 as his work. The special theory of relativity also dates from 1905, the same year he received his doctorate.",
    },
    {
      title: "Relativity got most of the attention",
      body: "The ceremony speech notes that most of the discussion about Einstein centred on his theory of relativity. But the prize citation names the law of the photoelectric effect, which the speech describes as work in the field of quantum theory.",
    },
    {
      title: "Leaving Germany",
      body: "In 1933 Einstein gave up his German citizenship for political reasons and moved to the United States. He continued his research at the Institute for Advanced Study in Princeton and became an American citizen in 1940.",
    },
  ],
  impact: {
    lead: "This law, which treats light as packets, became one of the foundations of quantum theory. Only what the sources say is listed here.",
    items: [
      {
        label: "Light and chemical reactions",
        value: "A foundation of photochemistry",
        note: "The ceremony speech says Einstein’s law became the basis of quantitative photochemistry, the study of chemical reactions caused by light, and compares it to Faraday’s law for electrolysis.",
      },
      {
        label: "The idea of the quantum",
        value: "From Planck (1918 prize) to Einstein",
        note: "Einstein extended to light itself the “quantum” idea that Planck proposed in 1900. Planck, too, received his 1918 Nobel Prize in Physics one year late, in 1919.",
      },
    ],
    moneyNote:
      "We did not find any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
