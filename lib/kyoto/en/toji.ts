import type { KyotoEn } from "./types";

// 東寺の英語版。日本語のページ（spots/toji.ts）の訳。新しい事実は足していない。
// 名前の表記は、東寺の公式サイトの英語ページ（To-ji Temple、kyo-o-gokoku-ji、Monk Kukai）による。

export const TOJI_EN: KyotoEn = {
  name: "To-ji Temple",
  formal: "Kyo-o-gokoku-ji",
  tagline:
    "A temple of esoteric Buddhism, built together with Heian-kyō and entrusted to Kukai. Its five-storey pagoda is the tallest wooden one in Japan.",
  data: [
    ["Formal name", "Kyo-o-gokoku-ji (head temple of the Shingon school)"],
    [
      "Beginning",
      "Built at the time the capital moved to Heian-kyō. The only temple that survives among the buildings of Heian-kyō",
    ],
    [
      "Kukai",
      "Emperor Saga entrusted it to Kukai, and it became the first temple of esoteric Buddhism in Japan",
    ],
    [
      "Five-storey pagoda",
      "Rebuilt in Kan’ei 21 (1644). About 55 metres tall. National Treasure",
    ],
    ["World Heritage", "Historic Monuments of Ancient Kyoto (inscribed 1994)"],
    ["Location", "Minami Ward, Kyoto"],
  ],
  imageAlt:
    "The five-storey pagoda of To-ji, with a pond and garden trees in the foreground",
  tour: [
    {
      alt: "The Nandaimon gate, with its large tiled roof, seen from the front",
      caption: "Nandaimon gate",
    },
    { alt: "The large Kondō, with a double roof", caption: "The Kondō" },
    {
      alt: "A pond surrounded by stones and trees",
      caption: "Hyōtan-ike pond",
    },
    {
      alt: "The five-storey pagoda seen through cherry blossoms",
      caption: "Cherry blossoms and the five-storey pagoda",
    },
  ],
  points: [
    {
      title: "The tallest wooden pagoda in Japan",
      body: "The five-storey pagoda is about 55 metres tall, the greatest height of any wooden building in Japan. It burned four times after lightning strikes, and the present pagoda is the fifth, built in Kan’ei 21 (1644).",
      imageAlt:
        "The five-storey pagoda against the night sky, with a weeping cherry tree in the foreground",
      imageCaption: "The five-storey pagoda and a weeping cherry",
    },
    {
      title: "The three-dimensional mandala of the Kōdō",
      body: "In the Kōdō stands the group of Buddhist statues that Kukai placed there (a three-dimensional mandala). Their eyes were opened in 839. Around Dainichi Nyorai in the centre are arranged nyorai, bosatsu, myōō and ten, so the four groups can be compared in one place.",
      imageAlt:
        "The Kōdō, with vermilion pillars and white walls, seen from an angle",
      imageCaption: "The Kōdō (the three-dimensional mandala is inside)",
    },
    {
      title: "The entrance to Heian-kyō",
      body: "To-ji is a temple built in Heian-kyō at the time the capital moved there, and the only temple that survives among the buildings of Heian-kyō. From its position within the city of Kyoto, try to picture the shape of the capital.",
    },
  ],
  stories: [
    {
      title: "Relics of the Buddha from Tang China",
      body: "Relics of the Buddha brought from Tang China are said to be enshrined inside the five-storey pagoda. Kukai began building the pagoda after the Kōdō, and a record survives of timber being gathered in 826.",
    },
    {
      title: "Kukai’s letter",
      body: "To-ji has handed down the Fūshinjō, a letter that Kukai sent to Saichō. It is a National Treasure of calligraphy, named after its opening words, “fūshin unsho.”",
    },
    {
      title: "The fifth pagoda",
      body: "The pagoda burned again and again after lightning strikes and was rebuilt each time. The present pagoda is the fifth, a building of the Edo period. The inside is not normally open to the public.",
    },
  ],
  values: [
    "Built at the time the capital moved to Heian-kyō",
    "Many National Treasures, including the five-storey pagoda, the three-dimensional mandala and the Fūshinjō",
    "The temple of esoteric Buddhism entrusted to Kukai",
    "The tallest wooden five-storey pagoda in Japan",
    "The first temple of esoteric Buddhism in Japan. Head temple of the Shingon school",
  ],
  quiz: [
    {
      q: "About how many metres tall is the five-storey pagoda?",
      a: "About 55 metres",
      why: "The greatest height of any wooden building in Japan.",
    },
    {
      q: "Which pagoda in line is the present five-storey pagoda?",
      a: "The fifth",
      why: "It burned four times after lightning strikes. The present pagoda was built in 1644.",
    },
    {
      q: "Which monk was To-ji entrusted to?",
      a: "Kukai",
      why: "Emperor Saga entrusted it to him, and it became the first temple of esoteric Buddhism in Japan.",
    },
  ],
};
