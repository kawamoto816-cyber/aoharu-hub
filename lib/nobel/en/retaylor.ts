import type { NobelEn } from "./types";

// リチャード・テイラーの英語版。日本語のページ（laureates/retaylor.ts）の訳。新しい事実は足していない。

export const RETAYLOR_EN: NobelEn = {
  tagline:
    "He grew up in a small Canadian town and, with the long accelerator at Stanford, found signs of quarks inside the proton.",
  data: [
    ["Born", "2 November 1929, Medicine Hat, Alberta, Canada"],
    ["Died", "22 February 2018, Stanford, California, United States"],
    ["Prize", "Nobel Prize in Physics 1990 (one third each with Friedman and Kendall)"],
    ["Affiliation at the time", "Stanford University (United States)"],
    ["Education", "University of Alberta (mathematics and physics, master’s); graduate school at Stanford University (doctorate)"],
    ["Career", "About 1958–61: a research group in Paris, France; from about 1961: Stanford Linear Accelerator Center (professor 1968)"],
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
      title: "A small prairie town",
      body: "He grew up in Medicine Hat, a small town on the Canadian prairie.",
    },
    {
      title: "Good at mathematics",
      body: "He was not an outstanding student in high school, but thanks to excellent teachers he did well in mathematics and science.",
    },
    {
      title: "Physics is great fun",
      body: "In graduate school at Stanford he found learning physics great fun, and worked hard to keep up with his classmates.",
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
        label: "Stanford Linear Accelerator Center",
        value: "From about 1961",
        note: "He designed experimental areas for the accelerator and worked in the electron-scattering group.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
