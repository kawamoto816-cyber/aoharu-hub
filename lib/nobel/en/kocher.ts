import type { NobelEn } from "./types";

// テオドール・コッハーの英語版。日本語のページ（laureates/kocher.ts）の訳。新しい事実は足していない。

export const KOCHER_EN: NobelEn = {
  tagline:
    "A surgeon who made operations on the thyroid gland, in the neck, safe. Because serious disorders appeared when the whole thyroid was removed, he made clear that the thyroid does work the body cannot do without.",
  photoAlt:
    "Sepia portrait photograph of a seated elderly man with a white beard",
  photoCaption: "Theodor Kocher (photograph by L. Zumbühl, Bern)",
  data: [
    ["Born", "25 August 1841, Bern, Switzerland"],
    ["Died", "27 July 1917, Bern"],
    ["Prize", "Nobel Prize in Physiology or Medicine 1909 (sole laureate)"],
    ["Affiliation at the time", "University of Bern"],
    [
      "Education",
      "1865: doctorate. Studied surgery under Billroth, Langenbeck and others",
    ],
    [
      "Career",
      "1866: assistant to Lücke; 1872: professor of surgery at the University of Bern and director of the university’s surgical clinic",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "The thyroid gland is in the neck. When it swells and grows large (goitre), in severe cases it becomes hard to breathe. Attempts were therefore made to remove it by surgery, but this was dangerous and could cause serious health problems.",
    },
    {
      title: "How he thought about it",
      body: "As methods of antisepsis spread, far fewer people died from the operation itself, and operations removing the whole thyroid increased. But some time after the operation, serious disorders could appear, such as weakened muscles, swelling of the limbs and face, and anaemia.",
    },
    {
      title: "How it was confirmed",
      body: "In 1883 Kocher showed that the thyroid is indispensable to the working of the body, and that in surgery a part of the thyroid that can still function must always be left. According to the award ceremony speech, this principle was followed in operations ever after, and thousands of people regained their health through his operations.",
    },
  ],
  stories: [
    {
      title: "He never left Bern",
      body: "He became professor of surgery at the University of Bern in 1872. He was invited by several universities abroad, but declined and stayed in Bern.",
    },
    {
      title: "From antisepsis to asepsis",
      body: "At first he put his effort into antiseptic methods, studying such things as disinfected thread (catgut). After that, he is said to have been one of the earliest to move on to “aseptic” surgery, in which germs are kept out from the start.",
    },
    {
      title: "Many kinds of operations",
      body: "Besides the thyroid, he also studied operations for hernia, the stomach and intestines, gallstones and more. His textbook of surgery went through six editions and was translated into many languages.",
    },
    {
      title: "A gift to the university",
      body: "In 1912, three years after the prize, he donated 200,000 Swiss francs to the University of Bern, and it was used for a research institute in biology.",
    },
  ],
  impact: {
    lead: "The principle of leaving a part of the thyroid in surgery protected the lives and health of many patients. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "People who regained their health",
        value: "Thousands",
        note: "The award ceremony speech states that thousands of people regained their health through Kocher’s operations.",
      },
      {
        label: "Gift to the university",
        value: "200,000 Swiss francs",
        note: "In 1912 he donated it to the University of Bern, and it was used for a research institute in biology.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of thyroid surgery. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
