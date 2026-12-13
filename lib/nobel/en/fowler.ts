import type { NobelEn } from "./types";

// ウィリアム・ファウラーの英語版。日本語のページ（laureates/fowler.ts）の訳。新しい事実は足していない。

export const FOWLER_EN: NobelEn = {
  tagline:
    "He revealed how nuclear reactions inside stars make many elements from hydrogen. He loved trains from childhood.",
  data: [
    ["Born", "9 August 1911, Pittsburgh, Pennsylvania, United States"],
    ["Died", "14 March 1995, Pasadena, California, United States"],
    ["Prize", "Nobel Prize in Physics 1983 (one half each with Chandrasekhar)"],
    ["Affiliation at the time", "California Institute of Technology (Pasadena, United States)"],
    ["Education", "High school in Lima, Ohio; Ohio State University (engineering physics); graduate school at the California Institute of Technology"],
    ["Career", "Research at the California Institute of Technology; 1954–55: University of Cambridge, United Kingdom; 1976: elected president of the American Physical Society"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Stars form when clouds of gas and dust contract under gravity. When the center gets hot, reactions between atomic nuclei begin, hydrogen turns into helium, and the star shines for a long time. What happens to a star after that, and what goes on inside it?",
    },
    {
      title: "How he thought about it",
      body: "In the 1950s Fowler and his colleagues showed that the nuclear reactions at the centers of stars not only produce the energy of starlight but also make many elements from the original hydrogen.",
    },
    {
      title: "How it was confirmed",
      body: "The elements made this way became the materials of the Earth and many things in the universe. The Nobel Foundation’s announcement says the theory of how the elements formed was further confirmed by later research.",
    },
  ],
  stories: [
    {
      title: "Trains in the rail yard",
      body: "As a boy he spent hours in the railway switching yards near his home. On his 60th birthday his colleagues gave him a model locomotive.",
    },
    {
      title: "Starting from an essay on cement",
      body: "Having won a prize for an essay about cement, he first studied ceramic engineering at university. He then moved to a newly created engineering physics course.",
    },
    {
      title: "Connecting with the stars",
      body: "At the California Institute of Technology he studied nuclear reactions. In 1939 Bethe announced how reactions work inside stars, and the reactions he was studying became connected to the stars.",
    },
  ],
  impact: {
    lead: "Learning how elements are made inside stars revealed where the materials of our bodies and of the Earth came from. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Making elements inside stars",
        value: "1950s",
        note: "He showed that nuclear reactions inside stars make many elements.",
      },
      {
        label: "A theory of how elements formed",
        value: "1950s",
        note: "The Nobel Foundation’s announcement says that, with colleagues, he built a complete theory of how the elements formed.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
