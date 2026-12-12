import type { NobelEn } from "./types";

// C・T・R・ウィルソンの英語版。日本語のページ（laureates/ctrwilson.ts）の訳。新しい事実は足していない。

export const CTRWILSON_EN: NobelEn = {
  tagline:
    "He built the “cloud chamber.” It makes a trail of cloud along the path of a particle too small to see, so that the path can be photographed.",
  photoAlt: "Black-and-white portrait photograph of a man",
  photoCaption: "C. T. R. Wilson (1927)",
  data: [
    ["Born", "14 February 1869, Glencorse, near Edinburgh, Scotland, United Kingdom"],
    ["Died", "15 November 1959"],
    ["Prize", "Nobel Prize in Physics 1927 (one half each with Compton)"],
    ["Affiliation at the time", "University of Cambridge"],
    [
      "Education",
      "Owens College, Manchester; University of Cambridge (graduated 1892)",
    ],
    [
      "Career",
      "From 1900: taught at the Cavendish Laboratory, University of Cambridge; 1925: Professor, University of Cambridge",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "The small particles that fly out of radioactive substances, and the paths of electrons, cannot be seen. How could those paths be made visible?",
    },
    {
      title: "How he thought about it",
      body: "When a mixture of air and water vapour is expanded (its volume increased), small drops of water form. If the air contains electrically charged particles (ions), the drops form especially around them. Wilson decided to make use of this property.",
    },
    {
      title: "How it was confirmed",
      body: "At the beginning of 1911, inside a glass box (the cloud chamber), he saw and photographed for the first time the paths of alpha and beta particles and of electrons. Drops of water formed on the ions left behind by a particle, and its path appeared as a trail of cloud.",
    },
  ],
  stories: [
    {
      title: "Rings of light seen on a mountain top",
      body: "In the summer of 1894, on the summit of Ben Nevis in Scotland, he was fascinated by the coloured rings of light around shadows cast on mist and cloud. Trying to reproduce them in the laboratory was the start of his research on the cloud chamber.",
    },
    {
      title: "Supporting the Compton effect",
      body: "In the discovery by Compton, who shared the prize, the cloud chamber showed the paths of the recoiling electrons and made the Compton effect certain. It was later used in many discoveries, including that of the positron.",
    },
    {
      title: "The electricity of thunderstorms",
      body: "He was also interested in the weather, and for many years studied electricity in the air and in thunderclouds. The last paper he wrote was also on the theory of thundercloud electricity.",
    },
  ],
  impact: {
    lead: "The cloud chamber was used in research on atoms and atomic nuclei as a tool that shows the movement of invisible particles. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "First photographs of tracks",
        value: "1911",
        note: "He photographed the paths of alpha and beta particles and of electrons.",
      },
      {
        label: "Rutherford’s words",
        value: "The most original apparatus in the history of science",
        note: "This is how Rutherford described the cloud chamber.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of the cloud chamber. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
