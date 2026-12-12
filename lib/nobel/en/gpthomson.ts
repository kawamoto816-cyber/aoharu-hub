import type { NobelEn } from "./types";

// G・P・トムソンの英語版。日本語のページ（laureates/gpthomson.ts）の訳。新しい事実は足していない。

export const GPTHOMSON_EN: NobelEn = {
  tagline:
    "He passed electrons through very thin metal films and showed that electrons, though “particles,” behave like waves. His father was J. J. Thomson, who discovered the electron.",
  photoAlt:
    "Black-and-white photograph of a white-haired man wearing a name badge on his chest",
  photoCaption: "G. P. Thomson (1965)",
  data: [
    ["Born", "3 May 1892, Cambridge, United Kingdom"],
    ["Died", "10 September 1975"],
    ["Prize", "Nobel Prize in Physics 1937 (one half each with Davisson)"],
    ["Affiliation at the time", "London University"],
    [
      "Education",
      "Trinity College, University of Cambridge (mathematics, then physics)",
    ],
    [
      "Career",
      "Professor, University of Aberdeen (eight years); 1930–1952: Professor, Imperial College, London; 1952–1962: Master of Corpus Christi College, Cambridge",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "The electron was thought to be a small “particle.” But in quantum physics it came to be thought that particles might also behave as waves. Do electrons really behave as waves?",
    },
    {
      title: "How he thought about it",
      body: "At the University of Aberdeen, Thomson carried out experiments in which a stream of electrons was passed through a very thin metal film. If electrons are waves, a pattern characteristic of waves should appear after they pass through the film.",
    },
    {
      title: "How it was confirmed",
      body: "In 1927 the electrons that had passed through the film formed a pattern that can be explained as the “diffraction” of waves. It was shown that electrons, though particles, behave like waves. At about the same time, Davisson showed the same thing with a different kind of experiment. Electron diffraction later came to be widely used as a method of studying the surfaces of solids.",
    },
  ],
  stories: [
    {
      title: "His father was a physicist too",
      body: "His father, J. J. Thomson, was a professor at the University of Cambridge and is regarded as the discoverer of the electron. As a young man, Thomson did research under his father for a year.",
    },
    {
      title: "To an American university",
      body: "In the winter of 1929–1930 he visited Cornell University in the United States.",
    },
    {
      title: "Model ships",
      body: "His hobby was building model ships. He also wrote books for the general reader, including “The Atom.”",
    },
  ],
  impact: {
    lead: "The discovery of electron diffraction showed by experiment that electrons also behave as waves. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Year he showed that electrons are waves",
        value: "1927",
        note: "He showed it independently of Davisson, with a different kind of experiment.",
      },
      {
        label: "Use of electron diffraction",
        value: "Studying the surfaces of solids",
        note: "Electron diffraction came to be widely used in research on the surfaces of solids.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
