import type { NobelEn } from "./types";

// アウグスト・クローグの英語版。日本語のページ（laureates/krogh.ts）の訳。新しい事実は足していない。

export const KROGH_EN: NobelEn = {
  tagline:
    "He showed that when a muscle works, fine blood vessels (capillaries) that are normally closed open up, so that plenty of oxygen reaches the muscle. With his wife Marie, he also studied how oxygen enters the blood in the lungs.",
  photoAlt: "Black-and-white portrait photograph of a man with a moustache",
  photoCaption: "August Krogh (about 1920)",
  data: [
    ["Born", "15 November 1874, Grenaa, Denmark"],
    ["Died", "13 September 1949, Copenhagen, Denmark"],
    ["Prize", "Nobel Prize in Physiology or Medicine 1920 (sole laureate)"],
    ["Affiliation at the time", "University of Copenhagen"],
    [
      "Education",
      "At the University of Copenhagen, moved from medicine to zoology. From 1897 in the laboratory of Christian Bohr",
    ],
    [
      "Career",
      "1908: associate professor of animal physiology at the University of Copenhagen; 1916: professor (until 1945)",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "During exercise, muscles use a great deal of oxygen. Until then it had been thought that exercise speeds up the flow of blood, and so more oxygen arrives.",
    },
    {
      title: "How he thought about it",
      body: "Krogh created methods for measuring the oxygen in the blood accurately and investigated. In the 1910s he showed that the amount of oxygen delivered is regulated by the opening and closing of the fine blood vessels in the muscle, the “capillaries.”",
    },
    {
      title: "How it was confirmed",
      body: "At rest, only a few capillaries are open. When the muscle works, capillaries that were closed open up, and the surface through which oxygen soaks in grows larger. For this research he received the Nobel Prize in 1920.",
    },
  ],
  stories: [
    {
      title: "Research with his wife Marie",
      body: "In 1905 he married Marie, a medical student. The two carried out much research together. In 1910 they showed that the movement of oxygen between the air in the lungs and the blood can be explained by soaking through (diffusion) alone. Marie, too, became a doctor of medicine with research on the diffusion of gases in the lungs.",
    },
    {
      title: "An expedition to Greenland",
      body: "In 1902 he went to Disko in northern Greenland and studied the carbon dioxide and oxygen dissolved in the water. This became a clue for thinking about how the sea is involved with carbon dioxide in the atmosphere.",
    },
    {
      title: "A master instrument-maker",
      body: "He built many pieces of experimental equipment, such as a device for recording the volume of breath (a spirometer) and a bicycle-like exercise device (an ergometer). The spirometer was also used in hospitals.",
    },
  ],
  impact: {
    lead: "The discovery of how capillaries work became a foundation for thinking about exercise and the workings of the body. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Research on capillaries",
        value: "1910s",
        note: "He showed that the opening and closing of capillaries regulates the amount of oxygen reaching the muscles.",
      },
      {
        label: "A book on capillaries",
        value: "1922",
        note: "He wrote “The Anatomy and Physiology of Capillaries.”",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of the research on capillaries. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
