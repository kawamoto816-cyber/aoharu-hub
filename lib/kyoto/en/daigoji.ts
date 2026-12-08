import type { KyotoEn } from "./types";

// 醍醐寺の英語版。日本語のページ（spots/daigoji.ts）の訳。新しい事実は足していない。
// 名前の表記は、醍醐寺の公式サイトの英語ページ（Daigoji Temple、Kami-Daigo、Shimo-Daigo、Shōbō Rigen Daishi、Reihokan）による。

export const DAIGOJI_EN: KyotoEn = {
  name: "Daigoji Temple",
  tagline:
    "A temple that began with a spring on the mountaintop and spread down to the foot of the mountain. Its five-storey pagoda is the oldest wooden building in Kyoto Prefecture.",
  data: [
    [
      "Beginning",
      "In Jōgan 16 (874) Shōbō (Rigen Daishi) founded it on the mountaintop at Kami-Daigo",
    ],
    ["Layout", "Kami-Daigo on the mountain and Shimo-Daigo at its foot"],
    ["Five-storey pagoda", "Completed in Tenryaku 5 (951). National Treasure"],
    [
      "Temple treasures",
      "75,522 National Treasure items and 425 Important Cultural Property items (as announced by the temple). About 150,000 items including those not designated",
    ],
    ["World Heritage", "Historic Monuments of Ancient Kyoto (inscribed 1994)"],
    ["Location", "Fushimi Ward, Kyoto"],
  ],
  imageAlt:
    "The upper part and finial of the five-storey pagoda, standing among green trees",
  tour: [
    {
      alt: "The Niō-mon gate standing at the end of an approach between trees",
      caption: "Niō-mon gate",
    },
    {
      alt: "The Kondō, with its large roof, seen from the front",
      caption: "The Kondō",
    },
    {
      alt: "The upper part of the five-storey pagoda seen between trees",
      caption: "The five-storey pagoda through the trees",
    },
    {
      alt: "A small vermilion hall beside a pond, and a vermilion bridge",
      caption: "Benten-dō",
    },
  ],
  points: [
    {
      title: "A spring on the mountaintop",
      body: "The temple began with “Daigo-sui,” the water that springs on the mountaintop at Kami-Daigo. Shōbō’s finding this water and building a small hall is regarded as its founding in 874. The water can still be drunk today.",
    },
    {
      title: "The oldest wooden building in Kyoto Prefecture",
      body: "The five-storey pagoda was begun by Emperor Suzaku to pray for the repose of Emperor Daigo, and was completed in 951 under Emperor Murakami. It survived even when the buildings of Shimo-Daigo burned in the Ōnin and Bunmei wars. The temple explains that it is the oldest wooden building in Kyoto Prefecture.",
      imageAlt:
        "The five-storey pagoda seen from below. The bracket work under the eaves is visible",
      imageCaption: "The five-storey pagoda",
    },
    {
      title: "Works in the treasure hall",
      body: "The temple’s treasures are shown in the Reihokan, changed season by season. There are also three works by Tawaraya Sōtatsu, including his “Bugaku-zu.”",
    },
  ],
  stories: [
    {
      title: "A temple supported by three emperors",
      body: "Three successive emperors, Daigo, Suzaku and Murakami, supported the temple. Kami-Daigo on the mountain was put in order first, and after that the Shaka hall (926) and the five-storey pagoda (951) were built at Shimo-Daigo, at the foot of the mountain.",
    },
    {
      title: "The blossom viewing party of Daigo",
      body: "On the 15th day of the third month of Keichō 3 (1598), Toyotomi Hideyoshi held a blossom viewing party at Daigoji. The temple relates that 700 cherry trees moved from the Kinki region and Yoshino were planted along the path of the Sakura-no-baba. The poem slips written by Hideyoshi, Hideyori and Maeda Toshiie remain at the temple today.",
    },
    {
      title: "Five months after the party",
      body: "Hideyoshi fell ill in the seventh month, five months after the blossom viewing, and died on the 18th day of the eighth month. His death was kept hidden for a time. The blossom viewing became Hideyoshi’s last great event.",
    },
  ],
  values: [
    "Founded in 874. The five-storey pagoda was completed in 951",
    "National Treasure buildings such as the five-storey pagoda and the Yakushi hall, and about 150,000 temple treasures",
    "Toyotomi Hideyoshi’s blossom viewing party of Daigo",
    "A five-storey pagoda that has stood for more than a thousand years",
    "A temple supported by three emperors",
  ],
  quiz: [
    {
      q: "In what year was the five-storey pagoda completed? Look for it on the information board.",
      a: "951 (Tenryaku 5)",
      why: "It is regarded as the oldest wooden building in Kyoto Prefecture.",
    },
    {
      q: "What is the name of the spring on the mountaintop with which the temple began?",
      a: "Daigo-sui",
      why: "It can still be drunk today.",
    },
    {
      q: "Who held a great blossom viewing party at this temple in 1598?",
      a: "Toyotomi Hideyoshi",
      why: "The 15th day of the third month of Keichō 3. He died in the eighth month of that year.",
    },
  ],
};
