import type { KyotoEn } from "./types";

// 延暦寺の英語版。日本語のページ（spots/enryakuji.ts）の訳。新しい事実は足していない。
// 名前の表記は、ユネスコ世界遺産センターの構成資産の一覧（Enryaku-ji）による。延暦寺の公式の英語ページは読めなかった。

export const ENRYAKUJI_EN: KyotoEn = {
  name: "Enryaku-ji",
  formal: "Hieizan Enryaku-ji (head temple of the Tendai school)",
  tagline:
    "The head temple of the Tendai school, founded by Saichō on Mt. Hiei. Hōnen, Shinran, Dōgen, Nichiren and Eisai studied here, and it is called the “mother mountain of Japanese Buddhism.”",
  data: [
    ["Beginning", "In Enryaku 7 (788) Saichō built the Ichijō Shikan-in"],
    [
      "School",
      "Head temple of the Tendai school (806 is regarded as the founding of the Tendai school)",
    ],
    [
      "The temple’s name",
      "After Saichō died in 822, Emperor Saga gave it the name “Enryaku-ji”",
    ],
    [
      "Konpon Chūdō",
      "Rebuilt by Tokugawa Iemitsu in Kan’ei 19 (1642). National Treasure",
    ],
    ["World Heritage", "Historic Monuments of Ancient Kyoto (inscribed 1994)"],
    ["Location", "Ōtsu, Shiga Prefecture (Mt. Hiei)"],
  ],
  imageAlt:
    "A vermilion-lacquered hall of Enryaku-ji on Mt. Hiei, surrounded by trees",
  tour: [
    { alt: "A vermilion two-storey gate", caption: "Monju-rō" },
    { alt: "A large hall with vermilion pillars", caption: "Daikōdō" },
    {
      alt: "A vermilion hall built on a stage-like framework, standing among trees",
      caption: "Yokawa Chūdō",
    },
  ],
  points: [
    {
      title: "A light of 1,200 years",
      body: "In front of the principal image of the Konpon Chūdō, Yakushi Nyorai, burns the “Inextinguishable Dharma Light” (Fumetsu no Hōtō). It is three large lanterns, said to have kept burning for about 1,200 years.",
      imageAlt:
        "The Konpon Chūdō, with its large roof, seen from above between trees",
      imageCaption: "Konpon Chūdō",
    },
    {
      title: "A mountain temple divided into three areas",
      body: "Enryaku-ji is not a single building but a temple whose many halls are spread over three areas on the mountain (the “three pagodas”): Tōdō, Saitō and Yokawa. The Konpon Chūdō is the largest of the central halls of the three areas and the main hall of the whole temple.",
      imageAlt:
        "A vermilion hall built on a stage-like framework, standing on stone walls, with autumn leaves",
      imageCaption: "Yokawa Chūdō (in Yokawa, one of the three areas)",
    },
    {
      title: "Burning and rebuilding",
      body: "In Genki 2 (1571) the Konpon Chūdō burned when Oda Nobunaga set fire to the temple. In 1585 Hashiba Hideyoshi built a temporary hall, and in 1642 Tokugawa Iemitsu, taking nine years, rebuilt the present Konpon Chūdō.",
    },
  ],
  stories: [
    {
      title: "The mother mountain of Japanese Buddhism",
      body: "From the end of the Heian period to the beginning of the Kamakura period, Hōnen, Eisai, Shinran, Dōgen and Nichiren studied on Mt. Hiei and later founded their own schools. The temple presents Mt. Hiei as the “mother mountain of Japanese Buddhism.”",
    },
    {
      title: "Saichō, who studied in Tang China",
      body: "Saichō was born in 767, and in 804, with the backing of Emperor Kanmu, he crossed to Tang China and studied on Mt. Tiantai. On 26 January 806 the court recognized two Tendai monks each year, and this is regarded as the beginning of the Tendai school in Japan.",
    },
    {
      title: "The great Heisei renovation",
      body: "At the Konpon Chūdō a great renovation taking about 15 years has been under way since fiscal 2016. During the work, a place was also provided from which visitors could watch the re-roofing.",
    },
  ],
  values: [
    "Founded by Saichō in 788",
    "The Konpon Chūdō is a National Treasure; its corridor is an Important Cultural Property",
    "Burned by Oda Nobunaga and rebuilt by Iemitsu",
    "A temple whose halls spread over three areas on a mountain",
    "The “mother mountain” where the founders of Kamakura Buddhism studied",
  ],
  quiz: [
    {
      q: "What is the light burning in front of the principal image of the Konpon Chūdō called?",
      a: "The Inextinguishable Dharma Light (Fumetsu no Hōtō)",
      why: "It is said to have kept burning for about 1,200 years.",
    },
    {
      q: "What are the names of the three areas of Enryaku-ji?",
      a: "Tōdō, Saitō and Yokawa",
      why: "The Konpon Chūdō is in Tōdō.",
    },
    {
      q: "Who set fire to Enryaku-ji in 1571?",
      a: "Oda Nobunaga",
      why: "The present Konpon Chūdō was rebuilt by Tokugawa Iemitsu in 1642.",
    },
  ],
};
