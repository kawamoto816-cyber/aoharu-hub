import type { NobelEn } from "./types";

// 江崎玲於奈の英語版。日本語のページ（laureates/esaki.ts）の訳。新しい事実は足していない。

export const ESAKI_EN: NobelEn = {
  tagline:
    "He confirmed by experiment that electrons can “tunnel” through a barrier inside a semiconductor. The tunnel diode (Esaki diode) came out of this work.",
  data: [
    ["Born", "12 March 1925, Osaka"],
    [
      "Prize",
      "Nobel Prize in Physics 1973 (half shared with Giaever; the other half to Josephson)",
    ],
    ["Affiliation at the time", "IBM Thomas J. Watson Research Center, USA"],
    [
      "University",
      "Graduated in physics from the University of Tokyo in 1947; doctorate from the University of Tokyo in 1959",
    ],
    [
      "Where he worked",
      "Kobe Kogyo (1947); Tokyo Tsushin Kogyo, now Sony (1956); IBM (from 1960)",
    ],
    ["Prize-winning paper", "1958, from work at Sony’s laboratory"],
    ["Later", "President of the University of Tsukuba from 1992"],
    [
      "Other honours",
      "Nishina Memorial Prize (1959); Japan Academy Prize (1965); Order of Culture (1974); IEEE Medal of Honor (1991); Japan Prize (1998)",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "A ball cannot get past a wall unless it has enough energy to go over it. But very small particles such as electrons also behave as waves, and they can sometimes slip through a barrier they should not be able to cross. This is the “tunnel effect.” By 1928 it had been used to explain how particles escape from atomic nuclei (alpha decay). Does the same thing happen inside a solid? That was the question.",
    },
    {
      title: "How he thought about it",
      body: "Esaki was studying semiconductors at Sony’s laboratory. If an extremely thin “barrier” is formed inside a semiconductor, electrons should tunnel through it. In a 1958 paper he demonstrated a new tunnel effect in semiconductors by experiment. The component that uses this phenomenon is the tunnel diode (Esaki diode).",
    },
    {
      title: "How it was confirmed",
      body: "After Esaki’s discovery, Giaever demonstrated tunnelling in superconductors by experiment in 1960, and in 1962 Josephson predicted theoretically a current flowing between superconductors. Half of the 1973 Nobel Prize in Physics was shared by Esaki and Giaever, and the other half went to Josephson.",
    },
  ],
  stories: [
    {
      title: "A discovery from a company laboratory",
      body: "The 1958 paper that led to the prize came not from a university but from a company laboratory, at Sony. Esaki left university in 1947 and joined Kobe Kogyo, then moved to Tokyo Tsushin Kogyo (now Sony) in 1956.",
      imageAlt:
        "Small components with thin leads on a white stand, next to a paper package labelled “SONY ESAKI DIODE”",
      imageCaption:
        "Sony Esaki diodes (on display at the UEC Communication Museum, University of Electro-Communications)",
    },
    {
      title: "The discovery came before the doctorate",
      body: "According to the Nobel Foundation, Esaki received his doctorate from the University of Tokyo in 1959. The paper that led to the prize had appeared the year before, in 1958.",
    },
    {
      title: "Another major piece of work: the superlattice",
      body: "After moving to IBM in 1960, Esaki conceived the “superlattice,” an artificial crystal made by stacking thin layers of different semiconductors. The citation for his 1998 Japan Prize refers to his contribution to the development of new functional materials through the creation and realization of the concept of man-made superlattice crystals.",
    },
  ],
  impact: {
    lead: "Research on tunnelling spread into the world of electronic components. The Nobel Foundation lists the following devices as having come from the three laureates’ discoveries.",
    items: [
      {
        label: "Devices that resulted",
        value: "Tunnel diodes and more",
        note: "The Nobel Foundation’s press release mentions tunnel diodes, detectors and transistors that use tunnelling, and certain semiconductor lasers.",
      },
      {
        label: "On to the next research",
        value: "Man-made superlattices",
        note: "The Japan Prize Foundation awarded Esaki the 1998 Japan Prize, saying that his man-made superlattices contributed to the development of materials with new functions.",
      },
    ],
    moneyNote:
      "We did not find any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
