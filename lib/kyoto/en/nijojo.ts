import type { KyotoEn } from "./types";

// 二条城の英語版。日本語のページ（spots/nijojo.ts）の訳。新しい事実は足していない。
// 名前の表記は、二条城の公式サイトの英語ページ（Former Imperial Villa Nijo-jo Castle）による。

export const NIJOJO_EN: KyotoEn = {
  name: "Nijo-jo Castle",
  formal: "Former Imperial Villa Nijo-jo Castle",
  tagline:
    "The castle that Tokugawa Ieyasu built and where Tokugawa Yoshinobu announced the return of political power to the emperor. It was present at both the beginning and the end of the Edo shogunate.",
  data: [
    [
      "Formal name",
      "Former Imperial Villa Nijo-jo Castle (managed by the City of Kyoto)",
    ],
    ["Beginning", "Completed in 1603 (Keichō 8). Built by Tokugawa Ieyasu"],
    [
      "Purpose",
      "To guard the Kyoto Imperial Palace and to lodge the shogun when he came to Kyoto",
    ],
    [
      "Cultural properties",
      "The six buildings of the Ninomaru Palace are National Treasures; 1,016 wall and screen paintings are Important Cultural Properties; the Ninomaru Garden is a Special Place of Scenic Beauty; 22 buildings, including the Higashi Ōte-mon gate, are Important Cultural Properties",
    ],
    ["World Heritage", "Historic Monuments of Ancient Kyoto (inscribed 1994)"],
    [
      "Area",
      "About 275,000 square metres (about 600 m east to west, about 400 m north to south)",
    ],
  ],
  imageAlt:
    "The Ninomaru Palace with its large roof, beyond pine trees. A path of white gravel in the foreground",
  tour: [
    {
      alt: "A large gate with a white-walled turret on top of stone walls",
      caption: "Higashi Ōte-mon gate",
    },
    {
      alt: "The Kara-mon gate, decorated with gold fittings and carvings",
      caption: "Kara-mon gate",
    },
    {
      alt: "The Ninomaru Palace standing beyond a wide gravel court",
      caption: "Ninomaru Palace",
    },
    {
      alt: "A garden with a pond and stone arrangements",
      caption: "Ninomaru Garden",
    },
    {
      alt: "The inner moat between stone walls",
      caption: "The inner moat of the Honmaru",
    },
  ],
  points: [
    {
      title: "The paintings inside the palace",
      body: "There are 1,016 wall and screen paintings decorating the rooms of the Ninomaru Palace, and they are Important Cultural Properties. They include paintings by Kanō Tan’yū and others. Look at them while thinking about who was trying to show what, and in which room.",
    },
    {
      title: "A great rebuilding to receive the emperor",
      body: "In 1624 the second shogun, Hidetada, began a great rebuilding, and in 1626 the Honmaru, the Ninomaru and the castle tower were all in place and the castle reached its present size. In September of the same year Emperor Go-Mizunoo made an imperial visit to the castle for five days.",
    },
    {
      title: "A position that guards the palace",
      body: "The castle was built to guard the Kyoto Imperial Palace and as the place where the shogun stayed when he came to Kyoto. Look at its position relative to the palace on a map and the castle’s role comes into view.",
    },
  ],
  stories: [
    {
      title: "The castle of the beginning and the end",
      body: "Ieyasu entered it in 1603, and in October 1867 the fifteenth shogun, Yoshinobu, announced the return of political power to the emperor (Taisei Hōkan) in the Ninomaru Palace. It is a castle that was present at both the beginning and the end of the Edo shogunate.",
      imageAlt:
        "The Ninomaru Palace with its large roof, standing beyond pine trees",
      imageCaption: "Ninomaru Palace",
    },
    {
      title: "The castle tower that lightning burned",
      body: "The five-storey castle tower completed in 1626 burned down in August 1750 in a fire caused by lightning. Today the castle has no tower.",
      imageAlt:
        "The inner moat and a bridge seen from the top of high stone walls",
      imageCaption:
        "The inner moat and the Honmaru west bridge seen from the base of the castle tower. The tower no longer exists",
    },
    {
      title: "From castle to imperial villa, and then to the city’s castle",
      body: "In 1884 it became an imperial villa, the “Nijō Rikyū”; in 1939 it was given to the City of Kyoto, and from the following year, 1940, it was opened to the public. The “Former Imperial Villa” of its formal name comes from this history.",
    },
  ],
  values: [
    "Completed in 1603",
    "The Ninomaru Palace is a National Treasure; 1,016 wall and screen paintings are Important Cultural Properties",
    "The place where the return of political power to the emperor was announced",
    "The palace buildings and the wall paintings of the Kanō school",
    "Involved in both the beginning and the end of the Edo shogunate",
  ],
  quiz: [
    {
      q: "What was announced in the Ninomaru Palace in 1867?",
      a: "The return of political power to the emperor (Taisei Hōkan)",
      why: "It was announced by the fifteenth shogun, Tokugawa Yoshinobu.",
    },
    {
      q: "Is there a castle tower in the castle? If not, why not?",
      a: "No. It burned down in 1750 in a fire caused by lightning",
      why: "The five-storey castle tower was completed in 1626 but was lost to fire in August 1750.",
    },
    {
      q: "How many wall and screen paintings are there in the Ninomaru Palace?",
      a: "1,016",
      why: "They are Important Cultural Properties. The originals are shown in turn in the Painting Gallery.",
    },
  ],
};
