import type { NobelEn } from "./types";

// ドナルド・グレーザーの英語版。日本語のページ（laureates/glaser.ts）の訳。新しい事実は足していない。

export const GLASER_EN: NobelEn = {
  tagline:
    "He invented the “bubble chamber,” in which the paths of invisible particles show up as “trails of bubbles” in a liquid on the verge of boiling.",
  data: [
    ["Born", "21 September 1926, Cleveland, Ohio, United States"],
    ["Died", "28 February 2013"],
    ["Prize", "Nobel Prize in Physics 1960 (sole laureate)"],
    [
      "Affiliation at the time",
      "University of California, Berkeley (United States)",
    ],
    [
      "Education",
      "1946: Case Institute of Technology (physics and mathematics); doctorate at the California Institute of Technology (1949 according to the “Facts” page)",
    ],
    [
      "Career",
      "1949: University of Michigan; 1957: Professor at the same university; 1959: Professor of Physics, University of California, Berkeley",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "In the cloud chamber invented by Wilson, the paths of electrically charged particles could be seen. But a new tool was needed to study particles of higher energy.",
    },
    {
      title: "How he thought about it",
      body: "In 1952 Glaser invented the “bubble chamber.” The chamber is filled with a liquid on the verge of boiling. When an electrically charged particle races through it, it turns the atoms along its path into ions.",
    },
    {
      title: "How it was confirmed",
      body: "When the pressure in the chamber is then lowered, bubbles form around the ions. By photographing and studying this trail of bubbles, the path of the particle can be found. In this way it became possible to study high-energy particles.",
    },
  ],
  stories: [
    {
      title: "A mathematics teacher too",
      body: "In the spring of 1946 he taught mathematics at the Case Institute of Technology. For his graduation thesis he studied thin metal films using electrons.",
    },
    {
      title: "From physics to biology",
      body: "In 1962 according to the biographical page, or from the 1960s according to the “Facts” page, he left physics and moved to research in molecular biology. He had been drawn to molecular biology since his days as a graduate student.",
    },
    {
      title: "Research on how people see",
      body: "He later went on to research on the brain and nerves, studying how people see things by means of computer models.",
    },
  ],
  impact: {
    lead: "He made it possible to study the paths of invisible high-energy particles in photographs. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Invention of the bubble chamber",
        value: "1952",
        note: "It shows the paths of particles as trails of bubbles in a liquid on the verge of boiling.",
      },
      {
        label: "Experiments with the bubble chamber",
        value: "At accelerators",
        note: "At large accelerators in the United States (the Cosmotron and the Bevatron), he studied the lifetimes and decays of particles, among other things.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
