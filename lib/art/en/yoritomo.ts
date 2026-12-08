import type { ArtEn } from "./types";

// 伝源頼朝像の英語版。日本語のページ（works/yoritomo.ts）の訳。新しい事実は足していない。
// 英語の題は、所蔵先や博物館の英語ページで確かめられなかった（京都国立博物館のページは読めなかった）。「伝」の意味がそのまま伝わる言い方にしている。

export const YORITOMO_EN: ArtEn = {
  title: "Portrait traditionally said to be of Minamoto no Yoritomo",
  artist: "Traditionally attributed to Fujiwara no Takanobu",
  tagline:
    "A portrait long known as the likeness of Minamoto no Yoritomo. But is it really Yoritomo? A whole mystery is packed into the one word “traditionally.”",
  data: [
    [
      "Period",
      "Said to be Kamakura period, 13th century (a newer theory says 14th century)",
    ],
    ["Format", "One hanging scroll (one of the three Jingo-ji portraits)"],
    ["Materials", "Colour on silk"],
    ["Size", "H. 143.0 × W. 112.8 cm"],
    ["Collection", "Jingo-ji (Kyoto)"],
    ["Designated a National Treasure", "1951 (as the three portraits)"],
  ],
  imageAlt:
    "A portrait of a warrior in black formal court dress, wearing a sword and seated on a tatami mat",
  points: [
    {
      title: "Only the face speaks",
      body: "It is an almost life-size figure in formal court dress (sokutai), wearing a sword and seated on a raised tatami mat. There is no background, and the dress is almost the same as in the other two portraits. Only the face is painted finely and realistically. Try saying in your own words where in the face the character shows.",
    },
    {
      title: "Large shapes, a finely painted face",
      body: "The robes are simple shapes, and the face is painted finely and realistically. The simple, clear shapes create an unshakeable presence.",
    },
    {
      title: "What “traditionally” means",
      body: "The “den” in the work’s Japanese title means “so it has been handed down.” Both the sitter and the painter are as tradition has it; neither has been confirmed.",
    },
  ],
  stories: [
    {
      title: "Fujiwara no Takanobu, master of nise-e",
      body: "The painter has traditionally been said to be Fujiwara no Takanobu (1142–1205), regarded as the founder of nise-e (pictures that capture a person’s face). Jingo-ji has handed down three portraits, this one together with those traditionally said to be of Taira no Shigemori and Fujiwara no Mitsuyoshi, and they are called the “three Jingo-ji portraits.”",
    },
    {
      title: "Is it really Ashikaga Tadayoshi?",
      body: "A newer theory holds that the sitter is Ashikaga Tadayoshi (1306–1352) and that it dates from around 1345, on such grounds as that the way the eyes, ears and mouth are painted is in the style of the Nanbokuchō period, and that there is a record of Ashikaga Tadayoshi presenting portraits of Takauji and himself to Jingo-ji. On the other hand there is also the view that “one cannot judge two portraits to be of the same person just because the faces are alike,” and the debate continues.",
    },
    {
      title: "Once a year, up close",
      body: "At Jingo-ji the “mushi-barai” airing is held every May, and this portrait can be seen up close (according to an article of 2010). One of the three, the portrait traditionally said to be of Taira no Shigemori, was once shown at the Louvre in an exchange exhibition with the Venus de Milo and the Mona Lisa.",
    },
  ],
  values: [
    "Painted a life-size figure on a large picture surface, with a realistic face",
    "The contrast between the simple shapes of the robes and the fine depiction of the face",
    "One of the three Jingo-ji portraits, and a National Treasure",
    "Yoritomo or Tadayoshi: the continuing debate",
    "It has been widely known as the likeness of Minamoto no Yoritomo",
  ],
  quiz: [
    {
      q: "What does the “den” (“traditionally”) in the work’s title mean?",
      a: "“So it has been handed down” (it has not been confirmed)",
      why: "There is also a newer theory that it depicts Ashikaga Tadayoshi.",
    },
    {
      q: "Who is traditionally said to be the painter of this portrait, a figure regarded as the founder of nise-e?",
      a: "Fujiwara no Takanobu",
      why: "The painter, too, is “traditionally” so; it has not been confirmed.",
    },
    {
      q: "The three Jingo-ji portraits are this one and which two others?",
      a: "Those traditionally said to be of Taira no Shigemori and Fujiwara no Mitsuyoshi",
      why: "In 1951 the three became a National Treasure together.",
    },
  ],
};
