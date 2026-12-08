import type { KyotoEn } from "./types";

// 金閣寺の英語版。日本語のページ（spots/kinkakuji.ts）の訳。新しい事実は足していない。
// 名前の表記は、相国寺の公式サイトの英語ページ（Kinkaku-ji、Golden Pavilion）による。

export const KINKAKUJI_EN: KyotoEn = {
  name: "Kinkaku-ji",
  formal: "Rokuon-ji",
  tagline:
    "The villa of the shogun Ashikaga Yoshimitsu, which became a Zen temple after his death. Above a pond stands a golden reliquary hall, each of its floors built in a different style.",
  data: [
    [
      "Formal name",
      "Rokuon-ji (Shōkoku-ji school of Rinzai Zen; a sub-temple of Shōkoku-ji outside its precincts)",
    ],
    [
      "Beginning",
      "In Ōei 4 (1397) Ashikaga Yoshimitsu began building Kitayama-dono",
    ],
    [
      "Became a temple",
      "After Yoshimitsu’s death, by his will, it became a Zen temple, with Musō Kokushi named as its founding priest",
    ],
    [
      "Cultural property",
      "The garden (Rokuon-ji garden) is a Special Historic Site and a Special Place of Scenic Beauty",
    ],
    ["World Heritage", "Historic Monuments of Ancient Kyoto (inscribed 1994)"],
    ["Location", "Kita Ward, Kyoto"],
  ],
  imageAlt:
    "Across a pond, a three-storey reliquary hall whose second and third floors shine gold. The building and pine trees are reflected in the water",
  tour: [
    {
      alt: "A tiled-roof gate at the end of a stone-paved path",
      caption: "The main gate",
    },
    {
      alt: "The Golden Pavilion across the pond, reflected in the water",
      caption: "The Golden Pavilion across Kyōko-chi pond",
    },
    {
      alt: "The Golden Pavilion seen from the side. Islands with pine trees float in the pond",
      caption: "Kyōko-chi pond seen from beside the Golden Pavilion",
    },
    {
      alt: "A pond with islands where pine trees grow",
      caption: "Islands in Kyōko-chi pond",
    },
    {
      alt: "A thatched tea house seen from the front",
      caption: "Sekka-tei",
    },
  ],
  points: [
    {
      title: "Three floors, three ways of building",
      body: "The reliquary hall (the Golden Pavilion) has a first floor in the shinden style of court nobles (Hōsui-in), a second floor in the warrior-house style (Chōon-dō), and a third floor in the Chinese-influenced style of a Zen Buddha hall (Kukkyō-chō). Three ways of building, those of the court, the warriors and the Zen temple, are stacked in one building.",
      imageAlt:
        "The Golden Pavilion beyond pine trees. The first floor has white walls and wooden pillars; the second and third floors are gold",
      imageCaption: "The first, second and third floors are built differently",
    },
    {
      title: "Gold on the second and third floors only",
      body: "Gold leaf covers the second and third floors, where leaf of pure gold is applied over lacquer. The roof is shingled with cypress bark (kokera-buki), and a phoenix perches at the very top.",
      imageAlt:
        "A golden phoenix standing at the top of the Golden Pavilion’s roof",
      imageCaption: "The phoenix on the roof",
    },
    {
      title: "A garden centred on a pond",
      body: "At the centre of the grounds is Kyōko-chi pond (about 6,600 square metres), with Ashihara-jima island and the Hatakeyama stone in it. The garden is designated a Special Historic Site and a Special Place of Scenic Beauty. Below the Ryūmon waterfall is placed the Rigyo-seki, a stone that represents a carp climbing the falls.",
      imageAlt:
        "A thin waterfall falling between trees, with a stone standing below it",
      imageCaption: "The Ryūmon waterfall and the Rigyo-seki",
    },
  ],
  stories: [
    {
      title: "From a noble’s mountain villa to a shogun’s villa",
      body: "It was originally the mountain villa (Kitayama-dai) of Saionji Kintsune, a noble of the Kamakura period. Ashikaga Yoshimitsu took it over and began building Kitayama-dono in Ōei 4 (1397). The temple’s name, Rokuon-ji, was taken from Yoshimitsu’s posthumous Buddhist name, Rokuon-in-den.",
    },
    {
      title: "The tea house of the evening sun",
      body: "Sekka-tei is the tea house that Hōrin Jōshō, who put the garden in order in the Edo period, had the tea master Kanamori Sōwa build. The name is said to come from the Golden Pavilion being especially beautiful in the light of the evening sun.",
      imageAlt: "A small tea house with a moss-covered thatched roof",
      imageCaption: "The tea house Sekka-tei",
    },
    {
      title: "Regilding in the Shōwa era",
      body: "In the autumn of Shōwa 62 (1987) the lacquer was reapplied and the gold leaf replaced, and the ceiling paintings and the statue of Yoshimitsu were restored. The shine you see today dates from that time.",
    },
  ],
  values: [
    "Building of Kitayama-dono began in 1397",
    "The garden is a Special Historic Site and a Special Place of Scenic Beauty",
    "The Kitayama-dono of Ashikaga Yoshimitsu, third shogun of the Muromachi shogunate",
    "A reliquary hall stacking three ways of building, and gold leaf over lacquer",
    "The Silver Pavilion (the Kannon hall of Jishō-ji) is regarded as a pavilion following the Golden Pavilion",
  ],
  quiz: [
    {
      q: "How do the first, second and third floors of the Golden Pavilion differ in the way they are built? Compare the windows and pillars.",
      a: "The first floor is in the shinden style, the second in the warrior-house style, the third in the style of a Zen Buddha hall",
      why: "Three styles, of the court, the warriors and the Zen temple, are stacked.",
    },
    {
      q: "What perches at the very top of the Golden Pavilion’s roof?",
      a: "A phoenix",
      why: "The roof is kokera-buki, with a phoenix at the top.",
    },
    {
      q: "What does the stone below the Ryūmon waterfall represent?",
      a: "A carp trying to climb the falls (the Rigyo-seki)",
      why: "It comes from the “dragon gate” legend that a carp that climbs a waterfall becomes a dragon.",
    },
  ],
};
