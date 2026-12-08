import type { ArtEn } from "./types";

// 彦根屏風の英語版。日本語のページ（works/hikone.ts）の訳。新しい事実は足していない。
// 題と館名の表記は、彦根城博物館の英語ページ（The Hikone Screen、Hikone Castle Museum）による。

export const HIKONE_EN: ArtEn = {
  title: "The Hikone Screen",
  artist: "Artist unknown (thought to be a painter of the Kanō school)",
  tagline:
    "On a gold ground, fifteen people and one dog passing the time in the pleasure quarter. Their somehow languid expressions convey the air of the early Edo period.",
  data: [
    ["Period", "Early Edo period, around the Kan’ei era (1624–44)"],
    ["Format", "One six-panel screen"],
    ["Materials", "Colour on gold-ground paper"],
    ["Size", "H. 94.0 × W. 271.0 cm"],
    [
      "Collection",
      "Hikone Castle Museum (Shiga Prefecture; owned by the City of Hikone)",
    ],
    [
      "Designated a National Treasure",
      "1955 (designated name: “Genre scene, colour on gold-ground paper”)",
    ],
  ],
  imageAlt:
    "A six-panel screen with a gold ground showing a person playing the shamisen, people playing sugoroku, a woman reading a letter, a dog and others",
  points: [
    {
      title: "A play on the Four Accomplishments",
      body: "It depicts “qin, go, calligraphy and painting,” held in China to be the accomplishments of the literati, replaced by the amusements of the pleasure quarter. The shamisen is the qin, sugoroku is go, a love letter is calligraphy, and the screen painting within the picture is painting. Try finding the substitutions one by one.",
    },
    {
      title: "Languid expressions",
      body: "It has been pointed out that the figures’ expressions have a certain weariness. Although it is a scene of lively amusement, a slightly detached air runs through it.",
    },
    {
      title: "The picture within the picture is Muromachi ink painting",
      body: "On the screen set up behind the figures is painted an ink landscape in the style of the Muromachi period. Inside the gold picture there is another picture, of a different age.",
    },
  ],
  stories: [
    {
      title: "The name comes from the Ii family",
      body: "It is called the “Hikone Screen” because it was handed down in the Ii family, lords of the Hikone domain. Ii Naoaki, the twelfth head of the Ii family, bought it in the late Edo period from a dealer in musical instruments who served the house.",
    },
    {
      title: "Spared by the earthquake, and to Hikone with citizens’ donations",
      body: "From the Meiji era on it was in the storehouse of the Ii family’s main residence in Tokyo, and it survived unburned even in the Great Kantō Earthquake of 1923. In 1997 the City of Hikone acquired it with funds donated by citizens and others.",
    },
    {
      title: "From six frames back to a screen",
      body: "In 1967 it had been mounted as frames, one panel each, but in the repair of 2006–07 it was returned to its original form as a screen.",
    },
    {
      title: "It can be seen only in spring",
      body: "As a rule it is shown at the Hikone Castle Museum every year in a period in April and May that includes Golden Week.",
    },
  ],
  values: [
    "The novelty of early modern genre painting, recasting a classical subject as the amusements of the pleasure quarter",
    "A fineness that distinguishes even the patterns of the clothes and the expressions",
    "A representative early modern genre painting and a National Treasure",
    "The Ii family, the earthquake, the homecoming through citizens’ donations",
    "It continues to be introduced as a masterpiece of genre painting of the early Edo period",
  ],
  quiz: [
    {
      q: "In the Hikone Screen, what do the shamisen, sugoroku, the love letter and the screen painting within the picture stand for?",
      a: "The Four Accomplishments (qin, go, calligraphy and painting)",
      why: "The accomplishments of the Chinese literati were replaced by the amusements of the pleasure quarter.",
    },
    {
      q: "Where does the name “Hikone Screen” come from?",
      a: "From its having been handed down in the Ii family, lords of the Hikone domain",
      why: "The City of Hikone acquired it in 1997 and shows it at the Hikone Castle Museum.",
    },
    {
      q: "At what time of year is the Hikone Screen mainly shown each year?",
      a: "April–May (a period that includes Golden Week)",
      why: "As a rule it is shown once a year for a limited period.",
    },
  ],
};
