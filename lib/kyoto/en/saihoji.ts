import type { KyotoEn } from "./types";

// 苔寺（西芳寺）の英語版。日本語のページ（spots/saihoji.ts）の訳。新しい事実は足していない。
// 名前の表記は、西芳寺の公式サイトの英語ページ（Saihoji | Kokedera (Moss Temple)）による。

export const SAIHOJI_EN: KyotoEn = {
  name: "Kokedera (Moss Temple)",
  formal: "Saihoji",
  tagline:
    "A temple whose garden is covered by more than 120 kinds of moss. The garden put in order by Musō Soseki is divided into two levels, upper and lower.",
  data: [
    ["Formal name", "Saihoji (“Kokedera” is a popular name)"],
    [
      "Garden",
      "Designed by Musō Soseki in 1339. Historic Site and Special Place of Scenic Beauty",
    ],
    ["Moss", "More than 120 kinds"],
    ["World Heritage", "Historic Monuments of Ancient Kyoto (inscribed 1994)"],
    ["Location", "Nishikyō Ward, Kyoto"],
  ],
  imageAlt:
    "Green moss covering the whole ground, and trees. A roofed gate and an earthen wall at the back",
  points: [
    {
      title: "Two gardens, upper and lower",
      body: "The garden is divided into two levels. The lower level is a pond-stroll garden that you walk round, centred on Ōgon-chi pond; the upper level is a karesansui garden that shows a landscape with stones.",
      imageAlt:
        "Moss-covered ground beside a pond, and trees standing straight",
      imageCaption: "The garden of pond and moss",
    },
    {
      title: "The moss was not there from the start",
      body: "The moss did not cover the garden from the beginning. It is said to have spread little by little, especially while the temple lay neglected in the Edo period.",
      imageAlt: "A carpet of moss with sunlight falling through the trees",
      imageCaption: "The moss that covers the garden",
    },
    {
      title: "Why the islands became higher (one theory)",
      body: "The temple’s records say that around the time Musō Soseki remade the garden, the islands of Ōgon-chi pond were almost level with the water. One theory is that mud dredged from the pond after each flood was piled on the islands, and moss grew there.",
    },
  ],
  stories: [
    {
      title: "“Kokedera” is a popular name",
      body: "The formal name is Saihoji. Because more than 120 kinds of moss cover the garden, it came to be called “Kokedera,” the Moss Temple.",
    },
    {
      title: "Gardens by the same person",
      body: "Musō Soseki, who designed the garden of Saihoji, also made the Sogen Pond Garden at Tenryu-ji. You can compare two gardens by the same person.",
    },
    {
      title: "One of the models for pavilions",
      body: "Ginkaku-ji explains its own Kannon hall (the Silver Pavilion) as a pavilion following the reliquary hall of Rokuon-ji (the Golden Pavilion) and the Ruri-den of Saihoji. The Ruri-den that once stood at Saihoji survives by name in the line of pavilions.",
    },
  ],
  values: [
    "Musō Soseki designed the garden in 1339",
    "The garden is a Historic Site and Special Place of Scenic Beauty",
    "A temple put in order by Musō Soseki",
    "A garden on two levels: a pond-stroll garden and a karesansui",
    "It had the Ruri-den, which Ginkaku-ji names in the line of pavilions",
  ],
  quiz: [
    {
      q: "What is the name of the pond at the centre of the lower garden?",
      a: "Ōgon-chi",
      why: "A pond-stroll garden that you walk round.",
    },
    {
      q: "About how many kinds of moss cover the garden?",
      a: "More than 120",
      why: "This is why it is called “Kokedera,” the Moss Temple.",
    },
    {
      q: "What kind of garden is the upper level?",
      a: "A karesansui (a garden that shows a landscape with stones)",
      why: "It is made differently from the pond-stroll garden of the lower level.",
    },
  ],
};
