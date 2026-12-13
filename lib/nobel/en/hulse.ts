import type { NobelEn } from "./types";

// ラッセル・ハルスの英語版。日本語のページ（laureates/hulse.ts）の訳。新しい事実は足していない。

export const HULSE_EN: NobelEn = {
  tagline:
    "As a graduate student he found two stars circling each other (a binary pulsar), opening a “space laboratory” for testing Einstein’s theory.",
  data: [
    ["Born", "28 November 1950, New York, United States"],
    ["Prize", "Nobel Prize in Physics 1993 (one half each with Taylor)"],
    ["Affiliation at the time", "Princeton University (United States)"],
    ["Education", "1963: entered the Bronx High School of Science; 1970: Cooper Union (physics); 1975: doctorate, University of Massachusetts"],
    ["Career", "1975–77: National Radio Astronomy Observatory; from 1977: Princeton Plasma Physics Laboratory"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "A pulsar is a very small, heavy star that sends out radio waves as regularly as a lighthouse. Einstein’s theory said that heavy objects circling each other should give off “gravitational waves” and lose energy. But there was no way to test this.",
    },
    {
      title: "How they thought about it",
      body: "In 1974 Hulse, then a graduate student, and his teacher Taylor used a 300-meter radio telescope in Puerto Rico to find a pulsar that circles another star in less than eight hours.",
    },
    {
      title: "How it was confirmed",
      body: "The pulsar works like a clock as precise as an atomic clock. The two stars’ orbit gradually speeds up, matching well what Einstein’s theory predicts if gravitational waves are given off. Taylor and colleagues reported this at the end of 1978.",
    },
  ],
  stories: [
    {
      title: "Many hobbies",
      body: "As a child he enjoyed many hobbies: chemistry sets, construction kits, butterfly collecting, photography and telescopes.",
    },
    {
      title: "A homemade radio telescope",
      body: "In high school, from 1963, he built antennas from a book and assembled a radio telescope. It never worked well, but he learned a lot.",
    },
    {
      title: "Star orbits by computer",
      body: "At college he taught himself programming by writing his own programs that calculated the orbits of stars.",
    },
  ],
  impact: {
    lead: "The discovery of the binary pulsar opened the way to studying gravitational waves. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Discovery of the binary pulsar",
        value: "1974",
        note: "He found a pair of stars circling each other, one of which is a pulsar.",
      },
      {
        label: "Signs of gravitational waves",
        value: "Agreement within about 0.5%",
        note: "The Nobel Foundation’s announcement says the change in the orbit matched Einstein’s prediction to within about half a percent.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
