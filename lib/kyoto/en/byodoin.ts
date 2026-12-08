import type { KyotoEn } from "./types";

// 平等院の英語版。日本語のページ（spots/byodoin.ts）の訳。新しい事実は足していない。
// 名前の表記は、平等院の公式サイトの英語ページ（Byodoin Temple、Phoenix Hall、Hoshokan Museum）による。

export const BYODOIN_EN: KyotoEn = {
  name: "Byodoin Temple",
  tagline:
    "Fujiwara no Yorimichi turned the villa of his father, Michinaga, into a temple. The Phoenix Hall, standing on an island in a pond, is shown on the 10-yen coin.",
  data: [
    ["Beginning", "In Eishō 7 (1052) Fujiwara no Yorimichi made it a temple"],
    ["Phoenix Hall", "Completed in Tengi 1 (1053). National Treasure"],
    ["Principal image", "Seated Amida Nyorai (by Jōchō; National Treasure)"],
    ["World Heritage", "Historic Monuments of Ancient Kyoto (inscribed 1994)"],
    ["Location", "Uji, Kyoto Prefecture"],
  ],
  imageAlt:
    "Across a pond, the Phoenix Hall, shaped as if spreading wings to left and right. The building is reflected in the water",
  tour: [
    {
      alt: "A gate with vermilion pillars and the stone paving that leads to it",
      caption: "The entrance gate",
    },
    {
      alt: "The Phoenix Hall reflected in the pond",
      caption: "The Phoenix Hall and Aji-ike pond",
    },
    {
      alt: "The Phoenix Hall seen from an angle through pine trees",
      caption: "The Phoenix Hall from an angle",
    },
  ],
  points: [
    {
      title: "Paradise across the pond",
      body: "The Phoenix Hall stands facing east on an island in the pond (Aji-ike), and represents the Western Pure Land across the pond. The temple explains that it is the only building that survives from the age of the Fujiwara regents.",
      imageAlt:
        "The Phoenix Hall, standing on an island in the pond, seen from the front. Wing-like corridors extend to left and right",
      imageCaption: "The Phoenix Hall across the pond",
    },
    {
      title: "Why “Phoenix Hall”?",
      body: "Because from the front it looks like a bird spreading its wings, and because a pair of phoenixes sits on its roof, it came to be called the Phoenix Hall from the beginning of the Edo period. The present phoenixes are the second pair, put in place in 1968.",
      imageAlt: "A golden statue of a phoenix standing at the end of the roof",
      imageCaption: "A phoenix on the roof",
    },
    {
      title: "The Amida inside, and 52 bodhisattvas",
      body: "Inside the hall is enshrined the seated Amida Nyorai by Jōchō (277.2 cm high), and on the walls around it hung 52 Bodhisattvas on Clouds, riding on clouds.",
    },
  ],
  stories: [
    {
      title: "The year the Latter Age began",
      body: "1052, the year Yorimichi turned the villa into a temple, was thought to be the first year of mappō, the “Latter Age” in which the Buddha’s teaching declines. The temple presents this together with the beginning of Byodoin.",
    },
    {
      title: "The picture on the 10-yen coin",
      body: "In 1951 the Phoenix Hall and the seated Amida Nyorai became National Treasures, and in the same year the 10-yen coin with the design of the Phoenix Hall began to be issued.",
    },
    {
      title: "The great Heisei repair",
      body: "The Phoenix Hall also underwent major repairs in the Meiji and Shōwa eras, and the great Heisei repair was carried out in 2012–2014. In 2001 the Hoshokan Museum, which protects the temple’s treasures, opened.",
    },
  ],
  values: [
    "The Phoenix Hall of 1053 survives",
    "The Phoenix Hall and the seated Amida Nyorai are National Treasures",
    "The temple of Fujiwara no Yorimichi, of the age of the regents",
    "Jōchō’s Buddhist statue, and the design of a hall floating on a pond",
    "Chosen for the design of the 10-yen coin",
  ],
  quiz: [
    {
      q: "Which direction does the Phoenix Hall face?",
      a: "East",
      why: "So as to represent the Pure Land across the pond (to the west).",
    },
    {
      q: "How many phoenixes are on the roof?",
      a: "Two (a pair)",
      why: "The present phoenixes are the second pair, put in place in 1968.",
    },
    {
      q: "Look at a 10-yen coin in your pocket. What is shown on it?",
      a: "The Phoenix Hall",
      why: "10-yen coins with the design of the Phoenix Hall have been issued since 1951.",
    },
  ],
};
