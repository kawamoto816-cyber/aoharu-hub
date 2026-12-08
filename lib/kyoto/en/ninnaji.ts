import type { KyotoEn } from "./types";

// 仁和寺の英語版。日本語のページ（spots/ninnaji.ts）の訳。新しい事実は足していない。
// 名前の表記は、仁和寺の公式サイトの英語ページ（Ninnaji Temple、Omuro Sakura cherry trees、Goten）による。

export const NINNAJI_EN: KyotoEn = {
  name: "Ninnaji Temple",
  tagline:
    "A temple founded by an emperor, where an emperor who had taken Buddhist vows lived. Its Kondō is the Shishinden of the Imperial Palace of the Edo period, moved here.",
  data: [
    [
      "Beginning",
      "Completed by Emperor Uda in Ninna 4 (888) (his father, Emperor Kōkō, had begun building it in 886)",
    ],
    ["School", "Head temple of the Omuro school of Shingon"],
    [
      "Cultural properties",
      "The Kondō is a National Treasure. Many buildings, including the five-storey pagoda and the Niō-mon gate, are Important Cultural Properties. The Reihōkan holds 12 National Treasures and 46 Important Cultural Properties",
    ],
    ["World Heritage", "Historic Monuments of Ancient Kyoto (inscribed 1994)"],
    ["Location", "Ukyō Ward, Kyoto (Omuro)"],
  ],
  imageAlt:
    "The Kondō, long from side to side, standing at the end of a stone-paved approach. Steps and a veranda at the front",
  tour: [
    {
      alt: "The large two-storey Niō-mon gate seen from the front",
      caption: "Niō-mon gate",
    },
    {
      alt: "The upper part of the five-storey pagoda seen beyond a garden with pines and a pond",
      caption: "The five-storey pagoda across the garden",
    },
    {
      alt: "The Kondō standing among trees, seen from an angle",
      caption: "The Kondō (from an angle)",
    },
  ],
  points: [
    {
      title: "A Kondō that came from the palace",
      body: "The Kondō (National Treasure) is the Shishinden of the Imperial Palace of the Keichō era, moved here in the Kan’ei era (1624–43). The temple explains that it is the oldest Shishinden that survives today. An Amida triad is enshrined inside.",
      imageAlt:
        "The Kondō, with its large roof, standing at the end of stone paving, seen from the front",
      imageCaption: "The Kondō",
    },
    {
      title: "A five-storey pagoda of the Edo period",
      body: "The five-storey pagoda (Important Cultural Property) was built in Kan’ei 21 (1644) and is 36.18 metres tall. It is one of the buildings rebuilt together in the Edo period after the temple burned in the Ōnin War.",
      imageAlt: "The five-storey pagoda seen beyond the eaves of a hall",
      imageCaption: "The five-storey pagoda",
    },
    {
      title: "Omuro Sakura",
      body: "The cherry trees in the grounds are called “Omuro Sakura” and are designated a Place of Scenic Beauty. The temple’s place name, “Omuro,” comes from the residence of the retired emperor Uda.",
      imageAlt:
        "The upper part of the five-storey pagoda seen through cherry blossoms in full bloom",
      imageCaption: "Omuro Sakura and the five-storey pagoda",
    },
  ],
  stories: [
    {
      title: "A temple where an emperor lived",
      body: "Emperor Uda abdicated in 897 and became a cloistered emperor, and in 904 he built the “Omuro” at Ninnaji and lived there. After that, members of the imperial family served as its abbots (monzeki), and Ninnaji flourished as a monzeki temple of high standing.",
    },
    {
      title: "From the Ōnin War to rebuilding under Iemitsu",
      body: "Most of the temple burned in the Ōnin War. In Kan’ei 11 (1634) Prince-Priest Kakushin asked the third shogun, Tokugawa Iemitsu, for its rebuilding, which was granted, and in Shōhō 3 (1646) the temple complex was complete.",
    },
    {
      title: "The end of the imperial abbots",
      body: "In Keiō 3 (1867) Prince-Priest Junnin returned from the priesthood to lay life, and the age in which members of the imperial family served as abbots came to an end. In Meiji 20 (1887) the Goten burned down; it was rebuilt in the Taishō era.",
    },
  ],
  values: [
    "Completed in 888",
    "The Kondō is a National Treasure; the Reihōkan holds 12 National Treasures",
    "A monzeki temple where the cloistered emperor Uda lived",
    "A Kondō that is the palace’s Shishinden, moved here",
    "Head temple of the Omuro school of Shingon",
  ],
  quiz: [
    {
      q: "Where did the Kondō originally stand, and as what building?",
      a: "It was the Shishinden of the Imperial Palace",
      why: "It was moved in the Kan’ei era. It is held to be the oldest Shishinden that survives today.",
    },
    {
      q: "In what year was the five-storey pagoda built?",
      a: "1644 (Kan’ei 21)",
      why: "It is 36.18 metres tall. Important Cultural Property.",
    },
    {
      q: "Whose residence does the local place name “Omuro” come from?",
      a: "The cloistered emperor Uda",
      why: "In 904 the cloistered emperor Uda built the Omuro at Ninnaji and lived there.",
    },
  ],
};
