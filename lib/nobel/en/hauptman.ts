import type { NobelEn } from "./types";

// ハーバート・ハウプトマンの英語版。日本語のページ（laureates/hauptman.ts）の訳。新しい事実は足していない。

export const HAUPTMAN_EN: NobelEn = {
  tagline:
    "A mathematician who used the power of mathematics to create a way of finding the shapes of molecules directly from X-ray pictures.",
  data: [
    ["Born", "14 February 1917, New York, United States"],
    ["Died", "23 October 2011, Buffalo, New York, United States"],
    ["Prize", "Nobel Prize in Chemistry 1985 (one half each with Karle)"],
    ["Affiliation at the time", "The Medical Foundation of Buffalo (New York, United States)"],
    ["Education", "1937: City College of New York (mathematics); 1939: master’s in mathematics, Columbia University; doctorate from the University of Maryland by 1954"],
    ["Career", "From 1947: joint research with Karle at a laboratory in Washington; from 1970: The Medical Foundation of Buffalo (research director 1972)"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "When X-rays are shone on a crystal, a pattern of many spots appears. The brightness of the spots can be measured, but to find where the atoms are, the “phase” of each X-ray (the shift of its peaks and troughs) is also needed. Phases cannot be measured, and this was a big problem.",
    },
    {
      title: "How they thought about it",
      body: "In the early 1950s Hauptman and Karle built equations that find the phases from the measured brightness. They used the facts that the density of electrons can never be negative, and that there are far more measurements than unknowns.",
    },
    {
      title: "How it was confirmed",
      body: "This made it possible to find the shape of molecules directly from the collected data (the direct method). It came into wide use together with fast computers, and the Nobel Foundation’s announcement says it helps find the 3D shapes of molecules in many fields of chemistry.",
    },
  ],
  stories: [
    {
      title: "Ever since he learned to read",
      body: "He said his interest in science and mathematics began as soon as he could read. In 1935 he won a prize in mathematics.",
    },
    {
      title: "A math-and-chemistry pair",
      body: "From 1947 he worked with Karle. Hauptman’s mathematics and Karle’s physical chemistry fitted together well.",
    },
    {
      title: "The 1953 book",
      body: "In 1953, with Karle, he published a book on solving the phase problem. Using ideas from probability was the key idea.",
    },
  ],
  impact: {
    lead: "The direct method became an important way to find the 3D shapes of molecules. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Equations for the phases",
        value: "Early 1950s",
        note: "He found phases from measured brightness, making it possible to determine molecular shapes directly.",
      },
      {
        label: "Across chemistry",
        value: "3D shapes of molecules",
        note: "The Nobel Foundation’s announcement says it is used in inorganic, organic and natural-product chemistry and more.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
