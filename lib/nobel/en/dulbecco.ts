import type { NobelEn } from "./types";

// レナート・ダルベッコの英語版。日本語のページ（laureates/dulbecco.ts）の訳。新しい事実は足していない。

export const DULBECCO_EN: NobelEn = {
  tagline:
    "He showed that the genetic material of viruses that cause cancer enters the genes of a cell.",
  data: [
    ["Born", "22 February 1914, Catanzaro, Italy"],
    ["Died", "19 February 2012, La Jolla, California, United States"],
    [
      "Prize",
      "Nobel Prize in Physiology or Medicine 1975 (one third each with Baltimore and Temin)",
    ],
    [
      "Affiliation at the time",
      "Imperial Cancer Research Fund Laboratory (London, United Kingdom)",
    ],
    [
      "Education",
      "1930: finished secondary school at 16; studied medicine at the University of Turin (graduated 1936)",
    ],
    [
      "Career",
      "1947: to the United States (research with Luria in Indiana); 1949: California Institute of Technology; 1962: Salk Institute; 1972: Imperial Cancer Research Fund Laboratory, London",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "In 1910 Rous had shown that there are viruses that cause cancer. How, then, do such viruses turn cells cancerous?",
    },
    {
      title: "How he thought about it",
      body: "In the 1950s Dulbecco and his colleagues showed that the genetic material (DNA) of the virus enters the genes of the cell.",
    },
    {
      title: "How it was confirmed",
      body: "The viral genetic material that has entered the cell’s genes causes the cell to multiply abnormally. This research also laid the groundwork for the later discovery concerning RNA viruses.",
    },
  ],
  stories: [
    {
      title: "A boy who built a seismograph",
      body: "As a child he loved physics and built an electronic seismograph at a small meteorological observatory in Imperia, Italy.",
    },
    {
      title: "Choosing medicine",
      body: "At the University of Turin he chose medicine rather than physics or mathematics, and graduated in 1936.",
    },
    {
      title: "Meeting viruses",
      body: "He crossed to the United States in 1947 and began research on viruses under Luria in Indiana. Temin was later a student in Dulbecco’s laboratory.",
    },
  ],
  impact: {
    lead: "Research on tumour viruses advanced understanding of the link between cancer and genes. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Research on tumour viruses",
        value: "1950s",
        note: "He showed that the genetic material of the virus enters the genes of the cell.",
      },
      {
        label: "Salk Institute",
        value: "From 1962",
        note: "He moved to the Salk Institute and later also served as its President (1988–1992).",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
