import type { NobelEn } from "./types";

// ヘンリー・ケンドールの英語版。日本語のページ（laureates/hwkendall.ts）の訳。新しい事実は足していない。

export const HWKENDALL_EN: NobelEn = {
  tagline:
    "One of the physicists whose experiments firing electrons at protons showed that there are quarks inside. He also loved diving and mountain climbing.",
  data: [
    ["Born", "9 December 1926, Boston, Massachusetts, United States"],
    ["Died", "15 February 1999, Wakulla Springs State Park, Florida, United States"],
    ["Prize", "Nobel Prize in Physics 1990 (one third each with Friedman and Taylor)"],
    ["Affiliation at the time", "Massachusetts Institute of Technology (Cambridge, United States)"],
    ["Education", "From 1946 Amherst College (mathematics); from 1950 graduate school at MIT (doctorate)"],
    ["Career", "About five years in Hofstadter’s group at Stanford University; from around 1961 MIT"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Are the protons and neutrons at the center of atoms particles that cannot be divided further? In the early 1960s the idea was put forward that they are made of even smaller “quarks,” but it had not been confirmed.",
    },
    {
      title: "How they thought about it",
      body: "From the late 1960s to the early 1970s, the three fired fast electrons at protons and neutrons using an accelerator about 3 kilometers long at Stanford in the United States. The electrons bounced back at large angles far more often than expected.",
    },
    {
      title: "How it was confirmed",
      body: "This was a sign that there are even smaller particles inside protons and neutrons. It became the first evidence that quarks exist. The Nobel Foundation’s announcement says more than 99% of matter, including our bodies, is made of quarks and the gluons that hold them together.",
    },
  ],
  stories: [
    {
      title: "A diving business and books",
      body: "During college summers he ran a small diving and salvage business with a friend, and they wrote two books, on shallow-water diving and underwater photography.",
    },
    {
      title: "Mountain climbing",
      body: "At Stanford he took up rock and mountain climbing, and was even invited on an expedition to the Andes in South America.",
    },
    {
      title: "Around the world with a camera",
      body: "Later he traveled to the Himalayas and the Arctic, taking photographs.",
    },
  ],
  impact: {
    lead: "The experiments that looked inside the proton greatly advanced understanding of the basic particles of matter. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "The first evidence of quarks",
        value: "Late 1960s–early 1970s",
        note: "By firing electrons at protons and neutrons, he showed there are small particles inside.",
      },
      {
        label: "Electron-scattering experiments",
        value: "An accelerator about 3 km long",
        note: "He carried out experiments firing electrons at protons with the long accelerator at Stanford.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
