import type { NobelEn } from "./types";

// ソール・パールマッターの英語版。日本語のページ（laureates/perlmutter.ts）の訳。新しい事実は足していない。

export const PERLMUTTER_EN: NobelEn = {
  tagline:
    "An American physicist who studied distant supernovae and found the universe’s expansion is speeding up. He also plays the violin.",
  data: [
    ["Born", "1959, Champaign-Urbana, Illinois, United States"],
    ["Prize", "Nobel Prize in Physics 2011 (one half of the prize)"],
    ["Affiliation at the time", "Lawrence Berkeley National Laboratory and University of California, Berkeley (United States)"],
    ["Education", "1981 Harvard University (physics); 1986 doctorate, UC Berkeley"],
    ["Career", "Professor of physics, UC Berkeley"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "The universe is expanding. Because of gravity, its expansion was thought to be gradually slowing down.",
    },
    {
      title: "How he thought about it",
      body: "Perlmutter’s team (from 1988) and Schmidt’s team (from late 1994) studied distant exploding stars (type Ia supernovae), which shine about as brightly as a whole galaxy. The distant supernovae were dimmer than expected.",
    },
    {
      title: "How it was confirmed",
      body: "In 1998 both teams announced that the universe’s expansion is not slowing but speeding up. The Nobel Foundation’s announcement says the “dark energy” thought to cause this makes up about three quarters of the universe.",
    },
  ],
  stories: [
    {
      title: "A playful lab",
      body: "His research group shared bold ideas every week and built “toys” such as a table-top particle accelerator.",
    },
    {
      title: "A robotic telescope",
      body: "As a student he used the group’s robotic telescope to test whether the Sun has an unseen companion star.",
    },
    {
      title: "Physics and music",
      body: "He plays the violin and created a “Physics & Music” course for undergraduates.",
    },
  ],
  impact: {
    lead: "The discovery of accelerating expansion greatly changed our view of the universe. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Team observations",
        value: "From 1988",
        note: "He began his team’s study of distant supernovae.",
      },
      {
        label: "Accelerating expansion",
        value: "1998",
        note: "From distant supernovae, they announced the universe’s expansion is speeding up.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
