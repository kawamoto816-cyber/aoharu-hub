import type { NobelEn } from "./types";

// リヒャルト・ジグモンディの英語版。日本語のページ（laureates/zsigmondy.ts）の訳。新しい事実は足していない。

export const ZSIGMONDY_EN: NobelEn = {
  tagline:
    "He devised the “ultramicroscope” for seeing very small particles (colloids) that an ordinary microscope cannot show. He studied liquids containing particles of gold and laid the foundations of colloid chemistry.",
  photoAlt: "Black-and-white portrait photograph of a man with a white beard",
  photoCaption: "Richard Zsigmondy (around 1926)",
  data: [
    ["Born", "1 April 1865, Vienna, Austria"],
    ["Died", "24 September 1929, Göttingen, Germany"],
    [
      "Prize",
      "Nobel Prize in Chemistry 1925 (sole laureate; actually presented in 1926)",
    ],
    ["Affiliation at the time", "Göttingen University"],
    [
      "Education",
      "Vienna Technical University; from 1887, organic chemistry in Munich",
    ],
    [
      "Career",
      "1893: Graz Technical University; the Schott glass works in Jena (until 1900); 1907: Professor, Göttingen University",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "A “colloid” is very small particles finely scattered in another substance. The particles were too small to be seen with an ordinary microscope. Is a colloid solution the same as a plain solution in water, or is it a mixture containing particles?",
    },
    {
      title: "How he thought about it",
      body: "In 1902 Zsigmondy had the idea of shining light from a direction at right angles to the direction of viewing. Together with his colleague Siedentopf, he built the “ultramicroscope” that uses this idea.",
    },
    {
      title: "How it was confirmed",
      body: "Seen through the ultramicroscope, a colloid solution turned out to contain particles. He showed that colloids are heterogeneous (a mixture containing particles). This method became the foundation of colloid chemistry.",
    },
  ],
  stories: [
    {
      title: "Gold colloids at a glass works",
      body: "Research on giving glass and ceramics brilliant colours led him to work at the glass works in Jena. There he found a way to make a liquid containing particles of gold (a gold colloid) the same way every time.",
    },
    {
      title: "Brothers who loved the mountains",
      body: "His father was a dentist and died when Zsigmondy was 15. His mother encouraged outdoor activities, and with his brothers he enjoyed climbing, swimming and diving.",
    },
    {
      title: "Nobel Prize money for the institute",
      body: "At the time, the institute was suffering from shortages. The Nobel Prize money helped to overcome these difficulties.",
    },
  ],
  impact: {
    lead: "The ultramicroscope and the study of colloids became a foundation of the science of very small particles. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Idea of the ultramicroscope",
        value: "1902",
        note: "Light is shone from a direction at right angles to the direction of viewing.",
      },
      {
        label: "Book",
        value: "A textbook of colloid chemistry",
        note: "He wrote a textbook of colloid chemistry.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of colloid research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
