import type { NobelEn } from "./types";

// ジェローム・カールの英語版。日本語のページ（laureates/karle.ts）の訳。新しい事実は足していない。

export const KARLE_EN: NobelEn = {
  tagline:
    "A chemist who, together with Hauptman, created a way of finding the shapes of molecules directly from X-ray pictures.",
  data: [
    ["Born", "18 June 1918, New York, United States"],
    ["Died", "6 June 2013, Annandale, Virginia, United States"],
    ["Prize", "Nobel Prize in Chemistry 1985 (one half each with Hauptman)"],
    ["Affiliation at the time", "US Naval Research Laboratory (Washington)"],
    ["Education", "1933: entered City College of New York; 1938: master’s, Harvard University; 1944: doctorate, University of Michigan"],
    ["Career", "New York State Health Department; from 1946: the laboratory in Washington; 1981–84: president of the International Union of Crystallography"],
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
      title: "Music competitions",
      body: "As a child he took part in music competitions in New York. But he felt that playing in front of people did not suit him.",
    },
    {
      title: "Piano ended by the commute",
      body: "In 1933 he entered City College of New York. A three-hour subway commute every day left no time for piano practice.",
    },
    {
      title: "A first small contribution",
      body: "After college, working at the health department, he developed a method for measuring fluorine in tap water. It became a widely used method.",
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
        label: "President of the International Union of Crystallography",
        value: "1981–1984",
        note: "He served as president of the international association of crystallographers.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
