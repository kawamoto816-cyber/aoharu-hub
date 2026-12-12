import type { NobelEn } from "./types";

// アルネ・ティセリウスの英語版。日本語のページ（laureates/tiselius.ts）の訳。新しい事実は足していない。

export const TISELIUS_EN: NobelEn = {
  tagline:
    "He created “electrophoresis,” a method that moves substances by electric force and separates them by their different speeds. He showed that the proteins of serum, the liquid part of blood, are made up of several kinds.",
  photoAlt: "Black-and-white photograph of a man wearing glasses",
  photoCaption: "Arne Tiselius (1958)",
  data: [
    ["Born", "10 August 1902, Stockholm, Sweden"],
    ["Died", "29 October 1971"],
    ["Prize", "Nobel Prize in Chemistry 1948 (sole laureate)"],
    ["Affiliation at the time", "Uppsala University (Sweden)"],
    ["Education", "Uppsala University (chemistry; doctorate 1930)"],
    [
      "Career",
      "1925: assistant in Svedberg’s laboratory; 1938: research professor; later Vice-President and President of the Nobel Foundation",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "When electricity is applied to a liquid containing a mixture of small charged particles (molecules), the particles begin to move along the direction of the electric force. Then could this movement be used to separate mixed substances?",
    },
    {
      title: "How he thought about it",
      body: "Particles move at different speeds depending on the strength of their charge. In the 1930s Tiselius created “electrophoresis,” a method of separating substances by this difference in speed. In 1937 he improved the method further.",
    },
    {
      title: "How it was confirmed",
      body: "He applied the improved method to the proteins of serum, the liquid part of blood, and showed that the serum proteins are made up of several kinds. Electrophoresis became an important tool of chemical analysis.",
    },
  ],
  stories: [
    {
      title: "In Svedberg’s laboratory",
      body: "He studied chemistry at Uppsala University and from 1925 was an assistant in Svedberg’s laboratory. He kept his connection with Uppsala all his life.",
    },
    {
      title: "President of the Nobel Foundation",
      body: "He became Vice-President of the Nobel Foundation in 1947 and President in 1960.",
    },
    {
      title: "For the pharmaceutical and biotechnology industries",
      body: "Tiselius’s laboratory became very important for Sweden’s pharmaceutical and biotechnology industries.",
    },
  ],
  impact: {
    lead: "Electrophoresis became an important tool for separating and studying substances, and also led on to the pharmaceutical and biotechnology industries. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "The improved method of electrophoresis",
        value: "1937",
        note: "It was used in research on the proteins of serum.",
      },
      {
        label: "Role of the laboratory",
        value: "Pharmaceutical and biotechnology industries",
        note: "It became important for Sweden’s pharmaceutical and biotechnology industries.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
