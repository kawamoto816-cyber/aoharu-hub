import type { NobelEn } from "./types";

// アダ・ヨナットの英語版。日本語のページ（laureates/yonath.ts）の訳。新しい事実は足していない。

export const YONATH_EN: NobelEn = {
  tagline:
    "An Israeli scientist who pioneered crystallizing ribosomes to study their structure. A story about hibernating bears gave her the idea.",
  data: [
    ["Born", "22 June 1939, Jerusalem (now Israel)"],
    ["Prize", "Nobel Prize in Chemistry 2009 (one third each with Ramakrishnan and Steitz)"],
    ["Affiliation at the time", "Weizmann Institute of Science (Rehovot, Israel)"],
    ["Education", "Hebrew University of Jerusalem (chemistry, biochemistry, biophysics); 1968 doctorate, Weizmann Institute of Science"],
    ["Career", "Mellon Institute and MIT, US; from late 1970 Weizmann Institute (set up Israel’s first biological crystallography lab)"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "In cells, tiny factories called ribosomes make proteins based on the DNA blueprint. But ribosomes are very large and complex, and their structure was unknown.",
    },
    {
      title: "How she thought about it",
      body: "Ramakrishnan, Steitz and Yonath used X-rays to find where the hundreds of thousands of atoms in the ribosome are, revealing its 3D map around 2000.",
    },
    {
      title: "How it was confirmed",
      body: "The Nobel Foundation’s announcement says many antibiotics work by blocking bacterial ribosomes. 3D models showing how antibiotics bind to the ribosome are used to develop new antibiotics.",
    },
  ],
  stories: [
    {
      title: "Hibernating bears",
      body: "An article on hibernating bears that pack their ribosomes in orderly arrays gave her the idea for crystallizing ribosomes.",
    },
    {
      title: "A saying about curly hair",
      body: "After the prize, a new saying appeared in Israel: “Curly hair means a head full of ribosomes.”",
    },
  ],
  impact: {
    lead: "The 3D map of the ribosome helps understanding of life and development of new medicines. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Map of the ribosome",
        value: "Around 2000",
        note: "They revealed the arrangement of the ribosome’s atoms using X-rays.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
