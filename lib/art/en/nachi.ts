import type { ArtEn } from "./types";

// 那智瀧図の英語版。日本語のページ（works/nachi.ts）の訳。新しい事実は足していない。
// 題・時代の表記は、根津美術館の英語ページ（Nachi Waterfall、Kamakura period, 13th-14th centuries、Hanging scroll）による。大きさは日本語のページの数字のまま（根津美術館の英語ページは h 160.7cm・w 58.8cm）。

export const NACHI_EN: ArtEn = {
  title: "Nachi Waterfall",
  artist: "Artist unknown",
  tagline:
    "A single waterfall floating white in the dark of night. Not a landscape painting, but a picture of a deity itself.",
  data: [
    ["Period", "Kamakura period, 13th–14th century"],
    ["Format", "One hanging scroll"],
    ["Materials", "Colour on silk"],
    ["Size", "160.3 × 58.5 cm"],
    ["Collection", "The Nezu Museum (Minami-Aoyama, Tokyo)"],
  ],
  imageAlt:
    "A white waterfall falls straight down between dark hills. The roof of a shrine building below",
  points: [
    {
      title: "The waterfall is the sacred body",
      body: "What is painted is the Nachi waterfall in Kumano. It is the sacred body (goshintai) of the three Kumano shrines and is called Hiryū Gongen. This picture is thought to have been painted as an object of worship for venerating the distant waterfall of Kumano.",
    },
    {
      title: "The dark of night and a white waterfall",
      body: "The waterfall floats white within the dark picture. There is a moon above the rocks on the right, which tells us it is a night scene. The flow of the water and the old cedar trees are also painted in detail.",
    },
    {
      title: "A small roof and a stupa post",
      body: "At the bottom of the picture are painted the roof of the worship hall and a large wooden stupa post (sotoba). Compare the size of the waterfall with the smallness of what people have made.",
    },
  ],
  stories: [
    {
      title: "The only suijaku painting that depicts nature",
      body: "Pictures based on honji suijaku, the idea that the deities of Japan are Buddhas who have appeared in a changed form, are called suijaku paintings. The Nachi Waterfall is regarded as the only suijaku painting that depicts nature itself, a waterfall that is a sacred body.",
    },
    {
      title: "A drop of 133 m, the highest single-drop waterfall in Japan",
      body: "The Nachi waterfall has the greatest drop in Japan for a single-drop waterfall (133 m). It has been revered as a sacred body since ancient times.",
    },
    {
      title: "The stupa post is a clue",
      body: "The artist and the time it was painted are not known in detail. However, the stupa post in the picture is thought to be connected with one set up when the retired emperor Kameyama visited in 1281, and it is considered to have been painted from around that time on.",
    },
  ],
  values: [
    "Painted nature itself, a waterfall, as a deity",
    "A white waterfall in the dark, and the detailed depiction of the flow and the cedars",
    "A National Treasure regarded as the only suijaku painting that depicts nature",
    "The Kumano faith, and the connection with the retired emperor Kameyama’s pilgrimage",
    "Regarded as the foremost suijaku painting, and shown as a representative work of the Nezu Museum",
  ],
  quiz: [
    {
      q: "As what has the waterfall painted in the Nachi Waterfall been revered in Kumano?",
      a: "As a sacred body (Hiryū Gongen)",
      why: "It is thought to have been painted as an object of worship for venerating the waterfall from afar.",
    },
    {
      q: "What are pictures called that are based on the idea that the deities of Japan are Buddhas who have appeared in a changed form?",
      a: "Suijaku paintings",
      why: "The Nachi Waterfall is regarded as the only suijaku painting that depicts nature.",
    },
    {
      q: "What is the clue that tells us the Nachi Waterfall is a night scene?",
      a: "The moon painted above the rocks on the right",
      why: "The waterfall floats white within the dark picture.",
    },
  ],
};
