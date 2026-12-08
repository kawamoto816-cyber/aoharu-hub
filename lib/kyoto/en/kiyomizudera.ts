import type { KyotoEn } from "./types";

// 清水寺の英語版。日本語のページ（spots/kiyomizudera.ts）の訳。新しい事実は足していない。
// 名前の表記は、清水寺の公式サイトの英語ページ（Kiyomizu-dera Temple）による。

export const KIYOMIZUDERA_EN: KyotoEn = {
  name: "Kiyomizu-dera Temple",
  formal: "Otowa-san Kiyomizu-dera",
  tagline:
    "A temple known for its “stage” jutting out over a cliff. Eighteen pillars, joined without a single nail, hold up a stage about 13 metres high.",
  data: [
    ["Founded", "778 (according to the Kiyomizu-dera Engi)"],
    ["School", "Kita-Hossō"],
    [
      "Principal image",
      "Eleven-headed, thousand-armed Kannon (a hidden image, not normally shown)",
    ],
    [
      "Cultural properties",
      "Main hall (National Treasure); three-storey pagoda, Niō gate and others (Important Cultural Properties)",
    ],
    ["World Heritage", "Historic Monuments of Ancient Kyoto (inscribed 1994)"],
    ["Location", "Mt. Otowa, Higashiyama Ward, Kyoto"],
  ],
  imageAlt:
    "On a hillside of autumn leaves, a main hall with a large roof and a stage held up by wooden pillars jut out. The city of Kyoto in the distance",
  tour: [
    {
      alt: "The vermilion Niō gate standing at the top of stone steps",
      caption: "The Niō gate. The grounds begin here",
    },
    {
      alt: "The vermilion three-storey pagoda and the sutra hall beside it",
      caption: "The three-storey pagoda and the sutra hall",
    },
    {
      alt: "The main hall with its large roof, and the stage jutting out above the trees",
      caption: "The main hall and the stage",
    },
    {
      alt: "The Okuno-in surrounded by trees. Like the main hall, it has a stage",
      caption: "The Okuno-in",
    },
    {
      alt: "The main hall and stage seen far off amid the green of the hill",
      caption: "The main hall seen from near the Koyasu pagoda",
    },
  ],
  points: [
    {
      title: "Look under the stage",
      body: "The stage is built in a way called kake-zukuri. Timbers joined like a lattice brace one another and hold up the stage above the cliff. There are 18 pillars under the floor. Not a single nail is used.",
      imageAlt:
        "The main hall and stage of Kiyomizu-dera seen from the front. Under the stage, wooden pillars joined like a lattice are visible",
      imageCaption: "The pillars under the stage, joined like a lattice",
    },
    {
      title: "Why build on a cliff?",
      body: "The temple began with a waterfall on Mt. Otowa. The temple’s name, too, comes from the pure water of this waterfall. Because it was built on the slope of the hill where the waterfall is, a stage was needed.",
      imageAlt:
        "The Otowa waterfall seen from above. Three streams of water fall from under a stone roof",
      imageCaption: "The Otowa waterfall (left). Three streams of water fall",
    },
    {
      title: "A principal image you cannot see",
      body: "The principal image, an eleven-headed, thousand-armed Kannon, is a hidden image and is normally kept inside its shrine cabinet. Its form, with the arms at both sides raised above the head and holding up a small Buddha in both hands, is called the “Kiyomizu type.”",
    },
  ],
  stories: [
    {
      title: "Once in 33 years",
      body: "The principal image can be seen directly only once in 33 years. According to Kiyomizu-dera, the next showing is planned for 2033.",
    },
    {
      title: "More than ten fires",
      body: "Since its founding, Kiyomizu-dera has suffered more than ten great fires and has been rebuilt each time. Most of the present buildings were rebuilt in 1633.",
    },
    {
      title: "A forest for 400 years from now",
      body: "The pillars of the stage are repaired by netsugi: only the damaged part is cut away and new wood is joined on. For the next major repair, the temple is growing zelkova and cypress in its forest.",
    },
  ],
  values: [
    "Founded in 778, before Heian-kyō was built",
    "The main hall is a National Treasure; many Important Cultural Properties, including the three-storey pagoda",
    "Sakanoue no Tamuramaro is said to have been involved in building it",
    "A kake-zukuri stage that uses no nails",
    "The form of thousand-armed Kannon called the “Kiyomizu type”",
  ],
  quiz: [
    {
      q: "Go round under the stage and look at where the pillars and crossbeams meet. Can you find any nails?",
      a: "No",
      why: "The timbers are connected by joints that fit wood into wood.",
    },
    {
      q: "Into how many streams does the water of the Otowa waterfall divide as it falls?",
      a: "Three",
      why: "The waterfall is where the temple began and where its name comes from.",
    },
    {
      q: "About how many metres tall is the three-storey pagoda? Look up, guess, and then check.",
      a: "About 30 metres",
      why: "The present pagoda was rebuilt in 1632.",
    },
  ],
};
