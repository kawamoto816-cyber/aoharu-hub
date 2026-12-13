import type { NobelEn } from "./types";

// マックス・デルブリュックの英語版。日本語のページ（laureates/delbruck.ts）の訳。新しい事実は足していない。

export const DELBRUCK_EN: NobelEn = {
  tagline:
    "A German-born scientist who moved from physics to biology and studied problems of heredity by statistical methods, using viruses that infect bacteria (phages).",
  data: [
    ["Born", "4 September 1906, Berlin, Germany"],
    ["Died", "9 March 1981"],
    ["Prize", "Nobel Prize in Physiology or Medicine 1969 (one third)"],
    [
      "Affiliation at the time",
      "California Institute of Technology (United States)",
    ],
    [
      "Education",
      "In Göttingen, Germany, from astronomy to theoretical physics",
    ],
    [
      "Career",
      "1929–1932: research in Britain, Switzerland and Denmark; 1937: to the California Institute of Technology in the United States",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "A bacteriophage (phage) is a virus that attaches to a bacterium and inserts its own genetic material into it. New phages are then produced in large numbers inside the bacterium. Heredity still held many unanswered questions.",
    },
    {
      title: "How he thought about it",
      body: "Delbrück, Luria and Hershey brought the ideas of genetics and statistical methods into the study of phages.",
    },
    {
      title: "How it was confirmed",
      body: "In 1943 Delbrück and Luria showed, by statistical analysis, that bacteria, like more complex organisms, change through mutation.",
    },
  ],
  stories: [
    {
      title: "The youngest of seven",
      body: "He was born in Berlin, the youngest of seven children. As a child he was interested in astronomy.",
    },
    {
      title: "Bohr as the spark",
      body: "His interest in biology was sparked by the ideas of the physicist Bohr.",
    },
    {
      title: "What Is Life?",
      body: "A paper he wrote with colleagues in 1935 was widely introduced in Schrödinger’s small book What Is Life? (1945) and strongly influenced molecular biology in the late 1940s.",
    },
  ],
  impact: {
    lead: "Using phages and statistical methods, he shed new light on research into heredity. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Mutation in bacteria",
        value: "1943",
        note: "With Luria, he showed statistically that bacteria also change through mutation.",
      },
      {
        label: "Influence on molecular biology",
        value: "Late 1940s",
        note: "His 1935 paper, introduced in a book, influenced the development of molecular biology.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
