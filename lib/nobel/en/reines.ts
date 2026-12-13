import type { NobelEn } from "./types";

// フレデリック・ライネスの英語版。日本語のページ（laureates/reines.ts）の訳。新しい事実は足していない。

export const REINES_EN: NobelEn = {
  tagline:
    "A physicist who, for the first time, caught in an experiment the elusive neutrino, a particle predicted but never found.",
  data: [
    ["Born", "16 March 1918, Paterson, New Jersey, United States"],
    ["Died", "26 August 1998, Orange, California, United States"],
    ["Prize", "Nobel Prize in Physics 1995 (one half of the prize)"],
    ["Affiliation at the time", "University of California, Irvine (United States)"],
    ["Education", "1939: Stevens Institute of Technology (engineering); 1941: master’s from the same institute; 1944: doctorate in physics, New York University"],
    ["Career", "1959–66: head of physics at Case Institute of Technology; from 1966: University of California, Irvine"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "When a neutron in an atomic nucleus turns into a proton and gives off an electron, the energy did not add up. So it was thought that an invisible tiny particle, the “neutrino,” must also come out. But because it hardly interacts with anything, it could not be found.",
    },
    {
      title: "How he thought about it",
      body: "Reines and Cowan tried to catch the very rare reactions of the many neutrinos coming from a nuclear reactor by passing them through tanks of water. In 1956 they finally caught neutrinos (antineutrinos).",
    },
    {
      title: "How it was confirmed",
      body: "The Nobel Foundation’s announcement says neutrino detectors grew from about half a cubic meter of water in the 1950s to many thousands of cubic meters in the 1990s, and that neutrinos from the sun and exploding stars are also being searched for.",
    },
  ],
  stories: [
    {
      title: "Fascinated by light",
      body: "As a child, during a boring time, he curled his hand like a telescope to look at the twilight and noticed how strange light is. He was fascinated by light ever after.",
    },
    {
      title: "Scouts and radios",
      body: "He became an Eagle Scout, the highest rank, and built crystal radios from scratch.",
    },
    {
      title: "A key to the lab",
      body: "His high school science teacher gave him a key to the laboratory so he could use it anytime. His yearbook ambition was “to be a physicist extraordinaire.”",
    },
  ],
  impact: {
    lead: "The detection of the neutrino opened the way to studying invisible particles. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Detection of the neutrino",
        value: "1956",
        note: "He caught neutrinos from a reactor in water tanks, showing they exist.",
      },
      {
        label: "Growing detectors",
        value: "Thousands of cubic meters",
        note: "The Nobel Foundation’s announcement says detectors grew to thousands of cubic meters.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
