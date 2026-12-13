import type { NobelEn } from "./types";

// ジェームズ・クローニンの英語版。日本語のページ（laureates/cronin.ts）の訳。新しい事実は足していない。

export const CRONIN_EN: NobelEn = {
  tagline:
    "A physicist who, together with Fitch, found that the symmetry under swapping matter and antimatter is broken in nature.",
  data: [
    ["Born", "29 September 1931, Chicago, Illinois, United States"],
    ["Died", "25 August 2016, Saint Paul, Minnesota, United States"],
    ["Prize", "Nobel Prize in Physics 1980 (one half each with Fitch)"],
    ["Affiliation at the time", "University of Chicago (United States)"],
    [
      "Education",
      "1951: graduated from Southern Methodist University (physics and mathematics); 1955: doctorate, University of Chicago",
    ],
    [
      "Career",
      "1955–58: Brookhaven National Laboratory; 1958–71: Princeton University; from 1971: University of Chicago",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "For a long time physicists believed that nature has “symmetries.” It was thought that the laws of physics should stay the same even in a “mirror world” where left and right are swapped and matter and antimatter are swapped. It was already known that left–right symmetry can be broken.",
    },
    {
      title: "How they thought about it",
      body: "In 1964 Cronin and Fitch studied how particles called neutral K mesons decay, and found that the symmetry between matter and antimatter is broken.",
    },
    {
      title: "How it was confirmed",
      body: "The experiment also showed that the symmetry under which things stay the same when time is reversed does not hold. A reaction run with time reversed is not exactly the same as the reaction run forward.",
    },
  ],
  stories: [
    {
      title: "His high school physics teacher",
      body: "Encouraged by his high school physics teacher, he was drawn to science.",
    },
    {
      title: "Renowned teachers",
      body: "In graduate school at the University of Chicago he took classes from future Nobel laureates such as Fermi, Maria Mayer and Gell-Mann.",
    },
    {
      title: "Lecturing in French",
      body: "In 1964–65 he spent time at a research institute in France and learned French language and culture. Later he also gave lectures in French.",
    },
  ],
  impact: {
    lead: "The discovery that symmetry is broken greatly advanced understanding of the basic workings of nature. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Discovery of symmetry breaking",
        value: "1964",
        note: "From the way neutral K mesons decay, he found that the symmetry between matter and antimatter is broken.",
      },
      {
        label: "University of Chicago",
        value: "From 1971",
        note: "He became a professor of physics at the University of Chicago.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
