import type { ArtEn } from "./types";

// 松林図屏風の英語版。日本語のページ（works/shorin.ts）の訳。新しい事実は足していない。
// 題・作者・時代・材料の表記は、東京国立博物館の英語ページ（Pine Forest、Hasegawa Tōhaku、Azuchi-Momoyama period, 16th century、Ink on paper）による。

export const SHORIN_EN: ArtEn = {
  title: "Pine Forest",
  artist: "Hasegawa Tōhaku",
  tagline:
    "With nothing but dark and pale ink, he painted mist and the air itself.",
  data: [
    ["Period", "Azuchi-Momoyama period, 16th century"],
    ["Format", "Pair of six-panel screens"],
    ["Materials", "Ink on paper"],
    ["Size", "Each screen H. 156.8 × W. 356.0 cm"],
    ["Collection", "Tokyo National Museum"],
  ],
  imageAlt:
    "On white paper, a stand of pine trees painted in shades of ink is lined up, hazy in the mist",
  imageNote: "The right screen",
  points: [
    {
      title: "Near pines dark, far pines pale",
      body: "The pines in front are in dark ink, the pines at the back in pale ink. Without using colour, depth is created by shades of ink alone (the same idea as aerial perspective).",
    },
    {
      title: "What is not painted is the mist",
      body: "Much of the picture is left as paper with nothing painted on it. That whiteness looks like the mist hanging among the pines.",
    },
    {
      title: "It changes with the viewing distance",
      body: "The pine needles are made of lines swept in a single stroke of the brush. Close up, rough brushmarks; from a distance, a quiet wood. It is a work to be enjoyed by changing the distance from which you look.",
    },
  ],
  stories: [
    {
      title: "It may have been a preparatory drawing",
      body: "From such things as the misalignment of the joins in the paper, there is a theory that it was drawn as a preparatory drawing for finished wall paintings. On the other hand, it is also pointed out that high-quality ink was used, and the question is not settled.",
    },
    {
      title: "From Noto to Kyoto",
      body: "Tōhaku (1539–1610) was born in Nanao in Noto (Ishikawa Prefecture) and went up to Kyoto after he was past thirty. He is described as having succeeded with splendid wall paintings that used gold, to the point of threatening the Kanō school, which was the centre of the painting world of the time.",
    },
    {
      title: "Learning from Chinese ink painting to paint Japanese pines",
      body: "That it depicts a Japanese pine wood in an idiom learned from Chinese ink painting is regarded as a major feature of this work.",
    },
  ],
  values: [
    "A summit of Japanese ink painting, showing blank space as mist",
    "The thickness of the air is painted with shades of ink and the speed of the brush alone",
    "A representative ink work by Tōhaku and a National Treasure",
    "Mysteries remain about its origin, such as the preparatory-drawing theory",
    "Introduced again and again as representative of Japanese ink painting",
  ],
  quiz: [
    {
      q: "In Pine Forest, by what difference in the ink are the pines in front and the pines at the back distinguished?",
      a: "Dark ink in front, pale ink at the back",
      why: "Depth is created by the same idea as aerial perspective.",
    },
    {
      q: "In Pine Forest, what are the white parts where nothing is painted made to look like?",
      a: "Mist (the hanging air)",
      why: "The blank space works as the mist among the pines.",
    },
    {
      q: "Which museum holds Pine Forest?",
      a: "Tokyo National Museum",
      why: "It is designated a National Treasure.",
    },
  ],
};
