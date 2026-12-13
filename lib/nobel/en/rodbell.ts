import type { NobelEn } from "./types";

// マーティン・ロッドベルの英語版。日本語のページ（laureates/rodbell.ts）の訳。新しい事実は足していない。

export const RODBELL_EN: NobelEn = {
  tagline:
    "He showed that for cells to receive messages there are three parts: one that receives, one that passes on, and one that amplifies.",
  data: [
    ["Born", "1 December 1925, Baltimore, Maryland, United States"],
    ["Died", "7 December 1998, Chapel Hill, North Carolina, United States"],
    ["Prize", "Nobel Prize in Physiology or Medicine 1994 (one half each with Gilman)"],
    ["Affiliation at the time", "National Institute of Environmental Health Sciences (North Carolina, United States)"],
    ["Education", "Baltimore City College (high school); Johns Hopkins University; 1954: doctorate in biochemistry, University of Washington"],
    ["Career", "After the University of Illinois, the US National Institutes of Health (including Anfinsen’s laboratory); 1981–83: University of Geneva, Switzerland"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "“Messages” such as hormones arrive at receptors on the cell surface. But how the news is passed into the cell was not known.",
    },
    {
      title: "How he thought about it",
      body: "From the late 1960s to the early 1970s Rodbell showed that for cells to receive a message, three parts are needed: one that receives (the receptor), one that passes on, and one that amplifies, and that a substance called GTP is needed to pass it on.",
    },
    {
      title: "How it was confirmed",
      body: "G proteins work like switches that turn messages on and off. The Nobel Foundation’s announcement says they are involved in seeing, smelling and tasting, and that in diseases such as cholera this switch gets stuck “on.”",
    },
  ],
  stories: [
    {
      title: "Chemistry and French",
      body: "His high school chemistry teacher spoke as if he personally knew the chemist Lavoisier. At first he was also drawn to languages such as French.",
    },
    {
      title: "Math and chemistry friends",
      body: "From elementary school, he and two neighborhood friends competed and learned mathematics and chemistry together.",
    },
    {
      title: "Floating fat cells",
      body: "In the early 1960s he found that fat cells freed with an enzyme float to the top, and his research grew from there.",
    },
  ],
  impact: {
    lead: "The discovery of G proteins greatly advanced understanding of how cells receive messages. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Three parts that pass on messages",
        value: "Around 1970",
        note: "He showed the three parts (receive, pass on, amplify) and the role of GTP.",
      },
      {
        label: "Research on fat cells",
        value: "1960s",
        note: "He studied how hormones work using fat cells.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
