import type { KyotoEn } from "./types";

// 伏見稲荷大社の英語版。日本語のページ（spots/fushimiinari.ts）の訳。新しい事実は足していない。
// 名前の表記は、伏見稲荷大社の公式サイトの英語ページ（Fushimi Inari Taisha）による。

export const FUSHIMIINARI_EN: KyotoEn = {
  name: "Fushimi Inari Taisha",
  tagline:
    "The head shrine of the roughly 30,000 Inari shrines across Japan. Vermilion torii gates run on up Mt. Inari behind the main sanctuary.",
  data: [
    [
      "Enshrined deity",
      "Inari Ōkami (five deities are enshrined in the main sanctuary)",
    ],
    [
      "Beginning",
      "Said to have been enshrined on Mt. Inari in 711, on the first day of the horse in the second month",
    ],
    [
      "Inari shrines in Japan",
      "About 30,000. Fushimi Inari Taisha is their head shrine",
    ],
    ["Main sanctuary", "Rebuilt in 1499. Important Cultural Property"],
    [
      "Mt. Inari",
      "233 metres high. One of the southernmost of the Thirty-six Peaks of Higashiyama",
    ],
    ["Location", "Fushimi Ward, Kyoto"],
  ],
  imageAlt:
    "The vermilion two-storey gate of Fushimi Inari Taisha, with corridors extending to left and right",
  tour: [
    {
      alt: "A vermilion two-storey gate",
      caption: "The two-storey gate (rōmon)",
    },
    {
      alt: "The main sanctuary, with its strongly curved roof, seen from the side",
      caption: "The main sanctuary (from the side)",
    },
    {
      alt: "A gently curving path lined with vermilion torii with no gaps between them",
      caption: "Senbon Torii",
    },
    {
      alt: "A mountain path lined with stone torii and small shrines",
      caption: "Small shrines on Mt. Inari",
    },
  ],
  points: [
    {
      title: "The whole mountain is the shrine’s grounds",
      body: "Mt. Inari, behind the main sanctuary, is in its entirety the grounds of the shrine. Small shrines, stones carved with the names of deities (otsuka) and torii are dotted over the mountain. Going round the mountain to worship is called “oyama-meguri,” and it is said to have been done since the Heian period.",
    },
    {
      title: "Torii are “thanks” and “wishes”",
      body: "Since the Edo period, worshippers have donated torii with their wishes or their thanks. The torii lined up in this way are the “Senbon Torii” (thousand torii). Vermilion is regarded as a colour that stands for brightness and hope.",
    },
    {
      title: "The five seats of the main sanctuary",
      body: "In the main sanctuary five deities are enshrined side by side: Ukanomitama no Ōkami (the lower shrine) in the centre, with Satahiko no Ōkami (the middle shrine), Ōmiyanome no Ōkami (the upper shrine) and others. The five deities together are called “Inari Ōkami.”",
      imageAlt:
        "The main sanctuary, with vermilion pillars and white walls, seen from the front",
      imageCaption: "The main sanctuary",
    },
  ],
  stories: [
    {
      title: "A rice cake turned into a white bird",
      body: "In an old tradition (the Yamashiro no Kuni Fudoki), an ancestor of the Hata clan used a rice cake as a target and shot an arrow at it; the rice cake turned into a white bird and flew away, and rice grew on the mountain peak where the bird came down. The name “Inari” is said to come from “ine ga naru” (rice grows).",
    },
    {
      title: "Tō-ji’s timber and the deity of Inari",
      body: "In 827 trees on Mt. Inari were cut for the buildings of Tō-ji, and, because this was held to have brought the deity’s curse, the court granted a rank to the deity of Inari. Tō-ji and Fushimi Inari are linked by this story, too.",
    },
    {
      title: "Sei Shōnagon climbed the mountain, too",
      body: "In The Pillow Book, Sei Shōnagon writes of worshipping at Inari on the day of the horse in the second month and of how hard the climb up the mountain path was. The worship on the first day of the horse continues today as the Hatsuuma Taisai festival in February.",
    },
    {
      title: "Burned in the Ōnin War; a gate donated by Hideyoshi",
      body: "In 1468, in the midst of the Ōnin War, the shrine buildings on the mountain and at its foot burned down. The main sanctuary was rebuilt in 1499, and the two-storey gate is said to have been built in 1589 with a donation from Toyotomi Hideyoshi.",
    },
  ],
  values: [
    "Said to have been enshrined in 711",
    "The main sanctuary is an Important Cultural Property",
    "Appears in The Pillow Book. Burned in the Ōnin War; Hideyoshi donated the two-storey gate",
    "Shrine buildings and torii in vermilion Inari lacquer",
    "The head shrine of about 30,000 Inari shrines across Japan",
  ],
  quiz: [
    {
      q: "In front of the two-storey gate, what animals sit as if guarding the shrine?",
      a: "Foxes",
      why: "The fox is regarded as the messenger of the deity of Inari. Compare the foxes on the left and right.",
    },
    {
      q: "How many deities in all are enshrined in the main sanctuary?",
      a: "Five",
      why: "Five deities are lined up around Ukanomitama no Ōkami. Together they are called Inari Ōkami.",
    },
    {
      q: "How many metres high is Mt. Inari?",
      a: "233 metres",
      why: "One of the southernmost of the Thirty-six Peaks of Higashiyama. The whole mountain is the shrine’s grounds.",
    },
  ],
};
