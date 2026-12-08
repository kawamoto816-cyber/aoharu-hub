import type { KyotoEn } from "./types";

// 下鴨神社の英語版。日本語のページ（spots/shimogamo.ts）の訳。新しい事実は足していない。
// 名前の表記は、ユネスコ世界遺産センターの構成資産の一覧（Kamomioya-jinja (Shimogamo Shrine)）による。神社の公式の英語ページは読めなかった。

export const SHIMOGAMO_EN: KyotoEn = {
  name: "Shimogamo Shrine",
  formal: "Kamomioya-jinja",
  tagline:
    "A shrine standing in a forest where two rivers meet. Its main sanctuaries stand side by side, east and west, and both are National Treasures.",
  data: [
    ["Formal name", "Kamomioya-jinja"],
    [
      "Enshrined deities",
      "Kamotaketsunumi no Mikoto (west sanctuary) and Tamayorihime no Mikoto (east sanctuary)",
    ],
    [
      "Founding",
      "The exact year is unknown (according to the shrine’s official site)",
    ],
    [
      "Cultural properties",
      "The two main sanctuaries, east and west (National Treasures); 53 shrine buildings (Important Cultural Properties)",
    ],
    ["World Heritage", "Historic Monuments of Ancient Kyoto (inscribed 1994)"],
    [
      "Location",
      "Sakyō Ward, Kyoto, at the confluence of the Kamo and Takano rivers",
    ],
  ],
  imageAlt:
    "At the back of an open space of white sand, a vermilion two-storey gate with corridors extending to left and right. Large trees on both sides",
  tour: [
    {
      alt: "The vermilion two-storey gate, with corridors extending to left and right",
      caption: "The two-storey gate (rōmon)",
    },
    {
      alt: "The Maidono standing in a court of white sand, with a building to its left",
      caption: "The Maidono (right) and the Shinpukuden (left)",
    },
    {
      alt: "A small shrine standing beyond a vermilion fence, with trees around it",
      caption: "Around the Mitarashi shrine",
    },
  ],
  points: [
    {
      title: "Between two rivers",
      body: "The shrine stands where the Kamo River and the Takano River meet. The name “Shimogamo” comes from its being enshrined on the lower reaches of the Kamo River.",
    },
    {
      title: "There are two main sanctuaries",
      body: "The main sanctuaries stand side by side, east and west. Kamotaketsunumi no Mikoto is enshrined in the west, and his child Tamayorihime no Mikoto in the east. A parent and child deity are enshrined side by side.",
    },
    {
      title: "Tadasu no Mori",
      body: "The forest that wraps the approach is “Tadasu no Mori.” The shrine explains that it is a forest preserving vegetation from ancient times. It is not a garden; the forest itself is the shrine’s grounds.",
      imageAlt: "A wide earthen approach surrounded by tall trees",
      imageCaption: "The approach through Tadasu no Mori",
    },
  ],
  stories: [
    {
      title: "Renewal every 21 years",
      body: "Shimogamo Shrine carries out a periodic renewal (shikinen sengū) every 21 years. The system was fixed in 1036. Because the main sanctuaries are National Treasures, they cannot all be made new, so the renewal is based on repairs such as re-roofing and re-lacquering. The next is in 2036.",
    },
    {
      title: "The beginning of the Aoi Festival",
      body: "The Aoi Festival (Kamo Festival) is held every year on 15 May. According to the shrine, its origin is said to be that in the fifth year of Emperor Kinmei (544) harvests failed repeatedly and a festival was held with horses being run.",
    },
    {
      title: "Horses running through the forest",
      body: "On 3 May, before the Aoi Festival, yabusame (mounted archery) is held on the riding ground in Tadasu no Mori. Like the festival’s origin, it is an event in which horses play the leading part.",
    },
  ],
  values: [
    "So old that the year of its founding is unknown",
    "The two main sanctuaries are National Treasures; 53 shrine buildings are Important Cultural Properties",
    "After Heian-kyō was built, the first shrine (ichinomiya) of Yamashiro Province",
    "The periodic renewal, which hands down the shrine buildings through repeated repairs",
    "The Aoi Festival is one of the three great festivals of Kyoto",
  ],
  quiz: [
    {
      q: "As you walk along the approach, look at the trees around you. What is the name of this forest?",
      a: "Tadasu no Mori",
      why: "The shrine explains that it is a forest preserving vegetation from ancient times.",
    },
    {
      q: "How many main sanctuaries are there? Who is enshrined in which?",
      a: "Two. Kamotaketsunumi no Mikoto in the west, Tamayorihime no Mikoto in the east",
      why: "Both are National Treasures.",
    },
    {
      q: "In what year is the next periodic renewal? Look for the notice in the grounds.",
      a: "2036 (Reiwa 18)",
      why: "It is held every 21 years. This will be the 35th.",
    },
  ],
};
