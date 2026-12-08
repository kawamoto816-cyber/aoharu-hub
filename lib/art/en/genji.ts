import type { ArtEn } from "./types";

// 源氏物語絵巻の英語版。日本語のページ（works/genji.ts）の訳。新しい事実は足していない。
// 館名の表記は、徳川美術館・五島美術館のサイト（The Tokugawa Art Museum、The Gotoh Museum）による。絵巻の英語の題は両館のページで確かめられなかったので、ローマ字に説明をそえている。

export const GENJI_EN: ArtEn = {
  title: "Genji monogatari emaki (The Tale of Genji picture scrolls)",
  artist:
    "Artist unknown (traditionally attributed to the brush of Fujiwara no Takayoshi)",
  tagline:
    "Take off the roof and look in from above. They painted even the unspoken feelings inside the tale.",
  data: [
    ["Period", "Heian period, 12th century"],
    [
      "Format",
      "Picture scrolls (now framed scene by scene). Four scrolls’ worth survive; the paintings designated National Treasures number 19",
    ],
    [
      "Collection",
      "Divided between The Tokugawa Art Museum (Nagoya) and The Gotoh Museum (Tokyo)",
    ],
  ],
  imageAlt:
    "A scene looking down at an angle into a room with its roof taken away. Women are seated in the shelter of a curtain stand",
  imageNote: "The “Azumaya” scene (The Tokugawa Art Museum)",
  points: [
    {
      title: "Taking away the roof (fukinuki yatai)",
      body: "The roofs and ceilings of the buildings are not painted, and the picture is drawn as if peering into the room from above at an angle. It is a device of yamato-e for showing the people inside a room, who cannot be seen from outside.",
    },
    {
      title: "Faces with line eyes and hook noses (hikime kagibana)",
      body: "The eyes are fine lines and the nose only a small hook-shaped line, and there is almost no expression. That leaves room for viewers to recall the tale and read the feelings themselves.",
    },
    {
      title: "Slanting lines speak of feelings",
      body: "The slanting lines of pillars and curtain stands (cloth partitions) divide the picture and create distance between the figures. The composition can also be read as expressing the gulf between the characters’ hearts.",
    },
  ],
  stories: [
    {
      title: "The oldest surviving picture scrolls",
      body: "The Gotoh Museum introduces it as the oldest work among the picture scrolls that remain in Japan. It was painted in the 12th century, about 150 years after the tale was written.",
    },
    {
      title: "Only a small part of the tale",
      body: "The Tale of Genji has 54 chapters, but what survives as picture scrolls is only about a quarter of that, four scrolls’ worth. It is thought that there were originally about ten scrolls (one theory says twenty).",
    },
    {
      title: "Handed down divided between two daimyo houses",
      body: "At the beginning of the Edo period, three scrolls had come down in the Owari Tokugawa family and one in the Hachisuka family of Awa. Today The Tokugawa Art Museum and The Gotoh Museum hold them between them.",
    },
    {
      title: "From scrolls to frames",
      body: "In 1932 (Shōwa 7), to prevent damage, the text and the paintings were separated and the scrolls were remounted as frames kept in paulownia boxes.",
    },
  ],
  values: [
    "Set out the conventions of narrative expression in yamato-e, such as fukinuki yatai and hikime kagibana",
    "The tsukuri-e technique of building up paint in thick layers. Flaking has now advanced",
    "Regarded as the oldest surviving picture scrolls, and few paintings remain",
    "The Tale of Genji itself, and the history of being handed down divided between daimyo houses",
    "As the model for Genji pictures, painted again and again in later painting and craft",
  ],
  quiz: [
    {
      q: "What is the yamato-e way of drawing called, in which the roofs and ceilings of buildings are not painted and the room is shown from above at an angle?",
      a: "Fukinuki yatai",
      why: "A device for showing the inside of a room that cannot be seen from outside.",
    },
    {
      q: "What is the way of drawing faces in the Genji scrolls called, with eyes of fine lines and hook-shaped noses?",
      a: "Hikime kagibana",
      why: "By not painting in expression, it lets the viewer read the feelings.",
    },
    {
      q: "Which two museums hold the Genji scrolls between them?",
      a: "The Tokugawa Art Museum and The Gotoh Museum",
      why: "In the Edo period they were handed down divided between the Owari Tokugawa family and the Hachisuka family of Awa.",
    },
  ],
};
