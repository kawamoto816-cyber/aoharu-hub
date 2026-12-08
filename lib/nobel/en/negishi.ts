import type { NobelEn } from "./types";

// 根岸英一の英語版。日本語のページ（laureates/negishi.ts）の訳。新しい事実は足していない。

export const NEGISHI_EN: NobelEn = {
  tagline:
    "He developed a way of using zinc in reactions that join carbon to carbon. It was also used to make, in quantity, a substance from a sea creature that acts on cancer cells.",
  photoAlt: "Photo of Ei-ichi Negishi wearing glasses and a yellow tie",
  photoCaption:
    "Ei-ichi Negishi (December 2010, Nobel Lecture at Stockholm University)",
  data: [
    ["Born", "14 July 1935, Changchun, China"],
    ["Died", "6 June 2021, Indianapolis, USA"],
    [
      "Prize",
      "Nobel Prize in Chemistry 2010 (shared with Heck and Akira Suzuki, one third each)",
    ],
    ["Affiliation at the time", "Purdue University, USA"],
    [
      "University",
      "Graduated from the University of Tokyo and went to the United States in 1960. Doctorate from the University of Pennsylvania, 1963",
    ],
    [
      "Where he worked",
      "Postdoctoral researcher at Purdue University (1966); assistant professor at Syracuse University (1972; associate professor 1976); Purdue University from 1979. Retired in 2019",
    ],
    [
      "Reaction developed",
      "1977: developed a method using zinc (the Negishi reaction)",
    ],
    ["Papers", "More than 400"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Many of the things around us, such as medicines and plastics, have a framework of carbon atoms joined together. To make new molecules, chemists want to join carbon to carbon exactly where they intend. But carbon is a stable element, and carbon atoms do not react with one another easily.",
    },
    {
      title: "How he thought about it",
      body: "The key was the metal palladium. When two carbon atoms meet on a palladium atom, they come close to each other and the reaction starts. Palladium speeds up the reaction but does not become part of the product. Heck began research on palladium at the end of the 1960s, and Negishi took up this reaction from the mid-1970s. According to the Nobel Foundation’s illustrated material, he developed a method using zinc in 1977. Two years later, in 1979, Akira Suzuki began using boron.",
    },
    {
      title: "How it was confirmed",
      body: "The reaction came to be used in laboratories and factories around the world. According to the Nobel Foundation, palladium-catalysed cross coupling is used in roughly a quarter of the reactions carried out in pharmaceutical companies. Negishi’s reaction was used to make discodermolide, a substance found in a marine sponge, in quantity in the laboratory.",
    },
  ],
  stories: [
    {
      title: "A sponge from 33 metres under the sea",
      body: "Discodermolide is a substance found in a marine sponge collected at a depth of 33 metres in the Caribbean Sea. Early experiments showed that it harms cancer cells. So it was made in quantity in the laboratory using Negishi’s reaction.",
    },
    {
      title: "Meeting Professor Brown",
      body: "In 1962, while studying at the University of Pennsylvania, Negishi met Professor Brown of Purdue University. In 1966 he became a postdoctoral researcher under Brown. In 1999 he became one of the first holders of a distinguished professorship named after Brown.",
    },
    {
      title: "More than 30 years at Purdue",
      body: "After serving as assistant and associate professor at Syracuse University, he joined the faculty of Purdue University in 1979. Purdue says Negishi did research there for more than 30 years.",
    },
  ],
  impact: {
    lead: "This reaction is used not only in laboratories but also in factories. The Nobel Foundation gives specific examples of where it is used.",
    items: [
      {
        label: "Making medicines",
        value: "About a quarter of reactions in pharmaceutical companies",
        note: "Palladium-catalysed cross coupling (the three laureates’ reactions taken together) is said to be used in roughly a quarter of the reactions carried out in pharmaceutical companies.",
      },
      {
        label: "Cancer research",
        value: "Synthesis of discodermolide",
        note: "A substance from a marine sponge that acts on cancer cells was made in large amounts using Negishi’s reaction.",
      },
    ],
    moneyNote:
      "We did not find any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
