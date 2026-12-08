import type { NobelEn } from "./types";

// 梶田隆章の英語版。日本語のページ（laureates/kajita.ts）の訳。新しい事実は足していない。

export const KAJITA_EN: NobelEn = {
  tagline:
    "He found that neutrinos arriving from the far side of the Earth change into another type along the way. This overturned the belief that neutrinos have no mass.",
  data: [
    ["Born", "9 March 1959, Higashimatsuyama, Saitama Prefecture"],
    [
      "Prize",
      "Nobel Prize in Physics 2015 (shared with McDonald of Canada, one half each)",
    ],
    [
      "Affiliation at the time",
      "University of Tokyo, Kashiwa. Director of the Institute for Cosmic Ray Research",
    ],
    [
      "University",
      "Graduated from the Faculty of Science, Saitama University, then graduate school at the University of Tokyo. His doctoral supervisor was Masatoshi Koshiba",
    ],
    [
      "Where he worked",
      "Institute for Cosmic Ray Research, University of Tokyo, from 1988. Professor from 1999",
    ],
    [
      "Super-Kamiokande",
      "In a former mine at Kamioka, Hida, Gifu Prefecture, about 1,000 m underground. A tank about 40 m high and 40 m across holding 50,000 tonnes of water, with more than 10,000 light sensors. Observing since 1996",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Neutrinos are very small particles produced in the Sun and where cosmic rays strike the Earth’s atmosphere, among other places. There are three types: electron, muon and tau. In the theory of physics, the mass of the neutrino was thought to be zero. But soon after Kajita started work as a research associate, he was examining observation data with a program he had written himself and noticed that the results did not match what was expected. That is what drew him deep into neutrino research.",
    },
    {
      title: "How he thought about it",
      body: "Neutrinos produced in the atmosphere reach the detector both from the sky above and from the far side, straight through the Earth. Those from the far side travel more than 10,000 kilometres. He examined whether neutrinos change type during that long journey. The observations used Super-Kamiokande, built about 1,000 m underground at Kamioka in Gifu Prefecture.",
    },
    {
      title: "How it was confirmed",
      body: "In 1998 Kajita and his colleagues announced that nearly half of the muon-type atmospheric neutrinos coming from the far side of the Earth had changed into another type. If neutrinos change type (neutrino oscillation), they must have mass. The “Standard Model,” which assumed zero mass, had to be reconsidered. Counting from the Kamiokande era, the conclusion was reached after about ten years of experiments.",
    },
  ],
  stories: [
    {
      title: "Applause that went on for minutes",
      body: "According to an article by the Japanese government’s public relations office, when Kajita presented the result in 1998 the scientists in the hall stood up and applauded for several minutes.",
    },
    {
      title: "Two teachers",
      body: "At the press conference on the day the prize was announced, Kajita named Masatoshi Koshiba and the late Yoji Totsuka and thanked them. Koshiba, who built Kamiokande and received the Nobel Prize in Physics in 2002, was Kajita’s teacher in graduate school.",
    },
    {
      title: "A giant water tank 1,000 m underground",
      body: "Super-Kamiokande is about 1,000 m underground in a former mine at Kamioka. A tank about 40 m high and 40 m across holds 50,000 tonnes of pure water, and more than 10,000 light sensors catch the faint light that neutrinos produce in the water. Observation began in 1996.",
      imageAlt:
        "A glass light sensor shaped like a very large light bulb, on display under orange light",
      imageCaption:
        "A light sensor (photomultiplier tube) for Super-Kamiokande",
    },
    {
      title: "Hard to catch",
      body: "Neutrinos pass through almost everything. According to the government public relations article, although huge numbers of neutrinos from the Sun are passing through all the time, Super-Kamiokande can catch only about ten reactions a day.",
    },
  ],
  impact: {
    lead: "This research is not a technology for making things; it is a discovery for understanding nature. The Nobel Foundation explains that, now that neutrinos are known to have mass, the Standard Model needs to be revised.",
    items: [
      {
        label: "A belief that was shaken",
        value: "The neutrino’s mass is not zero",
        note: "The Standard Model had taken the mass of the neutrino to be zero. The finding that the types change into one another showed that neutrinos have mass.",
      },
      {
        label: "From teacher to student",
        value: "From Kamiokande to Super-Kamiokande",
        note: "Kamiokande, led by Masatoshi Koshiba, succeeded in observing neutrinos in 1987. The discovery by Kajita and his colleagues came at its successor, Super-Kamiokande.",
      },
    ],
    moneyNote:
      "We did not find any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
