import type { NobelEn } from "./types";

// 真鍋淑郎の英語版。日本語のページ（laureates/manabe.ts）の訳。新しい事実は足していない。

export const MANABE_EN: NobelEn = {
  tagline:
    "He recreated the Earth’s climate inside a computer using the equations of physics, and showed that more carbon dioxide in the atmosphere raises the temperature at the Earth’s surface.",
  data: [
    ["Born", "21 September 1931, Shingu, Ehime Prefecture"],
    [
      "Prize",
      "Nobel Prize in Physics 2021 (half shared with Hasselmann of Germany; the other half to Parisi of Italy)",
    ],
    ["Affiliation at the time", "Princeton University, USA"],
    ["University", "Doctorate from the University of Tokyo, 1958"],
    [
      "Title at the time of the prize",
      "Senior Meteorologist, Princeton University",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "The Earth’s climate is a very complex system in which sunlight, the atmosphere, the oceans, clouds and more are intertwined. What happens to the temperature when carbon dioxide in the atmosphere increases? A way was needed to check this with numbers, based on the laws of physics instead of intuition or experience.",
    },
    {
      title: "How he thought about it",
      body: "In the 1960s Manabe led the development of physical models of the Earth’s climate. Energy enters the Earth from the Sun, and energy leaves into space. There is this balance (the radiation balance), and there is the vertical movement of air masses, which carries heat. Manabe was the first person to explore the interaction between the two.",
    },
    {
      title: "How it was confirmed",
      body: "Manabe showed that an increase of carbon dioxide in the atmosphere raises the temperature at the Earth’s surface. The Nobel Foundation explains that this work became the foundation of today’s climate models. About ten years later, Hasselmann created a model linking weather and climate and developed methods for identifying the “fingerprints” that natural phenomena and human activities leave on the climate. Half of the 2021 Physics prize was shared by Manabe and Hasselmann, and the other half went to Parisi.",
    },
  ],
  stories: [
    {
      title: "Tackling the complex with physics",
      body: "The theme of the 2021 Physics prize was the understanding of complex physical systems. The three laureates opened ways to treat with physics things like the climate, where many elements are intertwined and accurate prediction is difficult.",
      imageAlt:
        "A world map, mostly yellow to orange, with red around the Arctic, and a temperature scale below",
      imageCaption:
        "An example of temperature change calculated by a climate model (model CM2.1 of GFDL, a laboratory of the US National Oceanic and Atmospheric Administration; the 2050s compared with the 1971–2000 average, under the A1B emissions scenario)",
    },
    {
      title: "A Physics prize for a meteorologist",
      body: "In the Nobel Foundation’s announcement, Manabe’s title is Senior Meteorologist at Princeton University. Climate research was chosen for the Nobel Prize in Physics.",
    },
    {
      title: "Human “fingerprints”",
      body: "Hasselmann, who shared the prize, developed methods for identifying the characteristic marks (fingerprints) that natural phenomena and human activities each leave on the climate. Together with Manabe’s models, they support our understanding of global warming.",
    },
  ],
  impact: {
    lead: "This research became the foundation for understanding and predicting global warming. The Nobel Foundation explains that Manabe’s work laid the groundwork for the development of today’s climate models.",
    items: [
      {
        label: "What it underpins",
        value: "Today’s climate models",
        note: "The physical models Manabe built in the 1960s became the basis for developing the climate models used around the world today.",
      },
    ],
    moneyNote:
      "We did not find any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
